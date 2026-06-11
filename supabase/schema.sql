create extension if not exists "pgcrypto";

do $$
begin
  if not exists (select 1 from pg_type where typname = 'document_type') then
    create type public.document_type as enum ('soap_note', 'session_plan', 'social_history');
  end if;
end $$;

alter type public.document_type add value if not exists 'session_plan';
alter type public.document_type add value if not exists 'social_history';

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  role text check (role in ('social_worker', 'school_social_worker', 'iic_clinician')),
  organization text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.documents (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  title text not null,
  document_type public.document_type not null default 'soap_note',
  content text not null,
  input jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.session_plans (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  age integer,
  grade text,
  concerns text not null,
  strengths text,
  needs text not null,
  family_challenges text,
  school_concerns text,
  generated_plan text not null,
  created_at timestamptz not null default now()
);

create table if not exists public.social_histories (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  student_name text not null,
  age integer,
  grade text,
  school text,
  parent_guardian_concerns text,
  family_home_background text,
  developmental_history text,
  medical_mental_health_history text,
  academic_concerns text,
  behavioral_social_emotional_concerns text,
  attendance_concerns text,
  strengths text,
  services_interventions_tried text,
  reason_for_referral text not null,
  generated_report text not null,
  created_at timestamptz not null default now()
);

create table if not exists public.iep_goals (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  student_name text not null,
  student_age integer,
  grade text not null,
  diagnosis text,
  presenting_concern text,
  current_level_of_performance text,
  goal_area text not null,
  generated_goal text not null,
  created_at timestamptz not null default now()
);

create table if not exists public.fbas (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  student_name text not null,
  age integer,
  grade text,
  school text,
  diagnosis_disability text,
  target_behavior text not null,
  setting_location text,
  antecedents_triggers text,
  consequences_responses text,
  frequency text,
  duration text,
  intensity text,
  current_interventions_tried text,
  strengths_protective_factors text,
  hypothesized_function text,
  generated_fba text not null,
  created_at timestamptz not null default now()
);

create table if not exists public.bips (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  student_name text not null,
  age integer,
  grade text,
  target_behavior text not null,
  function_of_behavior text,
  replacement_behavior text,
  prevention_strategies text,
  reinforcement_plan text,
  staff_response text,
  crisis_safety_plan text,
  data_collection_method text,
  generated_bip text not null,
  created_at timestamptz not null default now()
);

create table if not exists public.evaluation_summaries (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  student_name text not null,
  age integer,
  grade text,
  school text,
  reason_for_evaluation text not null,
  academic_findings text,
  behavioral_findings text,
  social_emotional_findings text,
  parent_input text,
  teacher_input text,
  assessment_results text,
  attendance_concerns text,
  strengths text,
  needs text,
  eligibility_category_being_considered text,
  recommendations_requested text,
  generated_summary text not null,
  created_at timestamptz not null default now()
);

create table if not exists public.state_resource_entries (
  id uuid primary key default gen_random_uuid(),
  state_code text not null,
  state_name text not null,
  category text not null check (category in (
    'Licensing Resources',
    'NASW Resources',
    'Crisis Resources',
    'School Social Work Resources',
    'Community Resources'
  )),
  resource_type text not null,
  title text not null,
  description text not null default '',
  url text not null check (url ~ '^https://'),
  source_label text not null default 'Official resource',
  tags text[] not null default '{}',
  is_active boolean not null default true,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (state_code, category, title)
);

create table if not exists public.saved_resources (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  title text not null,
  type text not null,
  category text not null,
  tags text[] not null default '{}',
  notes text not null default '',
  content text not null default '',
  file_url text,
  source_tool text not null,
  is_favorite boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists saved_resources_user_created_idx
on public.saved_resources (user_id, created_at desc);

create index if not exists saved_resources_user_category_idx
on public.saved_resources (user_id, category);

create index if not exists state_resource_entries_state_category_idx
on public.state_resource_entries (state_code, category, sort_order);

create or replace function public.set_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

drop trigger if exists profiles_set_updated_at on public.profiles;
create trigger profiles_set_updated_at
before update on public.profiles
for each row execute function public.set_updated_at();

drop trigger if exists documents_set_updated_at on public.documents;
create trigger documents_set_updated_at
before update on public.documents
for each row execute function public.set_updated_at();

create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, full_name)
  values (new.id, new.raw_user_meta_data->>'full_name')
  on conflict (id) do nothing;
  return new;
end;
$$ language plpgsql security definer;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
after insert on auth.users
for each row execute function public.handle_new_user();

alter table public.profiles enable row level security;
alter table public.documents enable row level security;
alter table public.session_plans enable row level security;
alter table public.social_histories enable row level security;
alter table public.iep_goals enable row level security;
alter table public.fbas enable row level security;
alter table public.bips enable row level security;
alter table public.evaluation_summaries enable row level security;
alter table public.state_resource_entries enable row level security;
alter table public.saved_resources enable row level security;

drop policy if exists "Users can view own profile" on public.profiles;
create policy "Users can view own profile"
on public.profiles for select
using (auth.uid() = id);

drop policy if exists "Users can update own profile" on public.profiles;
create policy "Users can update own profile"
on public.profiles for update
using (auth.uid() = id)
with check (auth.uid() = id);

drop policy if exists "Users can view own documents" on public.documents;
create policy "Users can view own documents"
on public.documents for select
using (auth.uid() = user_id);

drop policy if exists "Users can insert own documents" on public.documents;
create policy "Users can insert own documents"
on public.documents for insert
with check (auth.uid() = user_id);

drop policy if exists "Users can update own documents" on public.documents;
create policy "Users can update own documents"
on public.documents for update
using (auth.uid() = user_id)
with check (auth.uid() = user_id);

drop policy if exists "Users can delete own documents" on public.documents;
create policy "Users can delete own documents"
on public.documents for delete
using (auth.uid() = user_id);

drop policy if exists "Users can view own session plans" on public.session_plans;
create policy "Users can view own session plans"
on public.session_plans for select
using (auth.uid() = user_id);

drop policy if exists "Users can insert own session plans" on public.session_plans;
create policy "Users can insert own session plans"
on public.session_plans for insert
with check (auth.uid() = user_id);

drop policy if exists "Users can update own session plans" on public.session_plans;
create policy "Users can update own session plans"
on public.session_plans for update
using (auth.uid() = user_id)
with check (auth.uid() = user_id);

drop policy if exists "Users can delete own session plans" on public.session_plans;
create policy "Users can delete own session plans"
on public.session_plans for delete
using (auth.uid() = user_id);

drop policy if exists "Users can view own social histories" on public.social_histories;
create policy "Users can view own social histories"
on public.social_histories for select
using (auth.uid() = user_id);

drop policy if exists "Users can insert own social histories" on public.social_histories;
create policy "Users can insert own social histories"
on public.social_histories for insert
with check (auth.uid() = user_id);

drop policy if exists "Users can update own social histories" on public.social_histories;
create policy "Users can update own social histories"
on public.social_histories for update
using (auth.uid() = user_id)
with check (auth.uid() = user_id);

drop policy if exists "Users can delete own social histories" on public.social_histories;
create policy "Users can delete own social histories"
on public.social_histories for delete
using (auth.uid() = user_id);

drop policy if exists "Users can view own iep goals" on public.iep_goals;
create policy "Users can view own iep goals"
on public.iep_goals for select
using (auth.uid() = user_id);

drop policy if exists "Users can insert own iep goals" on public.iep_goals;
create policy "Users can insert own iep goals"
on public.iep_goals for insert
with check (auth.uid() = user_id);

drop policy if exists "Users can update own iep goals" on public.iep_goals;
create policy "Users can update own iep goals"
on public.iep_goals for update
using (auth.uid() = user_id)
with check (auth.uid() = user_id);

drop policy if exists "Users can delete own iep goals" on public.iep_goals;
create policy "Users can delete own iep goals"
on public.iep_goals for delete
using (auth.uid() = user_id);

drop policy if exists "Users can view own fbas" on public.fbas;
create policy "Users can view own fbas"
on public.fbas for select
using (auth.uid() = user_id);

drop policy if exists "Users can insert own fbas" on public.fbas;
create policy "Users can insert own fbas"
on public.fbas for insert
with check (auth.uid() = user_id);

drop policy if exists "Users can update own fbas" on public.fbas;
create policy "Users can update own fbas"
on public.fbas for update
using (auth.uid() = user_id)
with check (auth.uid() = user_id);

drop policy if exists "Users can delete own fbas" on public.fbas;
create policy "Users can delete own fbas"
on public.fbas for delete
using (auth.uid() = user_id);

drop policy if exists "Users can view own bips" on public.bips;
create policy "Users can view own bips"
on public.bips for select
using (auth.uid() = user_id);

drop policy if exists "Users can insert own bips" on public.bips;
create policy "Users can insert own bips"
on public.bips for insert
with check (auth.uid() = user_id);

drop policy if exists "Users can update own bips" on public.bips;
create policy "Users can update own bips"
on public.bips for update
using (auth.uid() = user_id)
with check (auth.uid() = user_id);

drop policy if exists "Users can delete own bips" on public.bips;
create policy "Users can delete own bips"
on public.bips for delete
using (auth.uid() = user_id);

drop policy if exists "Users can view own evaluation summaries" on public.evaluation_summaries;
create policy "Users can view own evaluation summaries"
on public.evaluation_summaries for select
using (auth.uid() = user_id);

drop policy if exists "Users can insert own evaluation summaries" on public.evaluation_summaries;
create policy "Users can insert own evaluation summaries"
on public.evaluation_summaries for insert
with check (auth.uid() = user_id);

drop policy if exists "Users can update own evaluation summaries" on public.evaluation_summaries;
create policy "Users can update own evaluation summaries"
on public.evaluation_summaries for update
using (auth.uid() = user_id)
with check (auth.uid() = user_id);

drop policy if exists "Users can delete own evaluation summaries" on public.evaluation_summaries;
create policy "Users can delete own evaluation summaries"
on public.evaluation_summaries for delete
using (auth.uid() = user_id);

drop policy if exists "Authenticated users can view active state resources" on public.state_resource_entries;
create policy "Authenticated users can view active state resources"
on public.state_resource_entries for select
using (is_active = true);

drop policy if exists "Users can view own saved resources" on public.saved_resources;
create policy "Users can view own saved resources"
on public.saved_resources for select
using (auth.uid() = user_id);

drop policy if exists "Users can insert own saved resources" on public.saved_resources;
create policy "Users can insert own saved resources"
on public.saved_resources for insert
with check (auth.uid() = user_id);

drop policy if exists "Users can update own saved resources" on public.saved_resources;
create policy "Users can update own saved resources"
on public.saved_resources for update
using (auth.uid() = user_id)
with check (auth.uid() = user_id);

drop policy if exists "Users can delete own saved resources" on public.saved_resources;
create policy "Users can delete own saved resources"
on public.saved_resources for delete
using (auth.uid() = user_id);

drop trigger if exists state_resource_entries_set_updated_at on public.state_resource_entries;
create trigger state_resource_entries_set_updated_at
before update on public.state_resource_entries
for each row execute function public.set_updated_at();

drop trigger if exists saved_resources_set_updated_at on public.saved_resources;
create trigger saved_resources_set_updated_at
before update on public.saved_resources
for each row execute function public.set_updated_at();

insert into public.state_resource_entries
  (state_code, state_name, category, resource_type, title, description, url, source_label, tags, sort_order)
values
  ('NJ', 'New Jersey', 'Licensing Resources', 'Licensing board', 'New Jersey State Board of Social Work Examiners', 'Official licensing board for New Jersey social work credentials.', 'https://www.njconsumeraffairs.gov/sw', 'NJ Division of Consumer Affairs', array['licensing','board'], 10),
  ('NJ', 'New Jersey', 'Licensing Resources', 'License verification link', 'New Jersey License Verification', 'Official verification page for New Jersey social work licenses.', 'https://www.njconsumeraffairs.gov/sw/Pages/verification.aspx', 'NJ Division of Consumer Affairs', array['verification','license lookup'], 20),
  ('NJ', 'New Jersey', 'NASW Resources', 'State NASW chapter', 'NASW New Jersey Chapter', 'State chapter resources, advocacy, membership, and professional training information.', 'https://naswnj.socialworkers.org/', 'NASW-NJ', array['NASW','membership','training'], 30),
  ('NJ', 'New Jersey', 'Crisis Resources', '988', '988 Suicide & Crisis Lifeline', 'National crisis support resource available by calling or texting 988.', 'https://988lifeline.org/', '988 Lifeline', array['988','crisis'], 40),
  ('NJ', 'New Jersey', 'School Social Work Resources', 'Special education resources', 'NJDOE Special Education', 'New Jersey special education guidance, parent resources, and compliance information.', 'https://www.nj.gov/education/specialed/', 'NJDOE', array['special education','IDEA','CST'], 50),
  ('NJ', 'New Jersey', 'Community Resources', 'Family support organizations', 'NJ 211', 'Public information and referral resource for health, human services, housing, food, and crisis support.', 'https://www.nj211.org/', 'NJ 211', array['family support','referrals'], 60),

  ('PA', 'Pennsylvania', 'Licensing Resources', 'Licensing board', 'Pennsylvania Social Work Licensing Board', 'Official licensing board for Pennsylvania social work credentials.', 'https://www.pa.gov/agencies/dos/department-and-offices/bpoa/boards-commissions/social-workers-marriage-family-therapists-professional-counselors.html', 'PA Department of State', array['licensing','board'], 10),
  ('PA', 'Pennsylvania', 'Licensing Resources', 'License verification link', 'Pennsylvania License Verification', 'Official Pennsylvania professional license verification through PALS.', 'https://www.pa.gov/agencies/dos/programs/professional-licensing/verify-a-professional', 'PA Department of State', array['verification','PALS'], 20),
  ('PA', 'Pennsylvania', 'NASW Resources', 'State NASW chapter', 'NASW Pennsylvania Chapter', 'Pennsylvania chapter membership, continuing education, advocacy, and training opportunities.', 'https://www.nasw-pa.org/', 'NASW-PA', array['NASW','training','membership'], 30),
  ('PA', 'Pennsylvania', 'Crisis Resources', '988', '988 Suicide & Crisis Lifeline', 'National crisis support resource available by calling or texting 988.', 'https://988lifeline.org/', '988 Lifeline', array['988','crisis'], 40),
  ('PA', 'Pennsylvania', 'School Social Work Resources', 'State DOE links', 'Pennsylvania Department of Education', 'Official Pennsylvania education and school guidance.', 'https://www.pa.gov/agencies/education.html', 'PDE', array['DOE','school'], 50),
  ('PA', 'Pennsylvania', 'Community Resources', 'Family support organizations', 'PA 211', 'Public information and referral for local community resources.', 'https://www.pa211.org/', 'PA 211', array['family support','referrals'], 60),

  ('DE', 'Delaware', 'Licensing Resources', 'Licensing board', 'Delaware Board of Social Work Examiners', 'Official Delaware social work licensing board information.', 'https://dpr.delaware.gov/boards/socialworkers/', 'Delaware DPR', array['licensing','board'], 10),
  ('DE', 'Delaware', 'Licensing Resources', 'License verification link', 'Delaware License Look-Up', 'Official Delaware professional license verification.', 'https://delpros.delaware.gov/oh_verifylicense', 'Delaware DPR', array['verification','license lookup'], 20),
  ('DE', 'Delaware', 'NASW Resources', 'State NASW chapter', 'NASW Delaware Chapter', 'Delaware chapter information through NASW chapter resources.', 'https://www.socialworkers.org/About/Chapters/Find-a-Chapter', 'NASW', array['NASW','membership'], 30),
  ('DE', 'Delaware', 'Crisis Resources', '988', '988 Suicide & Crisis Lifeline', 'National crisis support resource available by calling or texting 988.', 'https://988lifeline.org/', '988 Lifeline', array['988','crisis'], 40),
  ('DE', 'Delaware', 'School Social Work Resources', 'State DOE links', 'Delaware Department of Education', 'Official Delaware education and school guidance.', 'https://education.delaware.gov/', 'Delaware DOE', array['DOE','school'], 50),
  ('DE', 'Delaware', 'Community Resources', 'Family support organizations', 'Delaware 211', 'Public information and referral for local community resources.', 'https://delaware211.org/', 'Delaware 211', array['family support','referrals'], 60),

  ('NY', 'New York', 'Licensing Resources', 'Licensing board', 'New York State Education Department Office of the Professions', 'Official New York social work licensing information.', 'https://www.op.nysed.gov/professions/social-work', 'NYSED Office of the Professions', array['licensing','board'], 10),
  ('NY', 'New York', 'Licensing Resources', 'License verification link', 'New York Professional License Verification', 'Official New York professional verification search.', 'https://www.op.nysed.gov/verification-search', 'NYSED Office of the Professions', array['verification','license lookup'], 20),
  ('NY', 'New York', 'NASW Resources', 'State NASW chapter', 'NASW New York Chapter', 'New York chapter membership, advocacy, professional updates, and training information.', 'https://naswny.socialworkers.org/', 'NASW-NY', array['NASW','training','membership'], 30),
  ('NY', 'New York', 'Crisis Resources', '988', '988 Suicide & Crisis Lifeline', 'National crisis support resource available by calling or texting 988.', 'https://988lifeline.org/', '988 Lifeline', array['988','crisis'], 40),
  ('NY', 'New York', 'School Social Work Resources', 'State DOE links', 'New York State Education Department', 'Official New York education and school guidance.', 'https://www.nysed.gov/', 'NYSED', array['DOE','school'], 50),
  ('NY', 'New York', 'Community Resources', 'Family support organizations', 'New York 211', 'Public information and referral for local community resources.', 'https://www.211ny.org/', '211 NY', array['family support','referrals'], 60)
on conflict (state_code, category, title) do update set
  resource_type = excluded.resource_type,
  description = excluded.description,
  url = excluded.url,
  source_label = excluded.source_label,
  tags = excluded.tags,
  sort_order = excluded.sort_order,
  is_active = true;
