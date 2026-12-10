-- Refresh tokens, so a device stays signed in for up to 60 days of not being used
-- while access tokens last 15 minutes. Only a SHA-256 hash of each token is kept.
-- Each token works once: using it replaces it with a new one.

begin;

create table refresh_tokens (
  token_hash text primary key,
  user_id uuid not null references users (id) on delete cascade,
  expires_at timestamptz not null,
  created_at timestamptz not null default now()
);
create index refresh_tokens_user on refresh_tokens (user_id);

alter table refresh_tokens enable row level security;
-- A signed-in person can add and remove their own; nobody can read them.
create policy refresh_tokens_insert on refresh_tokens for insert with check (user_id = app_user());
create policy refresh_tokens_delete on refresh_tokens for delete using (user_id = app_user());
grant insert, delete on refresh_tokens to app_api;

-- Swapping a token happens before the API knows who is asking, so it runs as the
-- owner. Returns the user's id, or null if the token is unknown, used or expired.
create or replace function rotate_refresh_token(old_hash text, new_hash text) returns uuid
  language plpgsql security definer set search_path = public as $$
declare
  found_user uuid;
begin
  delete from refresh_tokens where token_hash = old_hash and expires_at > now() returning user_id into found_user;
  if found_user is null then return null; end if;
  insert into refresh_tokens (token_hash, user_id, expires_at) values (new_hash, found_user, now() + interval '60 days');
  return found_user;
end
$$;
grant execute on function rotate_refresh_token(text, text) to app_api;

-- Expired tokens: run daily from the scheduler.
create or replace function purge_refresh_tokens() returns void
  language sql security definer set search_path = public as $$
  delete from refresh_tokens where expires_at <= now()
$$;

commit;
