begin;
-- Private member data. Reviewed before first application to production.
create schema if not exists nomad_private;
revoke all on schema nomad_private from public,anon,authenticated;
create table if not exists public.nomad_profiles(
 id uuid primary key references auth.users(id) on delete cascade,
 first_name text not null default '',last_name text not null default '',phone text not null default '',
 country text not null default '',city text not null default '',arrival_date date,
 language text not null default 'es' check(language in ('es','en','pt','de','zh','ru','uk','sr')),
 interests text[] not null default '{}',newsletter boolean not null default false,
 created_at timestamptz not null default now(),updated_at timestamptz not null default now(),
 check(char_length(first_name)<=80 and char_length(last_name)<=100 and char_length(phone)<=40),
 check(char_length(country)<=100 and char_length(city)<=100 and cardinality(interests)<=30)
);
create table if not exists public.nomad_member_records(
 user_id uuid not null references auth.users(id) on delete cascade,id text not null,
 kind text not null check(kind in ('favorite','contact','housing','commerce','link','task','event','note')),
 data jsonb not null,created_at timestamptz not null default now(),updated_at timestamptz not null default now(),
 primary key(user_id,id),check(char_length(id)<=80 and jsonb_typeof(data)='object' and octet_length(data::text)<=20000)
);
create table if not exists public.nomad_service_requests(
 id uuid primary key default gen_random_uuid(),user_id uuid not null references auth.users(id) on delete cascade,
 service text not null check(char_length(service) between 1 and 200),
 message text not null check(char_length(message) between 1 and 4000),
 status text not null default 'new' check(status in ('new','contacted','quoted','accepted','in_progress','completed','cancelled')),
 created_at timestamptz not null default now()
);
alter table public.nomad_profiles enable row level security;
alter table public.nomad_member_records enable row level security;
alter table public.nomad_service_requests enable row level security;
revoke all on public.nomad_profiles,public.nomad_member_records,public.nomad_service_requests from public,anon,authenticated;
grant select,insert,update on public.nomad_profiles to authenticated;
grant select,insert,update,delete on public.nomad_member_records to authenticated;
grant select,insert on public.nomad_service_requests to authenticated;
create policy "profile select own" on public.nomad_profiles for select to authenticated using(id=(select auth.uid()));
create policy "profile insert own" on public.nomad_profiles for insert to authenticated with check(id=(select auth.uid()));
create policy "profile update own" on public.nomad_profiles for update to authenticated using(id=(select auth.uid())) with check(id=(select auth.uid()));
create policy "records select own" on public.nomad_member_records for select to authenticated using(user_id=(select auth.uid()));
create policy "records insert own" on public.nomad_member_records for insert to authenticated with check(user_id=(select auth.uid()));
create policy "records update own" on public.nomad_member_records for update to authenticated using(user_id=(select auth.uid())) with check(user_id=(select auth.uid()));
create policy "records delete own" on public.nomad_member_records for delete to authenticated using(user_id=(select auth.uid()));
create policy "requests select own" on public.nomad_service_requests for select to authenticated using(user_id=(select auth.uid()));
create policy "requests insert own" on public.nomad_service_requests for insert to authenticated with check(user_id=(select auth.uid()) and status='new');
create index if not exists nomad_records_by_kind on public.nomad_member_records(user_id,kind,updated_at desc);
create index if not exists nomad_requests_by_user on public.nomad_service_requests(user_id,created_at desc);
create or replace function nomad_private.nomad_profile_created() returns trigger language plpgsql security definer set search_path='' as $$
declare arriving date;
begin
 begin arriving:=nullif(new.raw_user_meta_data->>'arrival_date','')::date; exception when others then arriving:=null; end;
 insert into public.nomad_profiles(id,first_name,last_name,language,phone,country,city,interests,newsletter,arrival_date)
 values(new.id,left(coalesce(new.raw_user_meta_data->>'first_name',''),80),left(coalesce(new.raw_user_meta_data->>'last_name',''),100),
 case when new.raw_user_meta_data->>'language' in ('es','en','pt','de','zh','ru','uk','sr') then new.raw_user_meta_data->>'language' else 'es' end,
 left(coalesce(new.raw_user_meta_data->>'phone',''),40),left(coalesce(new.raw_user_meta_data->>'country',''),100),left(coalesce(new.raw_user_meta_data->>'city',''),100),
 array(select distinct value from jsonb_array_elements_text(case when jsonb_typeof(new.raw_user_meta_data->'interests')='array' then new.raw_user_meta_data->'interests' else '[]'::jsonb end) where value ~ '^[a-z0-9-]{1,60}$' limit 30),
 coalesce(new.raw_user_meta_data->>'newsletter','false')='true',arriving)
 on conflict(id) do nothing;
 return new;
end;$$;
revoke all on function nomad_private.nomad_profile_created() from public;
create trigger nomad_new_user after insert on auth.users for each row execute function nomad_private.nomad_profile_created();
create or replace function nomad_private.nomad_record_limit() returns trigger language plpgsql security invoker set search_path='' as $$
begin
 perform id from public.nomad_profiles where id=new.user_id for update;
 if (select count(*) from public.nomad_member_records where user_id=new.user_id)>=500
 and not exists(select 1 from public.nomad_member_records where user_id=new.user_id and id=new.id) then
 raise exception 'Member record limit reached' using errcode='23514';
 end if;
 new.updated_at=now();return new;
end;$$;
revoke all on function nomad_private.nomad_record_limit() from public;
create trigger nomad_member_record_limit before insert or update on public.nomad_member_records for each row execute function nomad_private.nomad_record_limit();

commit;
