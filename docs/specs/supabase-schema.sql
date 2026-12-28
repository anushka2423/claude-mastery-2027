-- Run once in the Supabase SQL Editor.
create table if not exists public.registrations (
  id          uuid primary key default gen_random_uuid(),
  full_name   text not null check (char_length(full_name) between 1 and 120),
  email       text not null unique check (char_length(email) <= 254 and email = lower(email)),
  role        text not null check (role in ('Product Manager','Senior / Lead PM','AI / ML PM','Student / Career switcher','Other')),
  created_at  timestamptz not null default now()
);

-- RLS on, with no policies: the public (anon) key can neither read nor write.
-- The server uses the secret key, which bypasses RLS.
alter table public.registrations enable row level security;
revoke all on public.registrations from anon, authenticated;
