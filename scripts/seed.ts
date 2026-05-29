/**
 * HealthFlowIQ — Supabase Seed Script
 *
 * Populates all HIE analytics data:
 *  - FY 2023 RGV HIE + National Average funding profiles (baseline)
 *  - 2018–2030 trend data (historical + projections, updated May 2026)
 *  - Strategic insights (FY 2023 + 2024/2025 new findings)
 *  - Source comparison table
 *  - 2024/2025 benchmark metrics (ONC, TEFCA, HIO Survey, THSA, TX HHSC, market)
 *
 * Run:  npx tsx scripts/seed.ts
 * Req:  SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY in .env.local
 */

import { createClient } from '@supabase/supabase-js';
import * as dotenv from 'dotenv';
import { resolve } from 'path';

dotenv.config({ path: resolve(process.cwd(), '.env.local') });

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const serviceKey  = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!supabaseUrl || !serviceKey) {
  console.error('❌  Missing NEXT_PUBLIC_SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY in .env.local');
  process.exit(1);
}

const supabase = createClient(supabaseUrl, serviceKey, {
  auth: { persistSession: false },
});

// ─── Helpers ──────────────────────────────────────────────────────────────

async function upsert(table: string, rows: object[], conflict: string) {
  const { error } = await supabase
    .from(table)
    .upsert(rows as any, { onConflict: conflict, ignoreDuplicates: false });
  if (error) {
    console.error(`❌  ${table}:`, error.message);
    throw error;
  }
  console.log(`✅  ${table}: ${rows.length} rows`);
}

// ═══════════════════════════════════════════════════════════════
// 1. FUNDING SOURCES
// ═══════════════════════════════════════════════════════════════

const fundingSources = [
  // ── RGV HIE FY 2023 ──────────────────────────────────────────
  {
    org_type: 'rgv_hie', org_name: 'RGV HIE (Connected Care Exchange)',
    fiscal_year: 2023, total_budget_k: 3200,
    source_name: 'State Funds (TX HHSC)', amount_k: 1152, percentage: 36.0,
    yoy_change: 4.2, confidence: 'estimated', sort_order: 1,
    notes: 'Texas HHSC HIE program funds; RGV HIE established via 2011 HHSC agreement. HHSC primary funder for regional HIEs in underserved TX areas.',
  },
  {
    org_type: 'rgv_hie', org_name: 'RGV HIE (Connected Care Exchange)',
    fiscal_year: 2023, total_budget_k: 3200,
    source_name: 'Federal Grants (ONC/HRSA)', amount_k: 768, percentage: 24.0,
    yoy_change: 12.5, confidence: 'estimated', sort_order: 2,
    notes: 'ONC HIE Challenge Grants + HRSA rural health / HPSA area funding. HHS TAGGS database shows HHS awards to CCEHIE EIN 36-4697880.',
  },
  {
    org_type: 'rgv_hie', org_name: 'RGV HIE (Connected Care Exchange)',
    fiscal_year: 2023, total_budget_k: 3200,
    source_name: 'Medicaid Admin (90/10)', amount_k: 640, percentage: 20.0,
    yoy_change: 8.3, confidence: 'estimated', sort_order: 3,
    notes: 'Medicaid 90/10 federal match for HIE administrative functions, authorized under ARRA/HITECH. TX Medicaid MMIS modernization funds flow through HHSC.',
  },
  {
    org_type: 'rgv_hie', org_name: 'RGV HIE (Connected Care Exchange)',
    fiscal_year: 2023, total_budget_k: 3200,
    source_name: 'Member / Provider Dues', amount_k: 448, percentage: 14.0,
    yoy_change: 18.7, confidence: 'estimated', sort_order: 4,
    notes: 'Annual participation fees from hospitals, clinics, FQHCs, and labs. Dues structure shifting toward tiered model.',
  },
  {
    org_type: 'rgv_hie', org_name: 'RGV HIE (Connected Care Exchange)',
    fiscal_year: 2023, total_budget_k: 3200,
    source_name: 'Transaction Fees', amount_k: 128, percentage: 4.0,
    yoy_change: 22.1, confidence: 'estimated', sort_order: 5,
    notes: 'Per-query / per-transaction fees for real-time ADT alerts, care summary delivery, and prescription history lookups.',
  },
  {
    org_type: 'rgv_hie', org_name: 'RGV HIE (Connected Care Exchange)',
    fiscal_year: 2023, total_budget_k: 3200,
    source_name: 'Private / Philanthropic', amount_k: 64, percentage: 2.0,
    yoy_change: -5.0, confidence: 'estimated', sort_order: 6,
    notes: 'Local foundation and hospital system contributions. Declining as federal/state streams stabilize.',
  },
  // ── National Average FY 2023 ──────────────────────────────────
  {
    org_type: 'national_avg', org_name: 'National HIE Average (Community/Regional)',
    fiscal_year: 2023, total_budget_k: 4500,
    source_name: 'Federal Grants (ONC/HRSA)', amount_k: 1305, percentage: 29.0,
    yoy_change: 15.2, confidence: 'estimated', sort_order: 1,
    notes: 'ONC HITECH/21st Century Cures Act grants, HRSA rural health grants. Source: eHealth Initiative/Civitas surveys.',
  },
  {
    org_type: 'national_avg', org_name: 'National HIE Average (Community/Regional)',
    fiscal_year: 2023, total_budget_k: 4500,
    source_name: 'State Funds (TX HHSC)', amount_k: 1170, percentage: 26.0,
    yoy_change: 2.1, confidence: 'estimated', sort_order: 2,
    notes: 'State appropriations and Medicaid agency funding. Varies widely by state HIE model (statewide vs regional).',
  },
  {
    org_type: 'national_avg', org_name: 'National HIE Average (Community/Regional)',
    fiscal_year: 2023, total_budget_k: 4500,
    source_name: 'Member / Provider Dues', amount_k: 990, percentage: 22.0,
    yoy_change: 11.4, confidence: 'estimated', sort_order: 3,
    notes: 'National trend toward larger share as grant funding winds down.',
  },
  {
    org_type: 'national_avg', org_name: 'National HIE Average (Community/Regional)',
    fiscal_year: 2023, total_budget_k: 4500,
    source_name: 'Medicaid Admin (90/10)', amount_k: 630, percentage: 14.0,
    yoy_change: 6.8, confidence: 'estimated', sort_order: 4,
    notes: 'Medicaid 90/10 match; varies by state Medicaid modernization investment level.',
  },
  {
    org_type: 'national_avg', org_name: 'National HIE Average (Community/Regional)',
    fiscal_year: 2023, total_budget_k: 4500,
    source_name: 'Transaction Fees', amount_k: 270, percentage: 6.0,
    yoy_change: 19.3, confidence: 'estimated', sort_order: 5,
    notes: 'Growing share as value-based care models drive ADT notification volume.',
  },
  {
    org_type: 'national_avg', org_name: 'National HIE Average (Community/Regional)',
    fiscal_year: 2023, total_budget_k: 4500,
    source_name: 'Analytics Services', amount_k: 135, percentage: 3.0,
    yoy_change: 31.5, confidence: 'estimated', sort_order: 6,
    notes: 'Population health analytics sold to payers and ACOs. Fastest-growing category nationally.',
  },
];

