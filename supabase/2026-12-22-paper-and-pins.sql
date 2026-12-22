-- ilovegaam: paper styles (admin-controlled) and pins that follow a signed-in person. Additive and rerunnable.
-- Run this BEFORE deploying the matching site code: the site reads events.paper_style.

-- one event can be locked to a paper style; null = follow the wall's setting
alter table ilovegaam.events add column if not exists paper_style text;
alter table ilovegaam.events drop constraint if exists events_paper_style_check;
alter table ilovegaam.events add constraint events_paper_style_check check (paper_style in ('fresh','worn','battered'));

-- the whole wall: random (fresh or worn, per poster) | fresh | worn | battered
insert into ilovegaam.settings (key, value) values ('paper', '{"mode":"random"}') on conflict (key) do nothing;
drop policy if exists "admin writes paper" on ilovegaam.settings;
drop policy if exists "admin adds paper" on ilovegaam.settings;
create policy "admin writes paper" on ilovegaam.settings for update to authenticated
  using (key = 'paper' and ilovegaam.is_admin()) with check (key = 'paper' and ilovegaam.is_admin());
create policy "admin adds paper" on ilovegaam.settings for insert to authenticated
  with check (key = 'paper' and ilovegaam.is_admin());
grant insert, update on ilovegaam.settings to authenticated;

-- pins: each person reads and changes only their own
create table if not exists ilovegaam.pins (
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  key text not null check (length(key) between 1 and 200),
  created_at timestamptz not null default now(),
  primary key (user_id, key));
alter table ilovegaam.pins enable row level security;
revoke all on ilovegaam.pins from anon;
grant select, insert, delete on ilovegaam.pins to authenticated;
drop policy if exists "own pins" on ilovegaam.pins;
create policy "own pins" on ilovegaam.pins for all to authenticated
  using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));

notify pgrst, 'reload schema';
