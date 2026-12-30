set local lock_timeout = '5s';
ALTER TABLE public.nomad_profiles DROP CONSTRAINT nomad_profiles_language_check;
ALTER TABLE public.nomad_profiles ADD CONSTRAINT nomad_profiles_language_check CHECK (language IN ('es','en','pt','de','zh','ru','uk','sr','fr'));
CREATE OR REPLACE FUNCTION nomad_private.nomad_profile_created()
 RETURNS trigger
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
declare arriving date;
begin
 begin arriving:=nullif(new.raw_user_meta_data->>'arrival_date','')::date; exception when others then arriving:=null; end;
 insert into public.nomad_profiles(id,first_name,last_name,language,phone,country,city,interests,newsletter,arrival_date)
 values(new.id,left(coalesce(new.raw_user_meta_data->>'first_name',''),80),left(coalesce(new.raw_user_meta_data->>'last_name',''),100),
 case when new.raw_user_meta_data->>'language' in ('es','en','pt','de','zh','ru','uk','sr','fr') then new.raw_user_meta_data->>'language' else 'es' end,
 left(coalesce(new.raw_user_meta_data->>'phone',''),40),left(coalesce(new.raw_user_meta_data->>'country',''),100),left(coalesce(new.raw_user_meta_data->>'city',''),100),
 array(select distinct value from jsonb_array_elements_text(case when jsonb_typeof(new.raw_user_meta_data->'interests')='array' then new.raw_user_meta_data->'interests' else '[]'::jsonb end) where value ~ '^[a-z0-9-]{1,60}$' limit 30),
 coalesce(new.raw_user_meta_data->>'newsletter','false')='true',arriving)
 on conflict(id) do nothing;
 return new;
end;$function$;