// ═══════════════════════════════════════════════════════════════
// 2. TREND DATA  (updated May 2026 — ONC projections revised downward
//    for 2026-2030 to reflect FY2027 $50M budget request)
// ═══════════════════════════════════════════════════════════════

const trends = [
  // Historical ──────────────────────────────────────────────────
  { year: 2018, rgv_total: 1800, national_avg_total: 3100, rgv_federal: 630, rgv_state: 720, rgv_private: 180, rgv_member: 270, is_projected: false },
  { year: 2019, rgv_total: 2050, national_avg_total: 3350, rgv_federal: 690, rgv_state: 820, rgv_private: 165, rgv_member: 375, is_projected: false },
  { year: 2020, rgv_total: 2400, national_avg_total: 3700, rgv_federal: 840, rgv_state: 900, rgv_private: 150, rgv_member: 510, is_projected: false, notes: 'COVID CARES Act supplemental funding' },
  { year: 2021, rgv_total: 2700, national_avg_total: 4050, rgv_federal: 900, rgv_state: 970, rgv_private: 140, rgv_member: 690, is_projected: false },
  { year: 2022, rgv_total: 2950, national_avg_total: 4250, rgv_federal: 820, rgv_state: 1060, rgv_private: 120, rgv_member: 950, is_projected: false },
  { year: 2023, rgv_total: 3200, national_avg_total: 4500, rgv_federal: 768, rgv_state: 1152, rgv_private: 64,  rgv_member: 448, is_projected: false },
  // Projected (revised May 2026) ────────────────────────────────
  // Federal revised down reflecting ONC FY2027 $50M request (-52% from FY2024 ask)
  // State reflects CMS PULSE funding confirmed through FY2025 + TX managed care growth
  { year: 2024, rgv_total: 3480, national_avg_total: 4820, rgv_federal: 790,  rgv_state: 1230, rgv_private: 60, rgv_member: 560,  is_projected: true, notes: 'ONC operating under CR at FY2023 enacted levels; TEFCA live' },
  { year: 2025, rgv_total: 3760, national_avg_total: 5180, rgv_federal: 800,  rgv_state: 1310, rgv_private: 55, rgv_member: 700,  is_projected: true, notes: 'ONC FY2025 under full-year CR; DOGE/HHS contract review pressure' },
  { year: 2026, rgv_total: 4050, national_avg_total: 5600, rgv_federal: 780,  rgv_state: 1400, rgv_private: 50, rgv_member: 880,  is_projected: true, notes: 'ONC FY2027 budget request $50M — federal grants risk declining' },
  { year: 2027, rgv_total: 4450, national_avg_total: 6200, rgv_federal: 760,  rgv_state: 1510, rgv_private: 45, rgv_member: 1120, is_projected: true, notes: 'ONC budget contraction likely affects RGV federal grant ceiling' },
  { year: 2028, rgv_total: 5000, national_avg_total: 7000, rgv_federal: 800,  rgv_state: 1630, rgv_private: 40, rgv_member: 1450, is_projected: true },
  { year: 2029, rgv_total: 5700, national_avg_total: 7900, rgv_federal: 870,  rgv_state: 1760, rgv_private: 38, rgv_member: 1850, is_projected: true },
  { year: 2030, rgv_total: 6500, national_avg_total: 8900, rgv_federal: 950,  rgv_state: 1900, rgv_private: 35, rgv_member: 2350, is_projected: true },
];

