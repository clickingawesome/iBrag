-- iBrag MVP schema: profiles, referrals, leads and quiz results.
-- Run in the Supabase SQL editor (or `supabase db push`) after creating the project.

create extension if not exists pgcrypto;

-- Profiles ---------------------------------------------------------------
create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  full_name text,
  avatar_url text,
  referral_code text unique not null default lower(substr(encode(gen_random_bytes(6), 'hex'), 1, 8)),
  referred_by uuid references public.profiles (id) on delete set null,
  plan text not null default 'none' check (plan in ('none', 'launch-kit', 'interview-ready', 'hired-and-known')),
  membership_status text not null default 'none' check (membership_status in ('none', 'included', 'active', 'paused', 'canceled')),
  free_months_earned integer not null default 0,
  points integer not null default 0,
  created_at timestamptz not null default now()
);

alter table public.profiles enable row level security;

create policy "Members read their own profile" on public.profiles
  for select using (auth.uid() = id);
create policy "Members update their own profile" on public.profiles
  for update using (auth.uid() = id) with check (auth.uid() = id);

-- Create a profile automatically when someone signs up (Google or email).
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, full_name, avatar_url)
  values (
    new.id,
    coalesce(new.raw_user_meta_data ->> 'full_name', new.raw_user_meta_data ->> 'name'),
    coalesce(new.raw_user_meta_data ->> 'avatar_url', new.raw_user_meta_data ->> 'picture')
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- Referrals --------------------------------------------------------------
-- A referral is "pending" at sign-up and "rewarded" when the friend makes a first purchase,
-- at which point the referrer earns one free month.
create table if not exists public.referrals (
  id uuid primary key default gen_random_uuid(),
  referrer_id uuid not null references public.profiles (id) on delete cascade,
  referred_id uuid not null unique references public.profiles (id) on delete cascade,
  status text not null default 'pending' check (status in ('pending', 'rewarded')),
  reward_months integer not null default 1,
  created_at timestamptz not null default now(),
  rewarded_at timestamptz
);

alter table public.referrals enable row level security;

create policy "Referrers see their referrals" on public.referrals
  for select using (auth.uid() = referrer_id or auth.uid() = referred_id);

-- Called once after sign-up with the code from the ibrag_ref cookie.
create or replace function public.claim_referral(code text)
returns boolean
language plpgsql
security definer
set search_path = public
as $$
declare
  referrer uuid;
begin
  if auth.uid() is null then
    return false;
  end if;

  select id into referrer from public.profiles where referral_code = lower(code);

  if referrer is null or referrer = auth.uid() then
    return false;
  end if;

  -- Only new members can be referred, and only once.
  if exists (select 1 from public.referrals where referred_id = auth.uid()) then
    return false;
  end if;

  update public.profiles set referred_by = referrer where id = auth.uid() and referred_by is null;
  insert into public.referrals (referrer_id, referred_id) values (referrer, auth.uid());
  return true;
end;
$$;

grant execute on function public.claim_referral(text) to authenticated;

-- Mark a referral rewarded (call from the payment webhook with the service role).
create or replace function public.reward_referral(friend uuid)
returns void
language plpgsql
security definer
set search_path = public
as $$
declare
  r public.referrals;
begin
  select * into r from public.referrals where referred_id = friend and status = 'pending';
  if r.id is null then
    return;
  end if;
  update public.referrals set status = 'rewarded', rewarded_at = now() where id = r.id;
  update public.profiles set free_months_earned = free_months_earned + r.reward_months where id = r.referrer_id;
end;
$$;

revoke execute on function public.reward_referral(uuid) from public, anon, authenticated;

-- Leads (quiz email capture, prompt guide, waitlist) -----------------------
create table if not exists public.leads (
  id uuid primary key default gen_random_uuid(),
  email text not null,
  source text not null,
  detail text,
  referral_code text,
  created_at timestamptz not null default now()
);

alter table public.leads enable row level security;

-- Anyone may submit a lead; nobody can read leads through the public API.
create policy "Anyone can submit a lead" on public.leads
  for insert to anon, authenticated with check (
    char_length(email) between 5 and 254 and email like '%@%' and char_length(source) <= 64
  );

-- Quiz results -------------------------------------------------------------
create table if not exists public.quiz_results (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references public.profiles (id) on delete cascade,
  quiz text not null,
  result text not null,
  created_at timestamptz not null default now()
);

alter table public.quiz_results enable row level security;

create policy "Anyone can save a quiz result" on public.quiz_results
  for insert to anon, authenticated with check (user_id is null or user_id = auth.uid());
create policy "Members read their own quiz results" on public.quiz_results
  for select using (auth.uid() = user_id);
