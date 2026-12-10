-- Staff accounts: schools register themselves, staff sign in with an email and a
-- password, admins invite staff with one-time codes and make password reset codes,
-- and the designated safeguarding lead is a member of staff who confirms the role
-- on their own account. Matches server/src/school.ts.
--
-- Passwords are hashed by the API (scrypt) before they reach the database. Codes
-- are kept only as SHA-256 hashes, like refresh tokens.

begin;

-- ---------------------------------------------------------------- the safeguarding lead is a member of staff

alter table org_settings add column dsl_user_id uuid references users (id) on delete set null;
-- A confirmed lead is always a named member of staff.
alter table org_settings add constraint dsl_confirmed_needs_user check (dsl_confirmed_at is null or dsl_user_id is not null);

-- When a lead's account goes, the school has no lead and the coach goes off.
create or replace function clear_dsl_on_user_delete() returns trigger
  language plpgsql security definer set search_path = public as $$
begin
  update org_settings
     set dsl_user_id = null, dsl_name = null, dsl_email = null, dsl_confirmed_at = null, coach_enabled = false
   where dsl_user_id = old.id;
  return old;
end
$$;
create trigger users_clear_dsl before delete on users for each row execute function clear_dsl_on_user_delete();

-- ---------------------------------------------------------------- tables

create table staff_credentials (
  user_id uuid primary key references users (id) on delete cascade,
  email text not null unique check (email = lower(trim(email)) and email like '%_@_%._%'),
  password_hash text not null check (password_hash like 'scrypt$%')
);

create table invites (
  id uuid primary key default gen_random_uuid(),
  org_id uuid not null references organisations (id) on delete cascade,
  code_hash text not null unique,
  role text not null check (role in ('teacher', 'admin')),
  created_by uuid references users (id) on delete set null,
  created_at timestamptz not null default now(),
  expires_at timestamptz not null default now() + interval '14 days',
  used_by uuid references users (id) on delete set null
);

create table reset_codes (
  code_hash text primary key,
  user_id uuid not null references users (id) on delete cascade,
  expires_at timestamptz not null default now() + interval '24 hours'
);
create index reset_codes_user on reset_codes (user_id);

-- ---------------------------------------------------------------- who may see what
--
-- Nobody reads sign-ins or reset codes through the API's role: the functions
-- below do what is needed and return no more than they must. Admins see and
-- cancel their own school's invitations; the code itself is never stored.

alter table staff_credentials enable row level security;
alter table invites enable row level security;
alter table reset_codes enable row level security;

create policy invites_admin_read on invites for select using (is_member(org_id, array['admin']));
create policy invites_admin_insert on invites for insert with check (is_member(org_id, array['admin']) and created_by = app_user());
create policy invites_admin_delete on invites for delete using (is_member(org_id, array['admin']) and used_by is null);
grant select, insert, delete on invites to app_api;
revoke all on staff_credentials, reset_codes from app_api;

-- ---------------------------------------------------------------- actions that happen before anyone is signed in

-- Registering a school makes the school, its settings, its first admin and their sign-in together.
create or replace function register_school(school_name text, org_type text, band text, admin_name text, admin_email text, hash text)
  returns table (user_id uuid, org_id uuid)
  language plpgsql security definer set search_path = public as $$
declare
  new_org uuid;
  new_user uuid;
begin
  insert into organisations (name, type) values (trim(school_name), org_type) returning id into new_org;
  insert into org_settings (org_id, age_band) values (new_org, band);
  insert into users (display_name, age_band, auth_provider) values (trim(admin_name), 'adult', 'email') returning id into new_user;
  insert into staff_credentials (user_id, email, password_hash) values (new_user, lower(trim(admin_email)), hash);
  insert into memberships (user_id, org_id, role) values (new_user, new_org, 'admin');
  insert into audit_log (actor_id, org_id, action, target) values (new_user, new_org, 'school-registered', new_org::text);
  return query select new_user, new_org;
end
$$;

-- Sign-in: the stored hash for an email, for the API to check. Nothing if unknown.
create or replace function credential_for(sign_in_email text) returns table (user_id uuid, password_hash text)
  language sql stable security definer set search_path = public as $$
  select c.user_id, c.password_hash from staff_credentials c where c.email = lower(trim(sign_in_email))
$$;

-- Joining by invitation: one invitation makes one account, and only while it is open.
create or replace function accept_invite(hash_of_code text, staff_name text, staff_email text, hash text) returns uuid
  language plpgsql security definer set search_path = public as $$
declare
  inv invites;
  new_user uuid;