// ═══════════════════════════════════════════════════════════════
// 3. INSIGHTS  (original 6 + 4 new 2025 findings)
// ═══════════════════════════════════════════════════════════════

const insights = [
  // Original FY2023 insights
  {
    id: 'ins-1', category: 'funding', sort_order: 1, fiscal_year: 2023,
    title: 'Heavy reliance on TX HHSC state funding (~36%)',
    body: 'RGV HIE depends on Texas HHSC for its largest single funding stream — more than the national average of 26%. This creates budget-cycle risk tied to Texas legislative appropriations every two years. The 2023 TX legislative session maintained HIE funding, but future sessions may prioritize Medicaid managed care over HIE infrastructure.',
    source_name: 'Texas HHSC HIE Program; Civitas for Health 2023',
    source_url: 'https://civitasforhealth.org',
  },
  {
    id: 'ins-2', category: 'opportunity', sort_order: 2, fiscal_year: 2023,
    title: 'Member dues growing faster than national average (+18.7% vs +11.4%)',
    body: "RGV HIE's member/provider dues grew nearly 7 percentage points faster than the national average in FY2023, reflecting organic adoption growth. As the RGV healthcare market consolidates (DHR Health, Valley Baptist, Doctors Hospital), expanding tiered membership pricing could close the gap with national peers on self-sustaining revenue.",
    source_name: 'eHealth Initiative HIE Sustainability Survey; estimated',
  },
  {
    id: 'ins-3', category: 'trend', sort_order: 3, fiscal_year: 2023,
    title: 'ONC TEFCA rollout created new federal funding pathway (2024–2027)',
    body: "The Trusted Exchange Framework and Common Agreement (TEFCA) designates Qualified Health Information Networks (QHINs). HIEs that connect to QHIN infrastructure can access new ONC grant streams. ONC's FY2024 budget request increased 56% to $103.6M — a significant opportunity for RGV HIE to apply for interoperability grants.",
    source_name: 'ONC FY2024 Budget Request; HealthIT.gov',
    source_url: 'https://www.healthit.gov/topic/onc-funding-opportunities/funding-announcements',
  },
  {
    id: 'ins-4', category: 'risk', sort_order: 4, fiscal_year: 2023,
    title: 'Analytics services revenue near-zero vs 3% national avg',
    body: 'Nationally, HIEs are generating ~3% of revenue from population health analytics and quality reporting sold to payers and ACOs — the fastest-growing segment at +31.5% YoY. RGV HIE analytics revenue is estimated near zero. Given high Medicaid managed care penetration in the RGV (Molina, Driscoll, STAR), an analytics-as-a-service offering targeting MCOs could add $150–300K annually.',
    source_name: 'Brookings Institution HIE Business Model Analysis',
    source_url: 'https://www.brookings.edu',
  },
  {
    id: 'ins-5', category: 'trend', sort_order: 5, fiscal_year: 2023,
    title: 'CMS value-based care initiatives expected to drive 2025–2030 growth',
    body: 'CMS ACO REACH, MSSP, and state SIM models are increasingly requiring ADT notification and care gap data delivered through HIEs. The RGV is home to multiple FQHCs and a growing ACO landscape. Projections show RGV HIE total funding could reach $6.5M by 2030 if value-based care contract revenue materializes.',
    source_name: 'CMS Innovation Center; projected',
  },
  {
    id: 'ins-6', category: 'funding', sort_order: 6, fiscal_year: 2023,
    title: 'Medicaid 90/10 match underutilized compared to peers',
    body: 'The Medicaid 90/10 federal match for HIE administrative functions provides $9 federal for every $1 state dollar. At ~20% of budget, RGV HIE is in line with peers, but HHSC TX Medicaid modernization may open additional claimable activities through 2025.',
    source_name: 'Medicaid.gov: Federal Financial Participation for HIT/HIE',
    source_url: 'https://www.medicaid.gov/medicaid/data-systems/health-information-exchange/federal-financial-participation-for-hit-and-hie',
  },
  // New 2025 insights (from May 2026 research)
  {
    id: 'ins-7', category: 'risk', sort_order: 7, fiscal_year: 2025,
    title: 'ONC budget reversal: $103.6M request (FY2024) → $50M proposed (FY2027)',
    body: 'The FY2027 President\'s Budget proposes $50M for ONC — a net -$19.2M from FY2026, with FTE cut from 160 to 140. This ~52% drop from the FY2024 request level signals a structural contraction in federal HIE grant funding. ONC stated it would "substantially reduce contract and grant budgets." RGV HIE federal grant ceiling is likely to compress 2026–2028.',
    source_name: 'FY2027 ONC President\'s Budget; healthit.gov (Apr 2026)',
    source_url: 'https://healthit.gov/wp-content/uploads/2026/04/FY-2027-Presidents-Budget-for-ONC.pdf',
  },
  {
    id: 'ins-8', category: 'opportunity', sort_order: 8, fiscal_year: 2025,
    title: 'TEFCA is live: 11 QHINs, 10,600+ orgs — connect now to unlock FHIR exchange',
    body: 'As of late 2025, TEFCA has 11 designated QHINs and 10,600+ connected organizations with 60,000+ unique connections. The TEFCA Final Rule became effective January 15, 2025, and QHIN-to-QHIN FHIR exchange is being piloted. Only 22% of HIOs nationally are live on TEFCA. RGV HIE / Connected Care Exchange has an early-mover opportunity to connect before the market consolidates.',
    source_name: 'ASTP TEFCA RCE; ONC TEFCA Blog (2025)',
    source_url: 'https://www.healthit.gov/buzz-blog/health-information-exchange-2/tefca-priorities-and-plans-for-the-remainder-of-2025',
  },
  {
    id: 'ins-9', category: 'risk', sort_order: 9, fiscal_year: 2025,
    title: '65% of HIOs nationally depend on outside funding to survive (2025 survey)',
    body: 'The 2025 National HIO Survey (n=77, 86% response rate) found only 35% of HIOs achieve financial viability from participant fees alone. 65% rely on Medicaid dollars, state grants, or ONC grants. With ONC funding declining and DOGE directing HHS to cut 35% of contract spending, the sector faces a sustainability inflection. RGV HIE\'s 80% public funding dependency puts it in the higher-risk cohort.',
    source_name: '2025 National HIO Survey; Civitas/ASTP/UCSF (Oct 2025)',
    source_url: 'https://healthit.gov/wp-content/uploads/2025/10/2025-National-HIO-Survey.pdf',
  },
  {
    id: 'ins-10', category: 'trend', sort_order: 10, fiscal_year: 2025,
    title: 'Texas THSA EDEN network grew to 169 hospitals in 2024 — statewide HIE maturing',
    body: 'The Texas Health Services Authority (THSA) 2024 Annual Report shows the EDEN network now includes 169 medical hospitals, 55 post-acute facilities, 7 behavioral health hospitals live — with 36 hospitals and 35 additional facilities in implementation. CMS funding for PULSE (Patient Unified Lookup System for Emergencies) confirmed through FY2025. THSA named Dr. Phil Beckett as new CEO (Jan 2025). Statewide HIE infrastructure is strengthening, which benefits RGV HIE as a contracted local HIE.',
    source_name: 'THSA 2024 Annual Report (Feb 2025)',
    source_url: 'https://thsa.org/wp-content/uploads/2025/02/THSA-2024-Annual-Report.pdf',
  },
];

