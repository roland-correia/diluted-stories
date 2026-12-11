-- Class codes, as the API treats them (server/src/store.ts):
-- - a code is typed in any case, with or without spaces or dashes;
-- - when a teacher makes a new code, the old one stops letting anyone join, but the
--   pupils already in the class stay in it (they belong to the class, not the code);
-- - a replaced code is kept aside, so it is never given to another class, and joining
--   with it says the code has changed rather than that it is unknown.

begin;

create table retired_class_codes (
  code text primary key,
  -- Null once the class itself is deleted; the code still stays retired.
  class_id uuid references classes (id) on delete set null,
  retired_at timestamptz not null default now()
);

-- Nobody reads or writes these directly: only the trigger and join_class below do.
alter table retired_class_codes enable row level security;
revoke all on retired_class_codes from app_api;

-- Every new or changed code: upper case letters and digits only, never one retired.
-- A changed code retires the old one.
create or replace function class_code_rules() returns trigger
  language plpgsql security definer set search_path = public as $$
begin
  new.code := upper(regexp_replace(new.code, '[^A-Za-z0-9]', '', 'g'));
  if new.code = '' then raise exception 'invalid_class_code'; end if;
  if tg_op = 'UPDATE' and new.code = old.code then return new; end if;
  if exists (select 1 from retired_class_codes where code = new.code) then raise exception 'class_code_retired'; end if;
  if tg_op = 'UPDATE' then
    insert into retired_class_codes (code, class_id) values (old.code, old.id) on conflict (code) do nothing;
  end if;
  return new;
end
$$;

create trigger classes_code_rules before insert or update of code on classes
  for each row execute function class_code_rules();

-- A deleted class's code stays retired too.
create or replace function class_code_keep() returns trigger
  language plpgsql security definer set search_path = public as $$
begin
  insert into retired_class_codes (code, class_id) values (old.code, null) on conflict (code) do update set class_id = null;
  return old;
end
$$;

create trigger classes_code_keep after delete on classes
  for each row execute function class_code_keep();

-- Joining by class code, before the pupil has an id: makes the user, their
-- membership and their place in the class together. Pupils only, never adults.
create or replace function join_class(class_code text, name text, band text) returns uuid
  language plpgsql security definer set search_path = public as $$
declare
  typed text := upper(regexp_replace(coalesce(class_code, ''), '[^A-Za-z0-9]', '', 'g'));
  cls classes;
  new_id uuid;
begin
  select * into cls from classes where code = typed;
  if not found then
    if exists (select 1 from retired_class_codes r where r.code = typed and r.class_id is not null) then
      raise exception 'class_code_changed';
    end if;
    raise exception 'unknown_class_code';
  end if;
  if band not in ('under13', '13to15', '16to17') then raise exception 'invalid_age_band'; end if;
  insert into users (display_name, age_band, auth_provider) values (trim(name), band, 'class-code') returning id into new_id;
  insert into memberships (user_id, org_id, role) values (new_id, cls.org_id, 'student');
  insert into class_members (class_id, user_id) values (cls.id, new_id);
  return new_id;
end
$$;

commit;