begin
  select * into inv from invites where code_hash = hash_of_code and used_by is null and expires_at > now() for update;
  if not found then raise exception 'unknown_invite'; end if;
  insert into users (display_name, age_band, auth_provider) values (trim(staff_name), 'adult', 'email') returning id into new_user;
  insert into staff_credentials (user_id, email, password_hash) values (new_user, lower(trim(staff_email)), hash);
  insert into memberships (user_id, org_id, role) values (new_user, inv.org_id, inv.role);
  update invites set used_by = new_user where id = inv.id;
  insert into audit_log (actor_id, org_id, action, target) values (new_user, inv.org_id, 'staff-joined', new_user::text || ':' || inv.role);
  return new_user;
end
$$;

-- Using a reset code: works once, within its day. Signs the person out everywhere.
create or replace function use_reset_code(hash_of_code text, hash text) returns uuid
  language plpgsql security definer set search_path = public as $$
declare
  found_user uuid;
begin
  delete from reset_codes where code_hash = hash_of_code and expires_at > now() returning user_id into found_user;
  if found_user is null then return null; end if;
  update staff_credentials set password_hash = hash where user_id = found_user;
  if not found then return null; end if;
  delete from refresh_tokens where user_id = found_user;
  return found_user;
end
$$;

-- ---------------------------------------------------------------- actions by a signed-in member of staff

-- Changing one's own password (the API has checked the current one). Signs out other devices.
create or replace function set_own_password(hash text) returns void
  language plpgsql security definer set search_path = public as $$
begin
  update staff_credentials set password_hash = hash where user_id = app_user();
  if not found then raise exception 'no_password'; end if;
  delete from refresh_tokens where user_id = app_user();
end
$$;

-- An admin makes a reset code for a member of staff in their own school. A new code replaces any earlier one.
create or replace function create_reset_code(target uuid, hash_of_code text) returns timestamptz
  language plpgsql security definer set search_path = public as $$
declare
  ends timestamptz := now() + interval '24 hours';
begin
  if not exists (
    select 1 from memberships theirs
     where theirs.user_id = target and theirs.role in ('teacher', 'admin') and is_member(theirs.org_id, array['admin'])
  ) then raise exception 'forbidden'; end if;
  if not exists (select 1 from staff_credentials where user_id = target) then raise exception 'no_password'; end if;
  delete from reset_codes where user_id = target;
  insert into reset_codes (code_hash, user_id, expires_at) values (hash_of_code, target, ends);
  return ends;
end
$$;

-- An admin chooses the safeguarding lead from their staff. There is only ever one,
-- and the coach goes off until the new lead confirms.
create or replace function choose_dsl(org uuid, target uuid) returns void
  language plpgsql security definer set search_path = public as $$
begin
  if not is_member(org, array['admin']) then raise exception 'forbidden'; end if;
  if not exists (select 1 from memberships where user_id = target and org_id = org and role in ('teacher', 'admin')) then raise exception 'not_staff'; end if;
  update memberships set is_dsl = (user_id = target) where org_id = org and role in ('teacher', 'admin');
  update org_settings s
     set dsl_user_id = target,
         dsl_name = (select display_name from users where id = target),
         dsl_email = (select email from staff_credentials where user_id = target),
         dsl_confirmed_at = null,
         coach_enabled = false
   where s.org_id = org;
end
$$;

-- The lead confirms the role on their own account; nobody can do it for them.
create or replace function confirm_dsl(org uuid) returns void
  language plpgsql security definer set search_path = public as $$
begin
  update org_settings set dsl_confirmed_at = now() where org_id = org and dsl_user_id = app_user();
  if not found then raise exception 'forbidden'; end if;
end
$$;

-- Setting the lead goes through the two functions above, not a plain update.
revoke update on org_settings from app_api;
grant update (hidden_course_ids, age_band, coach_enabled, per_student_detail, session_limit_minutes) on org_settings to app_api;
-- Roles are changed by admins (memberships_admin); being the lead only through choose_dsl.
revoke update on memberships from app_api;
grant update (role) on memberships to app_api;

grant execute on function register_school(text, text, text, text, text, text), credential_for(text),
  accept_invite(text, text, text, text), use_reset_code(text, text), set_own_password(text),
  create_reset_code(uuid, text), choose_dsl(uuid, uuid), confirm_dsl(uuid) to app_api;

-- ---------------------------------------------------------------- retention

-- Used or expired invitations and expired reset codes: run daily from the scheduler.
create or replace function purge_codes() returns void
  language sql security definer set search_path = public as $$
  delete from invites where used_by is not null or expires_at <= now();
  delete from reset_codes where expires_at <= now();
$$;

commit;