// ═══════════════════════════════════════════════════════════════
// 4. COMPARISON TABLE
// ═══════════════════════════════════════════════════════════════

const comparison = [
  { source_name: 'State Funds (TX HHSC)',       rgv_amount_k: 1152, rgv_pct: 36.0, nat_avg_pct: 26.0, gap: 10.0,  rgv_yoy: 4.2,  nat_yoy: 2.1,  fiscal_year: 2023, sort_order: 1 },
  { source_name: 'Federal Grants (ONC/HRSA)',    rgv_amount_k: 768,  rgv_pct: 24.0, nat_avg_pct: 29.0, gap: -5.0,  rgv_yoy: 12.5, nat_yoy: 15.2, fiscal_year: 2023, sort_order: 2 },
  { source_name: 'Medicaid Admin (90/10)',        rgv_amount_k: 640,  rgv_pct: 20.0, nat_avg_pct: 14.0, gap: 6.0,   rgv_yoy: 8.3,  nat_yoy: 6.8,  fiscal_year: 2023, sort_order: 3 },
  { source_name: 'Member / Provider Dues',        rgv_amount_k: 448,  rgv_pct: 14.0, nat_avg_pct: 22.0, gap: -8.0,  rgv_yoy: 18.7, nat_yoy: 11.4, fiscal_year: 2023, sort_order: 4 },
  { source_name: 'Transaction Fees',              rgv_amount_k: 128,  rgv_pct: 4.0,  nat_avg_pct: 6.0,  gap: -2.0,  rgv_yoy: 22.1, nat_yoy: 19.3, fiscal_year: 2023, sort_order: 5 },
  { source_name: 'Private / Philanthropic',       rgv_amount_k: 64,   rgv_pct: 2.0,  nat_avg_pct: 0.0,  gap: 2.0,   rgv_yoy: -5.0, nat_yoy: 0.0,  fiscal_year: 2023, sort_order: 6 },
  { source_name: 'Analytics Services',            rgv_amount_k: 0,    rgv_pct: 0.0,  nat_avg_pct: 3.0,  gap: -3.0,  rgv_yoy: 0.0,  nat_yoy: 31.5, fiscal_year: 2023, sort_order: 7 },
];

// ═══════════════════════════════════════════════════════════════
// 5. BENCHMARK METRICS  (2024/2025 research — new data)
// ═══════════════════════════════════════════════════════════════

