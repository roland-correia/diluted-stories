-- Getting a pupil back into their own account, and keeping them signed in on a poor
-- connection. Matches server/src/store.ts.
--
-- Pupils have no email or password. When one changes phone or signs out, their
-- teacher (or an admin) makes a return code and passes it on. It opens that pupil's
-- account once, within a day, and signs out any other device. Only the code's
-- SHA-256 hash is kept, like the other one-time codes.

begin;

create table return_codes (
  code_hash text primary key,
  user_id uuid not null references users (id) on delete cascade,
  expires_at timestamptz not null default now() + interval '24 hours'
);
create index return_codes_user on return_codes (user_id);

-- Nobody reads or writes these directly: only the functions below do.
alter table return_codes enable row level security;
revoke all on return_codes from app_api;

-- The class's own teacher, or an admin of its school, for a pupil in the class.
-- A new code replaces any earlier one for the same pupil.
create or replace function create_return_code(cls uuid, pupil uuid, hash_of_code text) returns timestamptz
  language plpgsql security definer set search_path = public as $$
declare
  org uuid := class_org(cls);
  ends timestamptz := now() + interval '24 hours';
begin
  if org is null or not (teaches(cls) or is_member(org, array['admin'])) then raise exception 'forbidden'; end if;
  if not exists (
    select 1 from class_members cm join memberships m on m.user_id = cm.user_id and m.org_id = org
     where cm.class_id = cls and cm.user_id = pupil and m.role = 'student'
  ) then raise exception 'not_in_class'; end if;
  delete from return_codes where user_id = pupil;
  insert into return_codes (code_hash, user_id, expires_at) values (hash_of_code, pupil, ends);
  insert into audit_log (actor_id, org_id, action, target) values (app_user(), org, 'return-code-created', pupil::text);
  return ends;
end
$$;

-- Using a return code, before the API knows who is asking: works once, within its
-- day. Returns the pupil's id, or null if the code is unknown, used or expired.
create or replace function use_return_code(hash_of_code text) returns uuid
  language plpgsql security definer set search_path = public as $$
declare
  found_user uuid;
begin
  delete from return_codes where code_hash = hash_of_code and expires_at > now() returning user_id into found_user;
  if found_user is null then return null; end if;
  delete from refresh_tokens where user_id = found_user;
  insert into audit_log (actor_id, org_id, action, target)
    select found_user, m.org_id, 'pupil-returned', found_user::text from memberships m where m.user_id = found_user;
  return found_user;
end
$$;

grant execute on function create_return_code(uuid, uuid, text), use_return_code(text) to app_api;

-- A replaced refresh token keeps working for a minute, as in the API. A phone can lose
-- the reply on a poor connection, or renew twice at once, and must not be signed out.
create or replace function rotate_refresh_token(old_hash text, new_hash text) returns uuid
  language plpgsql security definer set search_path = public as $$
declare
  found_user uuid;
begin
  update refresh_tokens set expires_at = least(expires_at, now() + interval '60 seconds')
   where token_hash = old_hash and expires_at > now() returning user_id into found_user;
  if found_user is null then return null; end if;
  insert into refresh_tokens (token_hash, user_id, expires_at) values (new_hash, found_user, now() + interval '60 days');
  return found_user;
end
$$;

-- Used or expired one-time codes: run daily from the scheduler.
create or replace function purge_codes() returns void
  language sql security definer set search_path = public as $$
  delete from invites where used_by is not null or expires_at <= now();
  delete from reset_codes where expires_at <= now();
  delete from return_codes where expires_at <= now();
$$;

commit;
