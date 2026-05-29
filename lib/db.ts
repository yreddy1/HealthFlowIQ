/**
 * Typed query helpers for HealthFlowIQ database tables.
 * All functions return data shaped to match the existing TypeScript types
 * so existing UI components work without changes.
 */

import { supabase } from './supabase';
import type {
  OrgFundingProfile,
  TrendDataPoint,
  Insight,
} from '@/types/hie';
import type { ComparisonRow } from './data';

// ─── Funding Profile ────────────────────────────────────────────────────────

export async function getFundingProfile(
  orgType: 'rgv_hie' | 'national_avg',
  year = 2023,
): Promise<OrgFundingProfile | null> {
  const { data, error } = await supabase
    .from('hie_funding_sources')
    .select('*')
    .eq('org_type', orgType)
    .eq('fiscal_year', year)
    .order('sort_order', { ascending: true });

  if (error || !data?.length) return null;

  const first = data[0];
  return {
    orgName: first.org_name,
    orgType: orgType === 'rgv_hie' ? 'RGV HIE' : 'National Average',
    fiscalYear: first.fiscal_year,
    totalBudgetK: Number(first.total_budget_k),
    sources: data.map((row) => ({
      source: row.source_name as any,
      amountK: Number(row.amount_k),
      percentage: Number(row.percentage),
      yoyChange: Number(row.yoy_change),
      dataConfidence: row.confidence as any,
      notes: row.notes ?? undefined,
    })),
  };
}

// ─── Trends ─────────────────────────────────────────────────────────────────

export async function getTrends(): Promise<TrendDataPoint[]> {
  const { data, error } = await supabase
    .from('hie_trends')
    .select('*')
    .order('year', { ascending: true });

  if (error || !data?.length) return [];

  return data.map((row) => ({
    year: row.year,
    rgvTotal: Number(row.rgv_total),
    nationalAvgTotal: Number(row.national_avg_total),
    rgvFederal: Number(row.rgv_federal),
    rgvState: Number(row.rgv_state),
    rgvPrivate: Number(row.rgv_private),
    rgvMember: Number(row.rgv_member),
    isProjected: row.is_projected,
  }));
}

// ─── Insights ───────────────────────────────────────────────────────────────

export async function getInsights(activeOnly = true): Promise<Insight[]> {
  let q = supabase
    .from('hie_insights')
    .select('*')
    .order('sort_order', { ascending: true });

  if (activeOnly) q = q.eq('is_active', true);

  const { data, error } = await q;
  if (error || !data?.length) return [];

  return data.map((row) => ({
    id: row.id,
    category: row.category as Insight['category'],
    title: row.title,
    body: row.body,
    source: row.source_name ?? undefined,
    sourceUrl: row.source_url ?? undefined,
  }));
}

// ─── Comparison Table ────────────────────────────────────────────────────────

export async function getComparison(year = 2023): Promise<ComparisonRow[]> {
  const { data, error } = await supabase
    .from('hie_comparison')
    .select('*')
    .eq('fiscal_year', year)
    .order('sort_order', { ascending: true });

  if (error || !data?.length) return [];

  return data.map((row) => ({
    source: row.source_name,
    rgvAmountK: Number(row.rgv_amount_k),
    rgvPct: Number(row.rgv_pct),
    natAvgPct: Number(row.nat_avg_pct),
    gap: Number(row.gap),
    rgvYoY: Number(row.rgv_yoy),
    natYoY: Number(row.nat_yoy),
  }));
}

// ─── Benchmark Metrics ───────────────────────────────────────────────────────

export async function getMetricsByCategory(category: string) {
  const { data, error } = await supabase
    .from('hie_metrics')
    .select('*')
    .eq('category', category)
    .order('fiscal_year', { ascending: true });

  if (error) return [];
  return data ?? [];
}

export async function getAllMetrics() {
  const { data, error } = await supabase
    .from('hie_metrics')
    .select('*')
    .order('category', { ascending: true });

  if (error) return [];
  return data ?? [];
}
