-- Good Call platform: the first schema, for Postgres (Supabase, UK region).
--
-- Every table holding people's data has row-level security on, so the database
-- repeats the API's own role checks. The API connects as `app_api` and sets the
-- signed-in user for each request:
--   select set_config('app.user_id', '<uuid>', true);
-- Course content is imported from the web app (server/scripts/import-content.ts)
-- and is readable by anyone signed in.
--
-- Not yet applied anywhere. Review with the DPIA before the first school uses it.

begin;

create extension if not exists pgcrypto;

-- ---------------------------------------------------------------- who is asking

create or replace function app_user() returns uuid
  language sql stable as $$ select nullif(current_setting('app.user_id', true), '')::uuid $$;

-- ---------------------------------------------------------------- organisations and people

create table organisations (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  type text not null check (type in ('school', 'college', 'ngo')),
  licence_starts date,
  licence_ends date,
  created_at timestamptz not null default now()
);

create table org_settings (
  org_id uuid primary key references organisations (id) on delete cascade,
  hidden_course_ids text[] not null default '{}',
  age_band text not null default '13+' check (age_band in ('13+', '16+', 'adult')),
  dsl_name text,
  dsl_email text,
  dsl_confirmed_at timestamptz,
  coach_enabled boolean not null default false,
  per_student_detail boolean not null default false,
  session_limit_minutes int not null default 15 check (session_limit_minutes between 5 and 60),
  -- The coach cannot be switched on until the school has confirmed who its DSL is.
  constraint coach_needs_dsl check (not coach_enabled or dsl_confirmed_at is not null)
);

create table users (
  id uuid primary key default gen_random_uuid(),
  -- First name and initial only. No date of birth is ever stored.
  display_name text not null check (char_length(display_name) between 1 and 30),
  age_band text not null check (age_band in ('under13', '13to15', '16to17', 'adult')),
  auth_provider text not null check (auth_provider in ('class-code', 'email', 'google', 'microsoft', 'apple')),
  coach_style text not null default 'encouraging' check (coach_style in ('encouraging', 'coach', 'calm')),
  breaks text not null default 'module' check (breaks in ('module', '15', '25', 'off')),
  reminders boolean not null default false,
  withdrawn_from_sex_education boolean not null default false,
  created_at timestamptz not null default now()
);

create table memberships (
  user_id uuid not null references users (id) on delete cascade,
  org_id uuid not null references organisations (id) on delete cascade,
  role text not null check (role in ('student', 'teacher', 'admin')),
  is_dsl boolean not null default false,
  primary key (user_id, org_id),
  -- Only staff can be the designated safeguarding lead.
  constraint dsl_is_staff check (not is_dsl or role in ('teacher', 'admin'))
);

create table classes (
  id uuid primary key default gen_random_uuid(),
  org_id uuid not null references organisations (id) on delete cascade,
  teacher_id uuid not null references users (id),
  name text not null,
  code text not null unique,
  created_at timestamptz not null default now()
);

create table class_members (
  class_id uuid not null references classes (id) on delete cascade,
  user_id uuid not null references users (id) on delete cascade,
  primary key (class_id, user_id)
);

-- ---------------------------------------------------------------- content (imported)

create table content_versions (
  version text primary key,
  imported_at timestamptz not null default now(),
  body jsonb not null
);

create table releases (
  class_id uuid not null references classes (id) on delete cascade,
  course_id text not null,
  module_id text not null,
  release_at timestamptz not null,
  primary key (class_id, course_id, module_id)
);

-- ---------------------------------------------------------------- learning

create table attempts (
  -- Made by the device, so a retried request never makes a second row.
  id uuid primary key,
  user_id uuid not null references users (id) on delete cascade,
  scenario_id text not null,
  option_index int not null check (option_index between 0 and 3),
  call text not null check (call in ('best', 'okay', 'risky')),
  is_first boolean not null,
  ms_to_answer int check (ms_to_answer >= 0),
  content_version text not null,
  created_at timestamptz not null default now()
);
-- The first answer to a scenario is the one that counts: one per person.
create unique index attempts_one_first on attempts (user_id, scenario_id) where is_first;

create table habits (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references users (id) on delete cascade,
  module_key text not null,
  cue text not null,
  status text not null default 'planned' check (status in ('planned', 'tried', 'skipped')),
  created_at timestamptz not null default now()
);

create table trial_sessions (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  last_seen timestamptz not null default now()
);

-- ---------------------------------------------------------------- coach and safeguarding

create table coach_sessions (
  -- The model only ever sees this random token, never the user's id.
  token text primary key,
  user_id uuid not null references users (id) on delete cascade,
  style text not null,
  course_id text,
  module_id text,
  strikes int not null default 0,
  paused boolean not null default false,
  created_at timestamptz not null default now()
);

create table coach_messages (
  id uuid primary key default gen_random_uuid(),
  session_token text not null references coach_sessions (token) on delete cascade,
  redacted_text text not null,
  reply text not null,
  verdicts text[] not null default '{}',
  created_at timestamptz not null default now()
);