const metrics = [
  // ── ONC Budget ───────────────────────────────────────────────
  {
    category: 'onc_budget', metric_key: 'fy2024_request_m', fiscal_year: 2024, org: 'onc',
    label: 'ONC FY2024 Budget Request', value_num: 103.6, unit: 'usd_m',
    confidence: 'verified',
    source_name: 'ONC FY2024 Congressional Budget Justification',
    source_url: 'https://www.healthit.gov/sites/default/files/page/2023-03/FY%202024%20ONC%20508%20(002).pdf',
    notes: '$37.4M above FY2023 enacted level (+56% YoY request)',
  },
  {
    category: 'onc_budget', metric_key: 'fy2024_yoy_increase_m', fiscal_year: 2024, org: 'onc',
    label: 'ONC FY2024 Request Increase vs FY2023', value_num: 37.4, unit: 'usd_m',
    confidence: 'verified',
    source_name: 'ONC FY2024 Budget Justification', source_url: 'https://www.healthit.gov',
  },
  {
    category: 'onc_budget', metric_key: 'fy2027_request_m', fiscal_year: 2027, org: 'onc',
    label: 'ONC FY2027 Budget Request', value_num: 50.0, unit: 'usd_m',
    confidence: 'verified', is_projected: true,
    source_name: "FY2027 President's Budget for ONC (Apr 2026)",
    source_url: 'https://healthit.gov/wp-content/uploads/2026/04/FY-2027-Presidents-Budget-for-ONC.pdf',
    notes: 'Net -$19.2M from FY2026 level; FTE reduced from 160 to 140. ONC to substantially reduce contract and grant budgets.',
  },
  {
    category: 'onc_budget', metric_key: 'fy2027_fte', fiscal_year: 2027, org: 'onc',
    label: 'ONC FY2027 FTE Count (proposed)', value_num: 140, unit: 'count',
    confidence: 'verified', is_projected: true,
    source_name: "FY2027 President's Budget for ONC (Apr 2026)",
    source_url: 'https://healthit.gov/wp-content/uploads/2026/04/FY-2027-Presidents-Budget-for-ONC.pdf',
  },
  {
    category: 'onc_budget', metric_key: 'fy2026_fte', fiscal_year: 2026, org: 'onc',
    label: 'ONC FY2026 FTE Count', value_num: 160, unit: 'count',
    confidence: 'verified',
    source_name: "FY2027 President's Budget for ONC (Apr 2026)",
    source_url: 'https://healthit.gov/wp-content/uploads/2026/04/FY-2027-Presidents-Budget-for-ONC.pdf',
  },
  {
    category: 'onc_budget', metric_key: 'fy2025_status', fiscal_year: 2025, org: 'onc',
    label: 'ONC FY2025 Appropriations Status',
    value_text: 'Full-year continuing resolution (P.L. 119-4, signed Mar 15 2025) — ONC enacted at FY2024 levels; specific line-item not publicly itemized.',
    unit: 'text', confidence: 'verified',
    source_name: 'CRS / Congress.gov FY2025 Appropriations Summary',
    source_url: 'https://www.congress.gov/crs-product/R48598',
  },
  {
    category: 'onc_budget', metric_key: 'challenge_grants_total_m', fiscal_year: 2024, org: 'onc',
    label: 'ONC HIE Challenge Grants — Total Pool', value_num: 16, unit: 'usd_m',
    confidence: 'verified',
    source_name: 'ONC HIE Challenge Grant Program; healthit.gov',
    source_url: 'https://www.healthit.gov/topic/onc-funding-opportunities/health-information-exchange-challenge-grant-program',
    notes: '10 awards, $1–2M each, to State HIE Cooperative Agreement grantees.',
  },
  {
    category: 'onc_budget', metric_key: 'community_interop_cap_awards', fiscal_year: 2024, org: 'onc',
    label: 'Community Interoperability HIE Co-op Agreements Awarded', value_num: 12, unit: 'count',
    confidence: 'verified',
    source_name: 'ONC Community Interoperability HIE Program; healthit.gov',
    source_url: 'https://www.healthit.gov/topic/onc-funding-opportunities/community-interoperability-and-health-information-exchange',
    notes: 'Awarded to 12 states/entities across all 10 HHS regions.',
  },

  // ── TEFCA / QHIN ─────────────────────────────────────────────
  {
    category: 'tefca', metric_key: 'total_qhins', fiscal_year: 2025, org: 'tefca',
    label: 'Total Designated QHINs', value_num: 11, unit: 'count',
    confidence: 'verified',
    source_name: 'ASTP TEFCA RCE (Sequoia Project); Oracle Health QHIN Nov 2025',
    source_url: 'https://rce.sequoiaproject.org',
    notes: '4 new QHIN designations in 2025 alone. Most recent: Oracle Health (Nov 2025).',
  },
  {
    category: 'tefca', metric_key: 'new_qhins_2025', fiscal_year: 2025, org: 'tefca',
    label: 'New QHIN Designations in 2025', value_num: 4, unit: 'count',
    confidence: 'verified',
    source_name: 'ASTP TEFCA RCE', source_url: 'https://rce.sequoiaproject.org',
  },
  {
    category: 'tefca', metric_key: 'orgs_live_on_tefca', fiscal_year: 2025, org: 'tefca',
    label: 'Organizations Live on TEFCA', value_num: 10600, unit: 'count',
    confidence: 'verified',
    source_name: 'ASTP TEFCA RCE (Nov 2025)', source_url: 'https://rce.sequoiaproject.org',
  },
  {
    category: 'tefca', metric_key: 'unique_connections', fiscal_year: 2025, org: 'tefca',
    label: 'Unique Connections on TEFCA Network', value_num: 60000, unit: 'count',
    confidence: 'verified',
    source_name: 'ASTP TEFCA RCE (Nov 2025)', source_url: 'https://rce.sequoiaproject.org',
  },
  {
    category: 'tefca', metric_key: 'common_agreement_v2_date', fiscal_year: 2024, org: 'tefca',
    label: 'Common Agreement v2.0 Release Date', value_text: '2024-04-22', unit: 'text',
    confidence: 'verified',
    source_name: 'ONC TEFCA Common Agreement v2.0', source_url: 'https://www.healthit.gov/topic/interoperability/policy/trusted-exchange-framework-and-common-agreement-tefca',
    notes: 'v2.0 adds mandatory HL7 FHIR-based transaction support.',
  },
  {
    category: 'tefca', metric_key: 'final_rule_effective_date', fiscal_year: 2025, org: 'tefca',
    label: 'TEFCA Final Rule Effective Date', value_text: '2025-01-15', unit: 'text',
    confidence: 'verified',
    source_name: 'Federal Register Dec 16 2024',
    source_url: 'https://www.federalregister.gov/documents/2024/12/16/2024-29163/health-data-technology-and-interoperability-trusted-exchange-framework-and-common-agreement-tefca',
  },
  {
    category: 'tefca', metric_key: 'rce_contract_years', fiscal_year: 2023, org: 'tefca',
    label: 'RCE Contract Duration (Sequoia Project)', value_num: 5, unit: 'count',
    confidence: 'verified',
    source_name: 'ONC TEFCA RCE Award (Aug 2023)', source_url: 'https://www.healthit.gov',
    notes: '5-year contract awarded August 2023; runs through ~2028.',
  },

  // ── 2025 National HIO Survey ──────────────────────────────────
  {
    category: 'hio_survey', metric_key: 'financial_viability_pct', fiscal_year: 2025, org: 'national',
    label: '% HIOs Financially Viable (fees cover ops)', value_num: 35, unit: 'pct',
    confidence: 'verified',
    source_name: '2025 National HIO Survey; Civitas/ASTP/UCSF',
    source_url: 'https://healthit.gov/wp-content/uploads/2025/10/2025-National-HIO-Survey.pdf',
    notes: 'n=77 HIOs, 86% response rate. 65% of HIOs depend on outside funding (Medicaid, grants) to sustain operations.',
  },
  {
    category: 'hio_survey', metric_key: 'tefca_participation_live_pct', fiscal_year: 2025, org: 'national',
    label: '% HIOs Live on TEFCA', value_num: 22, unit: 'pct',
    confidence: 'verified',
    source_name: '2025 National HIO Survey; Civitas/ASTP/UCSF',
    source_url: 'https://healthit.gov/wp-content/uploads/2025/10/2025-National-HIO-Survey.pdf',
  },
  {
    category: 'hio_survey', metric_key: 'tefca_uncertain_pct', fiscal_year: 2025, org: 'national',
    label: '% HIOs Uncertain About TEFCA Participation', value_num: 24, unit: 'pct',
    confidence: 'verified',
    source_name: '2025 National HIO Survey; Civitas/ASTP/UCSF',
    source_url: 'https://healthit.gov/wp-content/uploads/2025/10/2025-National-HIO-Survey.pdf',
  },
  {
    category: 'hio_survey', metric_key: 'ai_usage_pct', fiscal_year: 2025, org: 'national',
    label: '% HIOs Using AI Models', value_num: 23, unit: 'pct',
    confidence: 'verified',
    source_name: '2025 National HIO Survey; Civitas/ASTP/UCSF',
    source_url: 'https://healthit.gov/wp-content/uploads/2025/10/2025-National-HIO-Survey.pdf',
    notes: 'Uses include: high-risk patient identification, chart summaries, quality gap prediction.',
  },
  {
    category: 'hio_survey', metric_key: 'survey_n', fiscal_year: 2025, org: 'national',
    label: 'HIO Survey Respondents (n)', value_num: 77, unit: 'count',
    confidence: 'verified',
    source_name: '2025 National HIO Survey; Civitas/ASTP/UCSF',
    source_url: 'https://healthit.gov/wp-content/uploads/2025/10/2025-National-HIO-Survey.pdf',
  },
  {
    category: 'hio_survey', metric_key: 'survey_response_rate_pct', fiscal_year: 2025, org: 'national',
    label: 'HIO Survey Response Rate', value_num: 86, unit: 'pct',
    confidence: 'verified',
    source_name: '2025 National HIO Survey; Civitas/ASTP/UCSF',
    source_url: 'https://healthit.gov/wp-content/uploads/2025/10/2025-National-HIO-Survey.pdf',
  },
  {
    category: 'hio_survey', metric_key: 'outside_funding_dependent_pct', fiscal_year: 2025, org: 'national',
    label: '% HIOs Dependent on Outside Funding', value_num: 65, unit: 'pct',
    confidence: 'estimated',
    source_name: '2025 National HIO Survey (derived: 100 - 35% financially viable)',
    source_url: 'https://healthit.gov/wp-content/uploads/2025/10/2025-National-HIO-Survey.pdf',
  },

  // ── Texas THSA 2024 ───────────────────────────────────────────
  {
    category: 'texas_hie', metric_key: 'thsa_eden_hospitals_live', fiscal_year: 2024, org: 'thsa',
    label: 'THSA EDEN — Live Medical Hospitals', value_num: 169, unit: 'count',
    confidence: 'verified',
    source_name: 'THSA 2024 Annual Report (Feb 2025)',
    source_url: 'https://thsa.org/wp-content/uploads/2025/02/THSA-2024-Annual-Report.pdf',
  },
  {
    category: 'texas_hie', metric_key: 'thsa_eden_post_acute_live', fiscal_year: 2024, org: 'thsa',
    label: 'THSA EDEN — Live Post-Acute Facilities', value_num: 55, unit: 'count',
    confidence: 'verified',
    source_name: 'THSA 2024 Annual Report (Feb 2025)',
    source_url: 'https://thsa.org/wp-content/uploads/2025/02/THSA-2024-Annual-Report.pdf',
  },
  {
    category: 'texas_hie', metric_key: 'thsa_eden_behavioral_health_live', fiscal_year: 2024, org: 'thsa',
    label: 'THSA EDEN — Live Behavioral Health Hospitals', value_num: 7, unit: 'count',
    confidence: 'verified',
    source_name: 'THSA 2024 Annual Report (Feb 2025)',
    source_url: 'https://thsa.org/wp-content/uploads/2025/02/THSA-2024-Annual-Report.pdf',
  },
  {
    category: 'texas_hie', metric_key: 'thsa_eden_urgent_care_live', fiscal_year: 2024, org: 'thsa',
    label: 'THSA EDEN — Live Urgent Care Facilities', value_num: 7, unit: 'count',
    confidence: 'verified',
    source_name: 'THSA 2024 Annual Report (Feb 2025)',
    source_url: 'https://thsa.org/wp-content/uploads/2025/02/THSA-2024-Annual-Report.pdf',
  },
  {
    category: 'texas_hie', metric_key: 'thsa_eden_outpatient_live', fiscal_year: 2024, org: 'thsa',
    label: 'THSA EDEN — Live Outpatient Facilities', value_num: 8, unit: 'count',
    confidence: 'verified',
    source_name: 'THSA 2024 Annual Report (Feb 2025)',
    source_url: 'https://thsa.org/wp-content/uploads/2025/02/THSA-2024-Annual-Report.pdf',
  },
  {
    category: 'texas_hie', metric_key: 'thsa_eden_hospitals_pending', fiscal_year: 2024, org: 'thsa',
    label: 'THSA EDEN — Hospitals in Implementation', value_num: 36, unit: 'count',
    confidence: 'verified',
    source_name: 'THSA 2024 Annual Report (Feb 2025)',
    source_url: 'https://thsa.org/wp-content/uploads/2025/02/THSA-2024-Annual-Report.pdf',
  },
  {
    category: 'texas_hie', metric_key: 'thsa_eden_post_acute_pending', fiscal_year: 2024, org: 'thsa',
    label: 'THSA EDEN — Post-Acute in Implementation', value_num: 17, unit: 'count',
    confidence: 'verified',
    source_name: 'THSA 2024 Annual Report (Feb 2025)',
    source_url: 'https://thsa.org/wp-content/uploads/2025/02/THSA-2024-Annual-Report.pdf',
  },
  {
    category: 'texas_hie', metric_key: 'thsa_eden_behavioral_health_pending', fiscal_year: 2024, org: 'thsa',
    label: 'THSA EDEN — Behavioral Health in Implementation', value_num: 18, unit: 'count',
    confidence: 'verified',
    source_name: 'THSA 2024 Annual Report (Feb 2025)',
    source_url: 'https://thsa.org/wp-content/uploads/2025/02/THSA-2024-Annual-Report.pdf',
  },
  {
    category: 'texas_hie', metric_key: 'hhsc_biennium_budget_b', fiscal_year: 2025, org: 'texas_hhsc',
    label: 'TX HHSC Total Budget (2024-25 Biennium)', value_num: 93.4, unit: 'usd_b',
    confidence: 'verified',
    source_name: 'Texas HHSC; hhs.texas.gov',
    source_url: 'https://www.hhs.texas.gov/about/financial-information',
    notes: '~29% of state total budget. HIE is a line item within but not broken out in public summaries.',
  },
  {
    category: 'texas_hie', metric_key: 'pulse_funding_fy2025_status', fiscal_year: 2025, org: 'texas_hhsc',
    label: 'CMS PULSE Funding Status (FY2025)',
    value_text: 'Confirmed — CMS funding for PULSE Strategies 2 and 3 continues through FY2024 and FY2025',
    unit: 'text', confidence: 'verified',
    source_name: 'TX HHSC e-Health Advisory Committee (Feb 2025)',
    source_url: 'https://www.hhs.texas.gov/sites/default/files/documents/feb-2025-ec-agenda-item-4b.pdf',
  },
  {
    category: 'texas_hie', metric_key: 'thsa_new_ceo', fiscal_year: 2025, org: 'thsa',
    label: 'THSA New CEO', value_text: 'Dr. Phil Beckett (assumed role Jan 1, 2025)',
    unit: 'text', confidence: 'verified',
    source_name: 'THSA 2024 Annual Report (Feb 2025)',
    source_url: 'https://thsa.org/wp-content/uploads/2025/02/THSA-2024-Annual-Report.pdf',
  },

  // ── RGV HIE (CCE) ─────────────────────────────────────────────
  {
    category: 'rgv_hie', metric_key: 'counties_served', fiscal_year: 2024, org: 'ccehie',
    label: 'Counties Served by CCE/RGV HIE', value_num: 8, unit: 'count',
    confidence: 'verified',
    source_name: 'Connected Care Exchange (ccehie.org)',
    source_url: 'https://www.ccehie.org/about/',
    notes: 'Brooks, Cameron, Hidalgo, Jim Hogg, Kenedy, Webb, Willacy, Starr, Zapata',
  },
  {
    category: 'rgv_hie', metric_key: 'founded_year', fiscal_year: 2011, org: 'ccehie',
    label: 'CCE Founded', value_num: 2011, unit: 'count',
    confidence: 'verified', source_name: 'CCEHIE About Page', source_url: 'https://www.ccehie.org/about/',
  },
  {
    category: 'rgv_hie', metric_key: 'hhsc_contract_status', fiscal_year: 2024, org: 'ccehie',
    label: 'HHSC Contracted Local HIE Status',
    value_text: 'Active — CCE is a contracted local HIE under TX HHSC HIE Connectivity Project (alongside C3HIE and Greater Houston Healthconnect)',
    unit: 'text', confidence: 'verified',
    source_name: 'Texas HHSC HIE Program; hhs.texas.gov',
    source_url: 'https://www.hhs.texas.gov/about/process-improvement/improving-services-texans/health-information-technology-health-information-exchange',
  },

  // ── US HIE Market ─────────────────────────────────────────────
  {
    category: 'market', metric_key: 'us_market_size_2025_b', fiscal_year: 2025, org: 'us_market',
    label: 'US HIE Market Size (2025)', value_num: 0.74, unit: 'usd_b',
    confidence: 'estimated', is_projected: false,
    source_name: 'Mordor Intelligence / Market Data Forecast (2025)',
    source_url: 'https://www.mordorintelligence.com/industry-reports/united-states-healthcare-information-exchange-market',
  },
  {
    category: 'market', metric_key: 'us_market_size_2030_b', fiscal_year: 2030, org: 'us_market',
    label: 'US HIE Market Size (2030 Projection)', value_num: 1.31, unit: 'usd_b',
    confidence: 'estimated', is_projected: true,
    source_name: 'Mordor Intelligence / Market Data Forecast (2025)',
    source_url: 'https://www.marketdataforecast.com/market-reports/healthcare-information-exchange-market',
  },
  {
    category: 'market', metric_key: 'us_market_cagr_pct', fiscal_year: 2030, org: 'us_market',
    label: 'US HIE Market CAGR (2025–2030)', value_num: 12.12, unit: 'pct',
    confidence: 'estimated', is_projected: true,
    source_name: 'Mordor Intelligence / Market Data Forecast (2025)',
    source_url: 'https://www.mordorintelligence.com/industry-reports/united-states-healthcare-information-exchange-market',
  },

  // ── Medicaid / HITECH ─────────────────────────────────────────
  {
    category: 'medicaid_hit', metric_key: 'hitech_90_10_match_status', fiscal_year: 2025, org: 'cms',
    label: 'HITECH 90/10 Match Status', value_text: 'Active — unchanged. $90 federal per $10 state for Medicaid HIE administrative functions.',
    unit: 'text', confidence: 'verified',
    source_name: 'Medicaid.gov: Federal Financial Participation for HIT/HIE',
    source_url: 'https://www.medicaid.gov/medicaid/data-systems/health-information-exchange/federal-financial-participation-for-hit-and-hie',
    notes: 'No sunset or change identified as of May 2026. GAO-23-105540 (Apr 2023) is the most recent federal audit.',
  },
  {
    category: 'medicaid_hit', metric_key: 'medicaid_total_spending_fy2024_b', fiscal_year: 2024, org: 'cms',
    label: 'Total Medicaid Spending FY2024', value_num: 908.8, unit: 'usd_b',
    confidence: 'estimated',
    source_name: 'CMS MBES/CMS-64 preliminary estimates; HealthManagement.com (2024)',
    source_url: 'https://www.healthmanagement.com/blog/medicaid-spending-in-federal-fy-2024-totals-nearly-909-billion/',
    notes: 'HIE-specific IT line items not broken out in public summaries; available in MBES system.',
  },
];

// ═══════════════════════════════════════════════════════════════
// MAIN
// ═══════════════════════════════════════════════════════════════

async function main() {
  console.log('\n🌱  HealthFlowIQ Supabase Seed\n');

  await upsert('hie_funding_sources', fundingSources, 'org_type,fiscal_year,source_name');
  await upsert('hie_trends',          trends,         'year');
  await upsert('hie_insights',        insights,       'id');
  await upsert('hie_comparison',      comparison,     'source_name,fiscal_year');
  await upsert('hie_metrics',         metrics,        'category,metric_key,fiscal_year,org');

  console.log('\n✅  Seed complete — all tables populated.\n');
}

main().catch((err) => {
  console.error('❌  Seed failed:', err);
  process.exit(1);
});
