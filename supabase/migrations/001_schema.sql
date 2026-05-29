-- ═══════════════════════════════════════════════════════════════
-- HealthFlowIQ — HIE Analytics Database Schema
-- Created: 2026-05-28
-- Run this in your Supabase SQL Editor before seeding.
-- ═══════════════════════════════════════════════════════════════

-- ─── 1. Scalar Benchmarks (ONC budget, TEFCA, HIO Survey, market) ─────────
create table if not exists hie_metrics (
  id            bigserial primary key,
  category      text not null,
  -- categories: 'onc_budget' | 'tefca' | 'hio_survey' | 'texas_hie'
  --             'rgv_hie' | 'market' | 'kpi' | 'medicaid_hit'
  metric_key    text not null,
  value_text    text,
  value_num     numeric,
  value_bool    boolean,
  fiscal_year   integer,
  org           text,
  label         text not null,
  unit          text default 'text',
  -- units: 'usd_m' | 'usd_k' | 'pct' | 'count' | 'text' | 'bool' | 'usd_b'
  source_name   text,
  source_url    text,
  confidence    text default 'estimated',
  -- confidence: 'verified' | 'estimated' | 'projected'
  is_projected  boolean default false,
  notes         text,
  created_at    timestamptz default now(),
  updated_at    timestamptz default now(),
  unique (category, metric_key, fiscal_year, org)
);

create index if not exists idx_hie_metrics_category on hie_metrics(category);
create index if not exists idx_hie_metrics_org on hie_metrics(org);
create index if not exists idx_hie_metrics_year on hie_metrics(fiscal_year);
create index if not exists idx_hie_metrics_cat_year on hie_metrics(category, fiscal_year);

-- ─── 2. Funding Source Breakdown ──────────────────────────────────────────
create table if not exists hie_funding_sources (
  id              bigserial primary key,
  org_type        text not null,  -- 'rgv_hie' | 'national_avg'
  org_name        text not null,
  fiscal_year     integer not null,
  total_budget_k  numeric not null,
  source_name     text not null,
  amount_k        numeric not null,
  percentage      numeric not null,
  yoy_change      numeric default 0,
  confidence      text default 'estimated',
  notes           text,
  sort_order      integer default 0,
  created_at      timestamptz default now(),
  unique (org_type, fiscal_year, source_name)
);

create index if not exists idx_hie_funding_org_year on hie_funding_sources(org_type, fiscal_year);

-- ─── 3. Multi-Year Trend Data ─────────────────────────────────────────────
create table if not exists hie_trends (
  id                  bigserial primary key,
  year                integer not null unique,
  rgv_total           numeric not null,
  national_avg_total  numeric not null,
  rgv_federal         numeric default 0,
  rgv_state           numeric default 0,
  rgv_private         numeric default 0,
  rgv_member          numeric default 0,
  is_projected        boolean default false,
  notes               text,
  created_at          timestamptz default now()
);

create index if not exists idx_hie_trends_year on hie_trends(year);
create index if not exists idx_hie_trends_projected on hie_trends(is_projected);

-- ─── 4. Strategic Insights ────────────────────────────────────────────────
create table if not exists hie_insights (
  id              text primary key,
  category        text not null,
  -- 'funding' | 'trend' | 'risk' | 'opportunity'
  title           text not null,
  body            text not null,
  source_name     text,
  source_url      text,
  sort_order      integer default 0,
  is_active       boolean default true,
  fiscal_year     integer,
  created_at      timestamptz default now()
);

create index if not exists idx_hie_insights_category on hie_insights(category);
create index if not exists idx_hie_insights_active on hie_insights(is_active);

-- ─── 5. Source Comparison Table ───────────────────────────────────────────
create table if not exists hie_comparison (
  id              bigserial primary key,
  source_name     text not null,
  rgv_amount_k    numeric not null,
  rgv_pct         numeric not null,
  nat_avg_pct     numeric not null,
  gap             numeric not null,
  rgv_yoy         numeric default 0,
  nat_yoy         numeric default 0,
  fiscal_year     integer default 2023,
  sort_order      integer default 0,
  created_at      timestamptz default now(),
  unique (source_name, fiscal_year)
);

-- ─── Updated_at trigger ───────────────────────────────────────────────────
create or replace function update_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

drop trigger if exists hie_metrics_updated_at on hie_metrics;
create trigger hie_metrics_updated_at
  before update on hie_metrics
  for each row execute function update_updated_at();

-- ─── Notes ────────────────────────────────────────────────────────────────
-- RLS is intentionally disabled — this is an internal dashboard
-- protected by application-level auth (sessionStorage).
-- Enable RLS + policies if you add Supabase Auth for users.