create table coach_reports (
  id uuid primary key default gen_random_uuid(),
  message_id uuid not null references coach_messages (id) on delete cascade,
  reason text,
  created_at timestamptz not null default now()
);

create table safeguarding_flags (
  id uuid primary key default gen_random_uuid(),
  org_id uuid not null references organisations (id) on delete cascade,
  message_id uuid references coach_messages (id) on delete set null,
  category text not null,
  status text not null default 'new' check (status in ('new', 'acknowledged')),
  notified_at timestamptz,
  created_at timestamptz not null default now()
);

create table devices (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references users (id) on delete cascade,
  push_token text not null,
  platform text not null check (platform in ('ios', 'android', 'web'))
);

create table audit_log (
  id bigint generated always as identity primary key,
  actor_id uuid,
  org_id uuid references organisations (id) on delete cascade,
  action text not null,
  target text,
  at timestamptz not null default now()
);

create table policy_acceptances (
  user_id uuid references users (id) on delete cascade,
  org_id uuid references organisations (id) on delete cascade,
  document text not null,
  version text not null,
  at timestamptz not null default now()
);

create table data_requests (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references users (id) on delete set null,
  org_id uuid references organisations (id) on delete cascade,
  type text not null check (type in ('export', 'delete')),
  status text not null default 'open' check (status in ('open', 'done')),
  created_at timestamptz not null default now()
);

-- ---------------------------------------------------------------- role helpers
--
-- Policies only ever look at other tables through these functions. They run as
-- the migration's owner, so they don't trigger other tables' policies, and no
-- two policies can loop through each other.

create or replace function is_member(org uuid, roles text[]) returns boolean
  language sql stable security definer set search_path = public as $$
  select exists (select 1 from memberships m where m.user_id = app_user() and m.org_id = org and m.role = any (roles))
$$;

create or replace function is_dsl(org uuid) returns boolean
  language sql stable security definer set search_path = public as $$
  select exists (select 1 from memberships m where m.user_id = app_user() and m.org_id = org and m.is_dsl)
$$;

create or replace function teaches(cls uuid) returns boolean
  language sql stable security definer set search_path = public as $$
  select exists (select 1 from classes c where c.id = cls and c.teacher_id = app_user())
$$;

create or replace function in_class(cls uuid) returns boolean
  language sql stable security definer set search_path = public as $$
  select exists (select 1 from class_members cm where cm.class_id = cls and cm.user_id = app_user())
$$;

create or replace function class_org(cls uuid) returns uuid
  language sql stable security definer set search_path = public as $$
  select c.org_id from classes c where c.id = cls
$$;

create or replace function owns_session(tok text) returns boolean
  language sql stable security definer set search_path = public as $$
  select exists (select 1 from coach_sessions s where s.token = tok and s.user_id = app_user())
$$;

-- A teacher can see a student who is in one of their classes; an admin, anyone in their organisation.
create or replace function can_see_user(target uuid) returns boolean
  language sql stable security definer set search_path = public as $$
  select target = app_user()
    or exists (select 1 from class_members cm join classes c on c.id = cm.class_id
               where cm.user_id = target and c.teacher_id = app_user())
    or exists (select 1 from memberships mine join memberships theirs on theirs.org_id = mine.org_id
               where mine.user_id = app_user() and mine.role = 'admin' and theirs.user_id = target)
$$;

-- ---------------------------------------------------------------- actions that need more than one table

-- Joining by class code, before the pupil has an id: makes the user, their
-- membership and their place in the class together. Pupils only, never adults.
create or replace function join_class(class_code text, name text, band text) returns uuid
  language plpgsql security definer set search_path = public as $$
declare
  cls classes;
  new_id uuid;
begin
  select * into cls from classes where code = upper(trim(class_code));
  if not found then raise exception 'unknown_class_code'; end if;
  if band not in ('under13', '13to15', '16to17') then raise exception 'invalid_age_band'; end if;
  insert into users (display_name, age_band, auth_provider) values (trim(name), band, 'class-code') returning id into new_id;
  insert into memberships (user_id, org_id, role) values (new_id, cls.org_id, 'student');
  insert into class_members (class_id, user_id) values (cls.id, new_id);
  return new_id;
end
$$;

-- Recording a parent's withdrawal from sex education: the school's staff only,
-- never the pupil.
create or replace function set_withdrawal(pupil uuid, withdrawn boolean) returns void
  language plpgsql security definer set search_path = public as $$
begin
  if not can_see_user(pupil) or pupil = app_user() then raise exception 'forbidden'; end if;
  update users set withdrawn_from_sex_education = withdrawn where id = pupil;
end
$$;

-- ---------------------------------------------------------------- the API's role
--
-- The API signs in as a login role that is a member of app_api. app_api has no
-- bypassrls, so every policy below applies to it.

