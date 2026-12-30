-- Deleting accounts, classes and schools, exactly as the API does (server/src/store.ts
-- and server/src/school.ts):
-- - a pupil's account exists only for their class, so removing the pupil, the class or
--   the school deletes the account and its answers, not just the link to them;
-- - when a member of staff goes, the classes they made stay, for an admin to manage;
-- - a school always keeps at least one admin, even if two leave at the same moment.
--
-- Each is one function, and the API's role can no longer delete these rows any other
-- way, so nothing can be half deleted.

begin;

-- A class whose teacher has gone has no teacher. Before this, a teacher with a class
-- could not delete their account at all.
alter table classes alter column teacher_id drop not null;
alter table classes drop constraint classes_teacher_id_fkey;
alter table classes add constraint classes_teacher_id_fkey foreign key (teacher_id) references users (id) on delete set null;

-- Deleting goes through the functions below. People enter a school or a class only by
-- registering, an invitation or a class code: adding a row directly would let staff
-- see anyone whose id they had.
revoke delete on users, classes, organisations from app_api;
revoke insert, delete on memberships from app_api;
revoke insert, update, delete on class_members from app_api;

-- Whether a school would still have an admin without this person. Locks the school, so
-- two admins leaving at once are checked one after the other. Not for the API to call.
create or replace function needs_admin(org uuid, leaving uuid) returns void
  language plpgsql security definer set search_path = public as $$
begin
  perform 1 from organisations where id = org for update;
  if exists (select 1 from memberships where org_id = org and user_id = leaving and role = 'admin')
     and not exists (select 1 from memberships where org_id = org and user_id <> leaving and role = 'admin')
  then raise exception 'last_admin'; end if;
end
$$;
revoke all on function needs_admin(uuid, uuid) from public;

-- The same rule when an admin's role is changed.
create or replace function keep_an_admin() returns trigger
  language plpgsql security definer set search_path = public as $$
begin
  if old.role = 'admin' and new.role <> 'admin' then perform needs_admin(old.org_id, old.user_id); end if;
  return new;
end
$$;
create trigger memberships_keep_admin before update of role on memberships
  for each row execute function keep_an_admin();

-- A person deletes their own account.
create or replace function delete_me() returns void
  language plpgsql security definer set search_path = public as $$
declare
  m memberships;
begin
  if app_user() is null then raise exception 'forbidden'; end if;
  for m in select * from memberships where user_id = app_user() order by org_id loop
    perform needs_admin(m.org_id, m.user_id);
  end loop;
  delete from users where id = app_user();
end
$$;

-- An admin removes someone from their staff, which closes that person's account.
create or replace function remove_staff(org uuid, target uuid) returns void
  language plpgsql security definer set search_path = public as $$
begin
  if not is_member(org, array['admin']) then raise exception 'forbidden'; end if;
  if target = app_user() then raise exception 'use_account_deletion'; end if;
  if not exists (select 1 from memberships where org_id = org and user_id = target and role in ('teacher', 'admin')) then raise exception 'not_staff'; end if;
  perform needs_admin(org, target);
  delete from users where id = target;
  insert into audit_log (actor_id, org_id, action, target) values (app_user(), org, 'staff-removed', target::text);
end
$$;

-- The class's teacher, or an admin of its school, removes a pupil and their account.
create or replace function remove_pupil(cls uuid, pupil uuid) returns void
  language plpgsql security definer set search_path = public as $$
declare
  org uuid := class_org(cls);
begin
  if org is null or not (teaches(cls) or is_member(org, array['admin'])) then raise exception 'forbidden'; end if;
  if not exists (
    select 1 from class_members cm join memberships m on m.user_id = cm.user_id and m.org_id = org
     where cm.class_id = cls and cm.user_id = pupil and m.role = 'student'
  ) then raise exception 'not_in_class'; end if;
  delete from users where id = pupil;
  insert into audit_log (actor_id, org_id, action, target) values (app_user(), org, 'pupil-removed', pupil::text);
end
$$;

-- Deletes a class and its pupils' accounts. Its code stays retired (0004).
create or replace function delete_class(cls uuid) returns void
  language plpgsql security definer set search_path = public as $$
declare
  org uuid := class_org(cls);
begin
  if org is null or not (teaches(cls) or is_member(org, array['admin'])) then raise exception 'forbidden'; end if;
  delete from users u using class_members cm
   where cm.class_id = cls and cm.user_id = u.id
     and not exists (select 1 from memberships m where m.user_id = u.id and m.role <> 'student');
  delete from classes where id = cls;
  insert into audit_log (actor_id, org_id, action, target) values (app_user(), org, 'class-deleted', cls::text);
end
$$;

-- An admin deletes the school and everyone and everything in it. The API has checked
-- that they typed the school's name.
create or replace function delete_school(org uuid) returns void
  language plpgsql security definer set search_path = public as $$
begin
  if not is_member(org, array['admin']) then raise exception 'forbidden'; end if;
  delete from users u using memberships m where m.org_id = org and m.user_id = u.id;
  delete from organisations where id = org;
end
$$;

grant execute on function delete_me(), remove_staff(uuid, uuid), remove_pupil(uuid, uuid), delete_class(uuid), delete_school(uuid) to app_api;

-- ---------------------------------------------------------------- retention

-- Coach messages after 90 days, and then the empty conversations they were in.
create or replace function purge_coach_messages() returns void
  language sql security definer set search_path = public as $$
  delete from coach_messages where created_at < now() - interval '90 days';
  delete from coach_sessions s where s.created_at < now() - interval '90 days'
    and not exists (select 1 from coach_messages m where m.session_token = s.token);
$$;

-- Trials last a day. Run daily from the scheduler, with the others.
create or replace function purge_trial_sessions() returns void
  language sql security definer set search_path = public as $$
  delete from trial_sessions where created_at < now() - interval '1 day'
$$;

commit;
