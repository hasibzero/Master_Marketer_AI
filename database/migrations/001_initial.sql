-- Phase 1 Foundation: initial multi-tenant schema
-- Row Level Security is enabled on every tenant-scoped table.

-- Extensions
create extension if not exists pgcrypto;
create extension if not exists citext;

-- 1. auth.users is provided by Supabase Auth. We extend with a public profiles table.
create table public.users (
  id uuid references auth.users not null primary key,
  email citext,
  full_name text,
  avatar_url text,
  role text default 'member',
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- 2. Organizations (workspaces)
create table public.organizations (
  id uuid default gen_random_uuid() primary key,
  name text not null,
  slug text unique not null,
  plan text default 'free',
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- 3. Memberships link users to organizations with roles
create table public.memberships (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references public.users(id) on delete cascade not null,
  organization_id uuid references public.organizations(id) on delete cascade not null,
  role text default 'member', -- owner, admin, member
  created_at timestamptz default now(),
  unique (user_id, organization_id)
);

-- 4. Businesses belong to an organization
create table public.businesses (
  id uuid default gen_random_uuid() primary key,
  organization_id uuid references public.organizations(id) on delete cascade not null,
  name text not null,
  industry text,
  country text,
  language text default 'en',
  currency text default 'USD',
  website text,
  description text,
  logo_url text,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- 5. Brand profiles
create table public.brand_profiles (
  id uuid default gen_random_uuid() primary key,
  business_id uuid references public.businesses(id) on delete cascade not null,
  positioning text,
  usp text,
  brand_voice text,
  visual_style text,
  values text[],
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- 6. Products / services
create table public.products (
  id uuid default gen_random_uuid() primary key,
  business_id uuid references public.businesses(id) on delete cascade not null,
  name text not null,
  description text,
  price numeric,
  cost numeric,
  category text,
  image_url text,
  is_active boolean default true,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- 7. Brand assets (logos, photos, fonts, documents) stored in R2
create table public.brand_assets (
  id uuid default gen_random_uuid() primary key,
  business_id uuid references public.businesses(id) on delete cascade not null,
  kind text not null, -- logo, photo, font, document
  file_name text not null,
  storage_path text not null,
  mime_type text,
  size_bytes bigint,
  created_at timestamptz default now()
);

-- 8. Customer segments
create table public.customer_segments (
  id uuid default gen_random_uuid() primary key,
  business_id uuid references public.businesses(id) on delete cascade not null,
  name text not null,
  description text,
  attributes jsonb default '{}',
  created_at timestamptz default now()
);

-- 9. Competitors
create table public.competitors (
  id uuid default gen_random_uuid() primary key,
  business_id uuid references public.businesses(id) on delete cascade not null,
  name text not null,
  website text,
  positioning text,
  price_position text,
  created_at timestamptz default now()
);

-- 10. Research runs
create table public.research_runs (
  id uuid default gen_random_uuid() primary key,
  business_id uuid references public.businesses(id) on delete cascade not null,
  market text,
  industry text,
  country text,
  status text default 'queued', -- queued, researching, ready, failed
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- 11. Research sources
create table public.research_sources (
  id uuid default gen_random_uuid() primary key,
  research_run_id uuid references public.research_runs(id) on delete cascade not null,
  url text not null,
  title text,
  published_at timestamptz,
  retrieved_at timestamptz default now(),
  credibility text
);

-- 12. Research findings
create table public.research_findings (
  id uuid default gen_random_uuid() primary key,
  research_run_id uuid references public.research_runs(id) on delete cascade not null,
  source_id uuid references public.research_sources(id) on delete set null,
  finding text not null,
  confidence text, -- high, medium, low
  created_at timestamptz default now()
);

-- 13. Strategies
create table public.strategies (
  id uuid default gen_random_uuid() primary key,
  business_id uuid references public.businesses(id) on delete cascade not null,
  version int default 1,
  title text,
  positioning text,
  customer_segments jsonb default '[]',
  offers jsonb default '[]',
  channels jsonb default '[]',
  budget_recommendation numeric,
  objectives jsonb default '[]',
  status text default 'draft', -- draft, approved, archived
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- 14. Campaign plans
create table public.campaign_plans (
  id uuid default gen_random_uuid() primary key,
  strategy_id uuid references public.strategies(id) on delete cascade not null,
  business_id uuid references public.businesses(id) on delete cascade not null,
  name text not null,
  platform text,
  objective text,
  audience jsonb default '{}',
  budget_daily numeric,
  creative jsonb default '[]',
  destination text,
  kpis jsonb default '{}',
  status text default 'draft', -- draft, proposed, approved, published, archived
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- 15. Creative briefs
create table public.creative_briefs (
  id uuid default gen_random_uuid() primary key,
  campaign_plan_id uuid references public.campaign_plans(id) on delete cascade not null,
  business_id uuid references public.businesses(id) on delete cascade not null,
  hook text,
  offer text,
  placement text,
  audience text,
  usps text[],
  created_at timestamptz default now()
);

-- 16. Creative concepts
create table public.creative_concepts (
  id uuid default gen_random_uuid() primary key,
  creative_brief_id uuid references public.creative_briefs(id) on delete cascade not null,
  title text,
  description text,
  copy text,
  image_prompt text,
  video_prompt text,
  status text default 'draft', -- draft, selected, rejected
  created_at timestamptz default now()
);

-- 17. Creative assets (generated images/videos)
create table public.creative_assets (
  id uuid default gen_random_uuid() primary key,
  creative_concept_id uuid references public.creative_concepts(id) on delete set null,
  business_id uuid references public.businesses(id) on delete cascade not null,
  kind text not null, -- image, video
  storage_path text not null,
  mime_type text,
  width int,
  height int,
  duration_seconds int,
  prompt text,
  provider text,
  job_id text,
  status text default 'ready', -- generating, ready, failed
  created_at timestamptz default now()
);

-- 18. Integrations (connected external accounts)
create table public.integrations (
  id uuid default gen_random_uuid() primary key,
  business_id uuid references public.businesses(id) on delete cascade not null,
  provider text not null, -- meta, google_ads, tiktok, shopify, woocommerce, ga4
  account_id text,
  account_name text,
  encrypted_credentials text not null,
  token_expires_at timestamptz,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- 19. Metric facts (normalized advertising metrics)
create table public.metric_facts (
  id uuid default gen_random_uuid() primary key,
  business_id uuid references public.businesses(id) on delete cascade not null,
  platform text,
  campaign_id text,
  date date not null,
  impressions bigint default 0,
  clicks bigint default 0,
  spend numeric default 0,
  conversions bigint default 0,
  revenue numeric default 0,
  created_at timestamptz default now()
);

-- 20. Commerce orders
create table public.commerce_orders (
  id uuid default gen_random_uuid() primary key,
  business_id uuid references public.businesses(id) on delete cascade not null,
  external_id text,
  customer_email text,
  total numeric default 0,
  currency text default 'USD',
  status text,
  ordered_at timestamptz,
  created_at timestamptz default now()
);

-- 21. Experiments (A/B tests)
create table public.experiments (
  id uuid default gen_random_uuid() primary key,
  business_id uuid references public.businesses(id) on delete cascade not null,
  name text not null,
  hypothesis text,
  status text default 'draft',
  results jsonb default '{}',
  created_at timestamptz default now()
);

-- 22. Recommendations (optimization suggestions)
create table public.recommendations (
  id uuid default gen_random_uuid() primary key,
  business_id uuid references public.businesses(id) on delete cascade not null,
  type text,
  title text,
  description text,
  evidence text,
  status text default 'open', -- open, applied, dismissed
  created_at timestamptz default now()
);

-- 23. Approval requests (human approval system)
create table public.approval_requests (
  id uuid default gen_random_uuid() primary key,
  business_id uuid references public.businesses(id) on delete cascade not null,
  user_id uuid references public.users(id),
  action_type text not null,
  description text not null,
  account_affected text,
  expected_spend numeric,
  reversible boolean default true,
  status text default 'pending', -- pending, approved, rejected
  decided_at timestamptz,
  decided_by uuid references public.users(id),
  audit_data jsonb default '{}',
  created_at timestamptz default now()
);

-- 24. Agent runs (AI execution history)
create table public.agent_runs (
  id uuid default gen_random_uuid() primary key,
  business_id uuid references public.businesses(id) on delete cascade not null,
  agent text not null,
  input jsonb default '{}',
  output jsonb default '{}',
  model text,
  system_prompt_version text,
  status text default 'completed',
  created_at timestamptz default now()
);

-- 25. Generation jobs (image/video jobs)
create table public.generation_jobs (
  id uuid default gen_random_uuid() primary key,
  business_id uuid references public.businesses(id) on delete cascade not null,
  kind text not null, -- image, video
  status text default 'queued', -- queued, generating, processing, quality_checking, ready, failed
  progress int default 0,
  result_path text,
  error text,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- 26. Usage ledger
create table public.usage_ledger (
  id uuid default gen_random_uuid() primary key,
  business_id uuid references public.businesses(id) on delete cascade not null,
  provider text,
  model text,
  job_id text,
  input_parameters jsonb default '{}',
  output jsonb default '{}',
  actual_cost numeric,
  credits_deducted numeric default 0,
  created_at timestamptz default now()
);

-- 27. Audit logs
create table public.audit_logs (
  id uuid default gen_random_uuid() primary key,
  business_id uuid references public.businesses(id) on delete set null,
  user_id uuid references public.users(id) on delete set null,
  action text not null,
  target_table text,
  target_id uuid,
  metadata jsonb default '{}',
  created_at timestamptz default now()
);

-- Indexes
create index idx_memberships_org on public.memberships(organization_id);
create index idx_memberships_user on public.memberships(user_id);
create index idx_businesses_org on public.businesses(organization_id);
create index idx_brand_profiles_business on public.brand_profiles(business_id);
create index idx_products_business on public.products(business_id);
create index idx_brand_assets_business on public.brand_assets(business_id);
create index idx_customer_segments_business on public.customer_segments(business_id);
create index idx_competitors_business on public.competitors(business_id);
create index idx_research_runs_business on public.research_runs(business_id);
create index idx_research_sources_run on public.research_sources(research_run_id);
create index idx_research_findings_run on public.research_findings(research_run_id);
create index idx_strategies_business on public.strategies(business_id);
create index idx_campaign_plans_strategy on public.campaign_plans(strategy_id);
create index idx_campaign_plans_business on public.campaign_plans(business_id);
create index idx_creative_briefs_plan on public.creative_briefs(campaign_plan_id);
create index idx_creative_concepts_brief on public.creative_concepts(creative_brief_id);
create index idx_creative_assets_concept on public.creative_assets(creative_concept_id);
create index idx_creative_assets_business on public.creative_assets(business_id);
create index idx_integrations_business on public.integrations(business_id);
create index idx_metric_facts_business on public.metric_facts(business_id);
create index idx_metric_facts_date on public.metric_facts(date);
create index idx_commerce_orders_business on public.commerce_orders(business_id);
create index idx_experiments_business on public.experiments(business_id);
create index idx_recommendations_business on public.recommendations(business_id);
create index idx_approval_requests_business on public.approval_requests(business_id);
create index idx_agent_runs_business on public.agent_runs(business_id);
create index idx_generation_jobs_business on public.generation_jobs(business_id);
create index idx_usage_ledger_business on public.usage_ledger(business_id);
create index idx_audit_logs_business on public.audit_logs(business_id);

-- Row Level Security
alter table public.users enable row level security;
alter table public.organizations enable row level security;
alter table public.memberships enable row level security;
alter table public.businesses enable row level security;
alter table public.brand_profiles enable row level security;
alter table public.products enable row level security;
alter table public.brand_assets enable row level security;
alter table public.customer_segments enable row level security;
alter table public.competitors enable row level security;
alter table public.research_runs enable row level security;
alter table public.research_sources enable row level security;
alter table public.research_findings enable row level security;
alter table public.strategies enable row level security;
alter table public.campaign_plans enable row level security;
alter table public.creative_briefs enable row level security;
alter table public.creative_concepts enable row level security;
alter table public.creative_assets enable row level security;
alter table public.integrations enable row level security;
alter table public.metric_facts enable row level security;
alter table public.commerce_orders enable row level security;
alter table public.experiments enable row level security;
alter table public.recommendations enable row level security;
alter table public.approval_requests enable row level security;
alter table public.agent_runs enable row level security;
alter table public.generation_jobs enable row level security;
alter table public.usage_ledger enable row level security;
alter table public.audit_logs enable row level security;

-- RLS policies: users can read their own profile
create policy "users_own_profile" on public.users
  for all using (auth.uid() = id);

-- Organizations: members can read orgs they belong to
create policy "orgs_member_read" on public.organizations
  for select using (
    exists (
      select 1 from public.memberships m
      where m.organization_id = organizations.id
      and m.user_id = (select id from public.users where id = auth.uid())
    )
  );

-- Memberships: read memberships for orgs you belong to
create policy "memberships_member_read" on public.memberships
  for select using (
    exists (
      select 1 from public.memberships m
      where m.organization_id = memberships.organization_id
      and m.user_id = (select id from public.users where id = auth.uid())
    )
  );

-- Businesses: read businesses in orgs you belong to
create policy "businesses_member_read" on public.businesses
  for select using (
    organization_id in (
      select organization_id from public.memberships
      where user_id = (select id from public.users where id = auth.uid())
    )
  );

create policy "businesses_member_write" on public.businesses
  for all using (
    organization_id in (
      select organization_id from public.memberships
      where user_id = (select id from public.users where id = auth.uid())
      and role in ('owner', 'admin')
    )
  );

-- Generic tenant-scoped policies for remaining tables
do $$
declare tbl text;
begin
  for tbl in select tablename from pg_tables where schemaname = 'public'
    and tablename not in ('users','organizations','memberships','businesses')
  loop
    execute format($f$
      create policy %I_tenant_read on public.%I
        for select using (
          business_id in (
            select id from public.businesses
            where organization_id in (
              select organization_id from public.memberships
              where user_id = (select id from public.users where id = auth.uid())
            )
          )
        );
    $f$, tbl, tbl);
  end loop;
end $$;

do $$
declare tbl text;
begin
  for tbl in select tablename from pg_tables where schemaname = 'public'
    and tablename not in ('users','organizations','memberships','businesses')
  loop
    execute format($f$
      create policy %I_tenant_write on public.%I
        for all using (
          business_id in (
            select id from public.businesses
            where organization_id in (
              select organization_id from public.memberships
              where user_id = (select id from public.users where id = auth.uid())
              and role in ('owner', 'admin')
            )
          )
        );
    $f$, tbl, tbl);
  end loop;
end $$;