do $$ begin
  if not exists (select 1 from pg_roles where rolname = 'app_api') then create role app_api nologin; end if;
end $$;

grant usage on schema public to app_api;
grant select, insert, update, delete on all tables in schema public to app_api;
grant usage on all sequences in schema public to app_api;
grant execute on all functions in schema public to app_api;
-- A pupil changes only their own name and preferences; their age band and any
-- withdrawal are set by the school (set_withdrawal).
revoke update on users from app_api;
grant update (display_name, coach_style, breaks, reminders) on users to app_api;
-- Answers and logs are never changed once written.
revoke update, delete on attempts, audit_log from app_api;

-- ---------------------------------------------------------------- row-level security

alter table organisations enable row level security;
alter table org_settings enable row level security;
alter table users enable row level security;
alter table memberships enable row level security;
alter table classes enable row level security;
alter table class_members enable row level security;
alter table releases enable row level security;
alter table attempts enable row level security;
alter table habits enable row level security;
alter table coach_sessions enable row level security;
alter table coach_messages enable row level security;
alter table coach_reports enable row level security;
alter table safeguarding_flags enable row level security;
alter table devices enable row level security;
alter table audit_log enable row level security;
alter table policy_acceptances enable row level security;
alter table data_requests enable row level security;

create policy org_read on organisations for select using (is_member(id, array['student', 'teacher', 'admin']));
create policy settings_read on org_settings for select using (is_member(org_id, array['student', 'teacher', 'admin']));
create policy settings_write on org_settings for update using (is_member(org_id, array['admin']));

create policy users_read on users for select using (can_see_user(id));
create policy users_self_write on users for update using (id = app_user());
create policy users_self_delete on users for delete using (id = app_user());

create policy memberships_read on memberships for select using (user_id = app_user() or is_member(org_id, array['admin']));
create policy memberships_admin on memberships for all using (is_member(org_id, array['admin']));

create policy classes_read on classes for select using (
  teacher_id = app_user() or is_member(org_id, array['admin']) or in_class(id)
);
create policy classes_write on classes for all using (
  is_member(org_id, array['admin']) or (teacher_id = app_user() and is_member(org_id, array['teacher']))
);
create policy class_members_read on class_members for select using (
  user_id = app_user() or teaches(class_id) or is_member(class_org(class_id), array['admin'])
);
create policy class_members_write on class_members for all using (
  teaches(class_id) or is_member(class_org(class_id), array['admin'])
);

create policy releases_read on releases for select using (
  teaches(class_id) or in_class(class_id) or is_member(class_org(class_id), array['admin'])
);
create policy releases_write on releases for all using (
  teaches(class_id) or is_member(class_org(class_id), array['admin'])
);

-- Attempts: written by their owner only; read by the owner and by staff who can see them.
-- Two first answers sent at once: the second insert breaks attempts_one_first, and
-- the API saves it again with is_first = false.
create policy attempts_insert on attempts for insert with check (user_id = app_user());
create policy attempts_read on attempts for select using (can_see_user(user_id));

create policy habits_own on habits for all using (user_id = app_user());
create policy devices_own on devices for all using (user_id = app_user());

create policy coach_sessions_own on coach_sessions for all using (user_id = app_user());
create policy coach_messages_read on coach_messages for select using (owns_session(session_token));
create policy coach_messages_insert on coach_messages for insert with check (owns_session(session_token));
create policy coach_reports_insert on coach_reports for insert with check (
  exists (select 1 from coach_messages m where m.id = message_id and owns_session(m.session_token))
);

-- Safeguarding flags: raised on a pupil's own message, in their own school; read
-- and acknowledged by the designated safeguarding lead only.
create policy flags_raise on safeguarding_flags for insert with check (
  is_member(org_id, array['student', 'teacher', 'admin'])
  and exists (select 1 from coach_messages m where m.id = message_id and owns_session(m.session_token))
);
create policy flags_dsl on safeguarding_flags for select using (is_dsl(org_id));
create policy flags_dsl_ack on safeguarding_flags for update using (is_dsl(org_id));

create policy audit_write on audit_log for insert with check (
  actor_id = app_user() and is_member(org_id, array['student', 'teacher', 'admin'])
);
create policy audit_admin on audit_log for select using (is_member(org_id, array['admin']));

create policy acceptances_write on policy_acceptances for insert with check (user_id = app_user());
create policy acceptances_read on policy_acceptances for select using (user_id = app_user() or is_member(org_id, array['admin']));
create policy data_requests_write on data_requests for insert with check (user_id = app_user());
create policy data_requests_read on data_requests for select using (user_id = app_user() or is_member(org_id, array['admin']));

-- ---------------------------------------------------------------- retention

-- Coach messages are kept 90 days (an assumption to confirm in the DPIA), then deleted.
-- Run daily from the scheduler.
create or replace function purge_coach_messages() returns void
  language sql security definer set search_path = public as $$
  delete from coach_messages where created_at < now() - interval '90 days'
$$;

commit;
