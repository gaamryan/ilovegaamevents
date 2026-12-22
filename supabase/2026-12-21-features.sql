-- ilovegaam: post-an-event, review queue, weekly digest (gaam-sites, schema ilovegaam). Rerunnable.
set search_path = ilovegaam, public, extensions;

-- who is an admin (Ryan's gaam-sites login is in ilovegaam.admins)
create or replace function ilovegaam.is_admin() returns boolean
language sql stable security definer set search_path = ilovegaam, public as
$$ select exists (select 1 from ilovegaam.admins where user_id = auth.uid()) $$;
grant execute on function ilovegaam.is_admin() to anon, authenticated;

-- admins can see and change everything (public still only reads approved events)
do $$ declare t text; begin
  foreach t in array array['events','venues','organizers','series','event_categories','submissions'] loop
    execute format('drop policy if exists "admin all" on ilovegaam.%I', t);
    execute format('create policy "admin all" on ilovegaam.%I for all to authenticated using (ilovegaam.is_admin()) with check (ilovegaam.is_admin())', t);
    execute format('grant select, insert, update, delete on ilovegaam.%I to authenticated', t);
  end loop;
end $$;
alter table ilovegaam.submissions enable row level security;
alter table ilovegaam.submissions add column if not exists wants_email boolean not null default false;
alter table ilovegaam.submissions add column if not exists notified_at timestamptz;
alter table ilovegaam.submissions add column if not exists repeat text;

-- private settings: never readable through the API (no policies, no grants)
create table if not exists ilovegaam.private_settings (key text primary key, value text not null);
alter table ilovegaam.private_settings enable row level security;
revoke all on ilovegaam.private_settings from anon, authenticated;

create or replace function ilovegaam._slug(t text) returns text language sql immutable as
$$ select coalesce(nullif(trim(both '-' from regexp_replace(lower(coalesce(t,'')), '[^a-z0-9]+', '-', 'g')), ''), 'x') $$;

-- public "Post an event" form. Lands as pending; contact details go to the private submissions table.
create or replace function ilovegaam.submit_event(p jsonb) returns text
language plpgsql security definer set search_path = ilovegaam, public, extensions as $$
declare
  v_title text := left(trim(p->>'title'), 80);
  v_email text := lower(trim(p->>'email'));
  v_venue text := left(trim(p->>'venue'), 80);
  v_city text := coalesce(nullif(trim(p->>'city'),''), 'Jacksonville');
  v_start timestamptz; v_end timestamptz;
  v_venue_id uuid; v_cat uuid; v_id uuid := gen_random_uuid(); v_slug text; v_vslug text;
  v_price numeric; v_img text := nullif(trim(p->>'image_url'),'');
begin
  if coalesce(v_title,'') = '' or coalesce(v_venue,'') = '' then raise exception 'Event name and venue are required'; end if;
  if v_email !~ '^[^@\s]+@[^@\s]+\.[^@\s]+$' then raise exception 'A valid email is required'; end if;
  if (p->>'organizer_ok')::boolean is not true then raise exception 'Please confirm you are the organizer or have their OK'; end if;
  begin
    v_start := ((p->>'date') || ' ' || (p->>'time'))::timestamp at time zone 'America/New_York';
    if nullif(p->>'end_time','') is not null then
      v_end := ((p->>'date') || ' ' || (p->>'end_time'))::timestamp at time zone 'America/New_York';
      if v_end <= v_start then v_end := v_end + interval '1 day'; end if;
    end if;
  exception when others then raise exception 'Check the date and time'; end;
  if v_start < now() - interval '1 day' or v_start > now() + interval '400 days' then raise exception 'That date is out of range'; end if;
  -- rate limits: 5 per email per day, 40 per hour overall
  if (select count(*) from submissions where email = v_email and created_at > now() - interval '1 day') >= 5
     or (select count(*) from submissions where created_at > now() - interval '1 hour') >= 40 then
    raise exception 'Too many submissions right now. Please try again later';
  end if;
  if v_img is not null and v_img not like 'https://xbqfytymtoyurlrilpsi.supabase.co/storage/v1/object/public/ilovegaam-uploads/%' then v_img := null; end if;

  select id into v_venue_id from venues where lower(name) = lower(v_venue) limit 1;
  if v_venue_id is null then
    v_vslug := _slug(v_venue);
    if exists (select 1 from venues where slug = v_vslug) then v_vslug := v_vslug || '-' || left(gen_random_uuid()::text, 4); end if;
    insert into venues (slug, name, area, city, state) values (v_vslug, v_venue, nullif(left(trim(p->>'area'),40),''), v_city, 'FL') returning id into v_venue_id;
  end if;
  select id into v_cat from categories where slug = case p->>'cat' when 'art' then 'arts-culture' when 'music' then 'music' else 'nerds-gaming' end;
  v_price := nullif(regexp_replace(coalesce(p->>'price',''), '[^0-9.]', '', 'g'), '')::numeric;
  v_slug := _slug(v_title) || '-' || left(v_id::text, 8);
  insert into events (id, slug, title, description, start_time, end_time, venue_id, category_id, image_url, ticket_url,
    price_min, price_max, is_free, pricing_at_site, status, source, poster_style, poster_colors)
  values (v_id, v_slug, v_title, nullif(left(trim(p->>'sub'), 500),''), v_start, v_end, v_venue_id, v_cat, v_img,
    nullif(left(trim(p->>'ticket'), 500),''), case when (p->>'free')::boolean then null else v_price end,
    case when (p->>'free')::boolean then null else v_price end, coalesce((p->>'free')::boolean,false),
    v_price is null and not coalesce((p->>'free')::boolean,false), 'pending', 'submission',
    case when v_img is null then nullif(left(p->>'tpl',20),'') end,
    case when nullif(p->>'c1','') is not null then array[left(p->>'c1',9), coalesce(nullif(left(p->>'c2',9),''), '#111')] end);
  insert into event_categories (event_id, category_id) values (v_id, v_cat) on conflict do nothing;
  insert into submissions (event_id, email, note, wants_email, repeat)
  values (v_id, v_email, nullif(left(p->>'note',500),''), coalesce((p->>'news')::boolean,false), nullif(p->>'repeat','once'));
  return v_slug;
end $$;
revoke all on function ilovegaam.submit_event(jsonb) from public;
grant execute on function ilovegaam.submit_event(jsonb) to anon, authenticated;

-- flyer uploads for submissions (public read; anyone may add an image, 5 MB max, images only)
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('ilovegaam-uploads', 'ilovegaam-uploads', true, 5242880, array['image/jpeg','image/png','image/webp','image/gif'])
on conflict (id) do update set public = true, file_size_limit = 5242880, allowed_mime_types = array['image/jpeg','image/png','image/webp','image/gif'];
drop policy if exists "ilovegaam: upload flyers" on storage.objects;
create policy "ilovegaam: upload flyers" on storage.objects for insert to anon, authenticated
  with check (bucket_id = 'ilovegaam-uploads' and (storage.foldername(name))[1] = 'submissions');
drop policy if exists "ilovegaam: admin manages uploads" on storage.objects;
create policy "ilovegaam: admin manages uploads" on storage.objects for all to authenticated
  using (bucket_id = 'ilovegaam-uploads' and ilovegaam.is_admin()) with check (bucket_id = 'ilovegaam-uploads' and ilovegaam.is_admin());

-- weekly digest subscribers
create table if not exists ilovegaam.subscribers (
  id uuid primary key default gen_random_uuid(),
  email text not null unique,
  cities text[] not null default '{}',
  cats text[] not null default '{}',
  token uuid not null default gen_random_uuid(),
  confirmed_at timestamptz, unsubscribed_at timestamptz, last_sent_at timestamptz,
  created_at timestamptz not null default now());
alter table ilovegaam.subscribers enable row level security;
revoke all on ilovegaam.subscribers from anon, authenticated;
drop policy if exists "admin read" on ilovegaam.subscribers;
create policy "admin read" on ilovegaam.subscribers for select to authenticated using (ilovegaam.is_admin());
grant select on ilovegaam.subscribers to authenticated;

-- the site's server proves itself with a secret whose sha256 is in private_settings('server_secret_sha')
create or replace function ilovegaam._server_ok(p_secret text) returns boolean language sql stable security definer set search_path = ilovegaam, public, extensions as
$$ select coalesce(encode(extensions.digest(p_secret, 'sha256'), 'hex') = (select value from ilovegaam.private_settings where key = 'server_secret_sha'), false) $$;

-- sign-up: returns the confirm token (server only; it emails the link)
create or replace function ilovegaam.subscribe(p_secret text, p_email text, p_cities text[], p_cats text[]) returns jsonb
language plpgsql security definer set search_path = ilovegaam, public, extensions as $$
declare r subscribers;
begin
  if not _server_ok(p_secret) then raise exception 'not allowed'; end if;
  p_email := lower(trim(p_email));
  if p_email !~ '^[^@\s]+@[^@\s]+\.[^@\s]+$' then raise exception 'A valid email is required'; end if;
  if (select count(*) from subscribers where created_at > now() - interval '1 hour') >= 60 then raise exception 'Too many sign-ups right now. Please try again later'; end if;
  insert into subscribers (email, cities, cats) values (p_email, coalesce(p_cities,'{}'), coalesce(p_cats,'{}'))
  on conflict (email) do update set cities = excluded.cities, cats = excluded.cats, unsubscribed_at = null
  returning * into r;
  return jsonb_build_object('token', r.token, 'confirmed', r.confirmed_at is not null);
end $$;

create or replace function ilovegaam.confirm_subscription(p_token uuid) returns boolean
language sql security definer set search_path = ilovegaam, public as
$$ update ilovegaam.subscribers set confirmed_at = coalesce(confirmed_at, now()), unsubscribed_at = null where token = p_token returning true $$;
create or replace function ilovegaam.unsubscribe(p_token uuid) returns boolean
language sql security definer set search_path = ilovegaam, public as
$$ update ilovegaam.subscribers set unsubscribed_at = now() where token = p_token returning true $$;

create or replace function ilovegaam.digest_recipients(p_secret text) returns table(email text, cities text[], cats text[], token uuid)
language plpgsql security definer set search_path = ilovegaam, public, extensions as $$
begin
  if not _server_ok(p_secret) then raise exception 'not allowed'; end if;
  return query select s.email, s.cities, s.cats, s.token from subscribers s
    where s.confirmed_at is not null and s.unsubscribed_at is null and (s.last_sent_at is null or s.last_sent_at < now() - interval '5 days');
end $$;
create or replace function ilovegaam.mark_sent(p_secret text, p_tokens uuid[]) returns int
language plpgsql security definer set search_path = ilovegaam, public, extensions as $$
declare n int;
begin
  if not _server_ok(p_secret) then raise exception 'not allowed'; end if;
  update subscribers set last_sent_at = now() where token = any(p_tokens);
  get diagnostics n = row_count; return n;
end $$;
revoke all on function ilovegaam.subscribe(text,text,text[],text[]), ilovegaam.confirm_subscription(uuid), ilovegaam.unsubscribe(uuid),
  ilovegaam.digest_recipients(text), ilovegaam.mark_sent(text,uuid[]), ilovegaam._server_ok(text) from public;
grant execute on function ilovegaam.subscribe(text,text,text[],text[]), ilovegaam.confirm_subscription(uuid), ilovegaam.unsubscribe(uuid),
  ilovegaam.digest_recipients(text), ilovegaam.mark_sent(text,uuid[]) to anon, authenticated;
