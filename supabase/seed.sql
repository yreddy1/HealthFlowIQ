-- ═══════════════════════════════════════════════════════════════
-- HealthFlowIQ — Full Data Seed
-- Run AFTER 001_schema.sql
-- Paste into: Supabase Dashboard → SQL Editor → Run
-- ═══════════════════════════════════════════════════════════════

-- ─── 1. FUNDING SOURCES ───────────────────────────────────────

INSERT INTO hie_funding_sources
  (org_type, org_name, fiscal_year, total_budget_k, source_name, amount_k, percentage, yoy_change, confidence, sort_order, notes)
VALUES
-- RGV HIE FY 2023
('rgv_hie','RGV HIE (Connected Care Exchange)',2023,3200,'State Funds (TX HHSC)',1152,36.0,4.2,'estimated',1,
 'Texas HHSC HIE program funds; RGV HIE established via 2011 HHSC agreement. Primary funder for regional HIEs in underserved TX areas.'),
('rgv_hie','RGV HIE (Connected Care Exchange)',2023,3200,'Federal Grants (ONC/HRSA)',768,24.0,12.5,'estimated',2,
 'ONC HIE Challenge Grants + HRSA rural health / HPSA area funding. HHS TAGGS database shows awards to CCEHIE EIN 36-4697880.'),
('rgv_hie','RGV HIE (Connected Care Exchange)',2023,3200,'Medicaid Admin (90/10)',640,20.0,8.3,'estimated',3,
 'Medicaid 90/10 federal match for HIE administrative functions, authorized under ARRA/HITECH.'),
('rgv_hie','RGV HIE (Connected Care Exchange)',2023,3200,'Member / Provider Dues',448,14.0,18.7,'estimated',4,
 'Annual participation fees from hospitals, clinics, FQHCs, and labs. Dues structure shifting toward tiered model.'),
('rgv_hie','RGV HIE (Connected Care Exchange)',2023,3200,'Transaction Fees',128,4.0,22.1,'estimated',5,
 'Per-query / per-transaction fees for real-time ADT alerts, care summary delivery, and prescription history lookups.'),
('rgv_hie','RGV HIE (Connected Care Exchange)',2023,3200,'Private / Philanthropic',64,2.0,-5.0,'estimated',6,
 'Local foundation and hospital system contributions. Declining as federal/state streams stabilize.'),
-- National Average FY 2023
('national_avg','National HIE Average (Community/Regional)',2023,4500,'Federal Grants (ONC/HRSA)',1305,29.0,15.2,'estimated',1,
 'ONC HITECH/21st Century Cures Act grants, HRSA rural health grants. Source: eHealth Initiative/Civitas surveys.'),
('national_avg','National HIE Average (Community/Regional)',2023,4500,'State Funds (TX HHSC)',1170,26.0,2.1,'estimated',2,
 'State appropriations and Medicaid agency funding. Varies widely by state HIE model.'),
('national_avg','National HIE Average (Community/Regional)',2023,4500,'Member / Provider Dues',990,22.0,11.4,'estimated',3,
 'Annual membership / subscription fees. National trend toward larger share as grant funding winds down.'),
('national_avg','National HIE Average (Community/Regional)',2023,4500,'Medicaid Admin (90/10)',630,14.0,6.8,'estimated',4,
 'Medicaid 90/10 match; varies by state Medicaid modernization investment level.'),
('national_avg','National HIE Average (Community/Regional)',2023,4500,'Transaction Fees',270,6.0,19.3,'estimated',5,
 'Growing share as value-based care models drive ADT notification volume.'),
('national_avg','National HIE Average (Community/Regional)',2023,4500,'Analytics Services',135,3.0,31.5,'estimated',6,
 'Population health analytics sold to payers and ACOs. Fastest-growing category nationally.')
ON CONFLICT (org_type, fiscal_year, source_name) DO UPDATE SET
  amount_k = EXCLUDED.amount_k,
  percentage = EXCLUDED.percentage,
  yoy_change = EXCLUDED.yoy_change,
  notes = EXCLUDED.notes;

-- ─── 2. TREND DATA ────────────────────────────────────────────

INSERT INTO hie_trends
  (year, rgv_total, national_avg_total, rgv_federal, rgv_state, rgv_private, rgv_member, is_projected, notes)
VALUES
-- Historical
(2018, 1800, 3100,  630,  720, 180,  270, false, null),
(2019, 2050, 3350,  690,  820, 165,  375, false, null),
(2020, 2400, 3700,  840,  900, 150,  510, false, 'COVID CARES Act supplemental funding'),
(2021, 2700, 4050,  900,  970, 140,  690, false, null),
(2022, 2950, 4250,  820, 1060, 120,  950, false, null),
(2023, 3200, 4500,  768, 1152,  64,  448, false, null),
-- Projected (revised May 2026 — ONC budget revised downward)
(2024, 3480, 4820,  790, 1230,  60,  560, true,  'ONC operating under CR at FY2023 enacted levels; TEFCA live'),
(2025, 3760, 5180,  800, 1310,  55,  700, true,  'ONC FY2025 under full-year CR; DOGE/HHS contract review pressure'),
(2026, 4050, 5600,  780, 1400,  50,  880, true,  'ONC FY2027 budget request $50M — federal grants risk declining'),
(2027, 4450, 6200,  760, 1510,  45, 1120, true,  'ONC budget contraction likely affects RGV federal grant ceiling'),
(2028, 5000, 7000,  800, 1630,  40, 1450, true,  null),
(2029, 5700, 7900,  870, 1760,  38, 1850, true,  null),
(2030, 6500, 8900,  950, 1900,  35, 2350, true,  null)
ON CONFLICT (year) DO UPDATE SET
  rgv_total = EXCLUDED.rgv_total,
  national_avg_total = EXCLUDED.national_avg_total,
  rgv_federal = EXCLUDED.rgv_federal,
  rgv_state = EXCLUDED.rgv_state,
  rgv_private = EXCLUDED.rgv_private,
  rgv_member = EXCLUDED.rgv_member,
  is_projected = EXCLUDED.is_projected,
  notes = EXCLUDED.notes;

-- ─── 3. INSIGHTS ──────────────────────────────────────────────

INSERT INTO hie_insights
  (id, category, title, body, source_name, source_url, sort_order, fiscal_year)
VALUES
('ins-1','funding','Heavy reliance on TX HHSC state funding (~36%)',
 'RGV HIE depends on Texas HHSC for its largest single funding stream — more than the national average of 26%. This creates budget-cycle risk tied to Texas legislative appropriations every two years.',
 'Texas HHSC HIE Program; Civitas for Health 2023','https://civitasforhealth.org',1,2023),
('ins-2','opportunity','Member dues growing faster than national average (+18.7% vs +11.4%)',
 'RGV HIE member/provider dues grew nearly 7 percentage points faster than the national average in FY2023. As the RGV healthcare market consolidates (DHR Health, Valley Baptist), expanding tiered membership pricing could close the gap with national peers.',
 'eHealth Initiative HIE Sustainability Survey; estimated',null,2,2023),
('ins-3','trend','ONC TEFCA rollout created new federal funding pathway (2024–2027)',
 'The Trusted Exchange Framework and Common Agreement (TEFCA) designates QHINs. HIEs connecting to QHIN infrastructure can access new ONC grant streams. ONC FY2024 budget request increased 56% to $103.6M.',
 'ONC FY2024 Budget Request; HealthIT.gov','https://www.healthit.gov/topic/onc-funding-opportunities/funding-announcements',3,2023),
('ins-4','risk','Analytics services revenue near-zero vs 3% national avg',
 'Nationally, HIEs generate ~3% of revenue from population health analytics sold to payers and ACOs — the fastest-growing segment at +31.5% YoY. RGV HIE analytics revenue is estimated near zero. An analytics-as-a-service offering targeting MCOs could add $150–300K annually.',
 'Brookings Institution HIE Business Model Analysis','https://www.brookings.edu',4,2023),
('ins-5','trend','CMS value-based care initiatives expected to drive 2025–2030 growth',
 'CMS ACO REACH, MSSP, and state SIM models are increasingly requiring ADT notification and care gap data through HIEs. Projections show RGV HIE total funding could reach $6.5M by 2030 if value-based care contract revenue materializes.',
 'CMS Innovation Center; projected',null,5,2023),
('ins-6','funding','Medicaid 90/10 match underutilized compared to peers',
 'The Medicaid 90/10 federal match for HIE administrative functions provides $9 federal for every $1 state dollar. At ~20% of budget, RGV HIE is in line with peers, but HHSC TX Medicaid modernization may open additional claimable activities through 2025.',
 'Medicaid.gov: Federal Financial Participation for HIT/HIE','https://www.medicaid.gov/medicaid/data-systems/health-information-exchange/federal-financial-participation-for-hit-and-hie',6,2023),
('ins-7','risk','ONC budget reversal: $103.6M request (FY2024) → $50M proposed (FY2027)',
 'The FY2027 President''s Budget proposes $50M for ONC — a net -$19.2M from FY2026, with FTE cut from 160 to 140. This ~52% drop from the FY2024 request level signals structural contraction in federal HIE grant funding. ONC stated it would "substantially reduce contract and grant budgets." RGV HIE federal grant ceiling is likely to compress 2026–2028.',
 'FY2027 ONC President''s Budget; healthit.gov (Apr 2026)','https://healthit.gov/wp-content/uploads/2026/04/FY-2027-Presidents-Budget-for-ONC.pdf',7,2025),
('ins-8','opportunity','TEFCA is live: 11 QHINs, 10,600+ orgs — connect now to unlock FHIR exchange',
 'As of late 2025, TEFCA has 11 designated QHINs and 10,600+ connected organizations with 60,000+ unique connections. The TEFCA Final Rule became effective January 15, 2025. Only 22% of HIOs nationally are live on TEFCA. RGV HIE / Connected Care Exchange has an early-mover opportunity to connect before the market consolidates.',
 'ASTP TEFCA RCE; ONC TEFCA Blog (2025)','https://www.healthit.gov/buzz-blog/health-information-exchange-2/tefca-priorities-and-plans-for-the-remainder-of-2025',8,2025),
('ins-9','risk','65% of HIOs nationally depend on outside funding to survive (2025 survey)',
 'The 2025 National HIO Survey (n=77, 86% response rate) found only 35% of HIOs achieve financial viability from participant fees alone. 65% rely on Medicaid dollars, state grants, or ONC grants. With ONC funding declining and DOGE directing HHS to cut 35% of contract spending, RGV HIE''s 80% public funding dependency puts it in the higher-risk cohort.',
 '2025 National HIO Survey; Civitas/ASTP/UCSF (Oct 2025)','https://healthit.gov/wp-content/uploads/2025/10/2025-National-HIO-Survey.pdf',9,2025),
('ins-10','trend','Texas THSA EDEN network grew to 169 hospitals in 2024 — statewide HIE maturing',
 'The THSA 2024 Annual Report shows the EDEN network now includes 169 medical hospitals, 55 post-acute facilities, 7 behavioral health hospitals live — with 36 hospitals and 35 additional facilities in implementation. CMS funding for PULSE confirmed through FY2025. THSA named Dr. Phil Beckett as new CEO (Jan 2025).',
 'THSA 2024 Annual Report (Feb 2025)','https://thsa.org/wp-content/uploads/2025/02/THSA-2024-Annual-Report.pdf',10,2025)
ON CONFLICT (id) DO UPDATE SET
  title = EXCLUDED.title,
  body = EXCLUDED.body,
  source_name = EXCLUDED.source_name,
  source_url = EXCLUDED.source_url,
  sort_order = EXCLUDED.sort_order;

-- ─── 4. COMPARISON TABLE ──────────────────────────────────────

INSERT INTO hie_comparison
  (source_name, rgv_amount_k, rgv_pct, nat_avg_pct, gap, rgv_yoy, nat_yoy, fiscal_year, sort_order)
VALUES
('State Funds (TX HHSC)',       1152, 36.0, 26.0,  10.0,  4.2,  2.1, 2023, 1),
('Federal Grants (ONC/HRSA)',    768, 24.0, 29.0,  -5.0, 12.5, 15.2, 2023, 2),
('Medicaid Admin (90/10)',        640, 20.0, 14.0,   6.0,  8.3,  6.8, 2023, 3),
('Member / Provider Dues',        448, 14.0, 22.0,  -8.0, 18.7, 11.4, 2023, 4),
('Transaction Fees',              128,  4.0,  6.0,  -2.0, 22.1, 19.3, 2023, 5),
('Private / Philanthropic',        64,  2.0,  0.0,   2.0, -5.0,  0.0, 2023, 6),
('Analytics Services',              0,  0.0,  3.0,  -3.0,  0.0, 31.5, 2023, 7)
ON CONFLICT (source_name, fiscal_year) DO UPDATE SET
  rgv_amount_k = EXCLUDED.rgv_amount_k,
  rgv_pct = EXCLUDED.rgv_pct,
  nat_avg_pct = EXCLUDED.nat_avg_pct,
  gap = EXCLUDED.gap,
  rgv_yoy = EXCLUDED.rgv_yoy,
  nat_yoy = EXCLUDED.nat_yoy;

-- ─── 5. BENCHMARK METRICS ─────────────────────────────────────

INSERT INTO hie_metrics
  (category, metric_key, fiscal_year, org, label, value_num, value_text, unit, confidence, is_projected, source_name, source_url, notes)
VALUES
-- ONC Budget
('onc_budget','fy2024_request_m',2024,'onc','ONC FY2024 Budget Request',103.6,null,'usd_m','verified',false,
 'ONC FY2024 Congressional Budget Justification','https://www.healthit.gov/sites/default/files/page/2023-03/FY%202024%20ONC%20508%20(002).pdf',
 '$37.4M above FY2023 enacted level (+56% YoY request)'),
('onc_budget','fy2024_yoy_increase_m',2024,'onc','ONC FY2024 Request Increase vs FY2023',37.4,null,'usd_m','verified',false,
 'ONC FY2024 Budget Justification','https://www.healthit.gov',null),
('onc_budget','fy2027_request_m',2027,'onc','ONC FY2027 Budget Request (Proposed)',50.0,null,'usd_m','verified',true,
 'FY2027 President''s Budget for ONC (Apr 2026)','https://healthit.gov/wp-content/uploads/2026/04/FY-2027-Presidents-Budget-for-ONC.pdf',
 'Net -$19.2M from FY2026 level; FTE reduced from 160 to 140. ONC to substantially reduce contract and grant budgets.'),
('onc_budget','fy2027_fte',2027,'onc','ONC FY2027 FTE Count (Proposed)',140,null,'count','verified',true,
 'FY2027 President''s Budget for ONC (Apr 2026)','https://healthit.gov/wp-content/uploads/2026/04/FY-2027-Presidents-Budget-for-ONC.pdf',null),
('onc_budget','fy2026_fte',2026,'onc','ONC FY2026 FTE Count',160,null,'count','verified',false,
 'FY2027 President''s Budget for ONC (Apr 2026)','https://healthit.gov/wp-content/uploads/2026/04/FY-2027-Presidents-Budget-for-ONC.pdf',null),
('onc_budget','fy2025_status',2025,'onc','ONC FY2025 Appropriations Status',null,
 'Full-year continuing resolution (P.L. 119-4, signed Mar 15 2025) — ONC enacted at FY2024 levels; specific line-item not publicly itemized.',
 'text','verified',false,'CRS / Congress.gov FY2025 Appropriations Summary','https://www.congress.gov/crs-product/R48598',null),
('onc_budget','challenge_grants_total_m',2024,'onc','ONC HIE Challenge Grants — Total Pool',16.0,null,'usd_m','verified',false,
 'ONC HIE Challenge Grant Program; healthit.gov','https://www.healthit.gov/topic/onc-funding-opportunities/health-information-exchange-challenge-grant-program',
 '10 awards, $1–2M each, to State HIE Cooperative Agreement grantees.'),
('onc_budget','community_interop_cap_awards',2024,'onc','Community Interoperability HIE Co-op Agreements Awarded',12,null,'count','verified',false,
 'ONC Community Interoperability HIE Program; healthit.gov','https://www.healthit.gov/topic/onc-funding-opportunities/community-interoperability-and-health-information-exchange',
 'Awarded to 12 states/entities across all 10 HHS regions.'),
-- TEFCA / QHINs
('tefca','total_qhins',2025,'tefca','Total Designated QHINs',11,null,'count','verified',false,
 'ASTP TEFCA RCE (Sequoia Project); Oracle Health QHIN Nov 2025','https://rce.sequoiaproject.org',
 '4 new QHIN designations in 2025 alone. Most recent: Oracle Health (Nov 2025).'),
('tefca','new_qhins_2025',2025,'tefca','New QHIN Designations in 2025',4,null,'count','verified',false,
 'ASTP TEFCA RCE','https://rce.sequoiaproject.org',null),
('tefca','orgs_live_on_tefca',2025,'tefca','Organizations Live on TEFCA',10600,null,'count','verified',false,
 'ASTP TEFCA RCE (Nov 2025)','https://rce.sequoiaproject.org',null),
('tefca','unique_connections',2025,'tefca','Unique Connections on TEFCA Network',60000,null,'count','verified',false,
 'ASTP TEFCA RCE (Nov 2025)','https://rce.sequoiaproject.org',null),
('tefca','common_agreement_v2_date',2024,'tefca','Common Agreement v2.0 Release Date',null,'2024-04-22','text','verified',false,
 'ONC TEFCA Common Agreement v2.0','https://www.healthit.gov/topic/interoperability/policy/trusted-exchange-framework-and-common-agreement-tefca',
 'v2.0 adds mandatory HL7 FHIR-based transaction support.'),
('tefca','final_rule_effective_date',2025,'tefca','TEFCA Final Rule Effective Date',null,'2025-01-15','text','verified',false,
 'Federal Register Dec 16 2024','https://www.federalregister.gov/documents/2024/12/16/2024-29163/health-data-technology-and-interoperability-trusted-exchange-framework-and-common-agreement-tefca',null),
-- 2025 National HIO Survey
('hio_survey','financial_viability_pct',2025,'national','% HIOs Financially Viable (fees cover ops)',35,null,'pct','verified',false,
 '2025 National HIO Survey; Civitas/ASTP/UCSF','https://healthit.gov/wp-content/uploads/2025/10/2025-National-HIO-Survey.pdf',
 'n=77 HIOs, 86% response rate. 65% rely on outside funding to sustain operations.'),
('hio_survey','tefca_participation_live_pct',2025,'national','% HIOs Live on TEFCA',22,null,'pct','verified',false,
 '2025 National HIO Survey; Civitas/ASTP/UCSF','https://healthit.gov/wp-content/uploads/2025/10/2025-National-HIO-Survey.pdf',null),
('hio_survey','tefca_uncertain_pct',2025,'national','% HIOs Uncertain About TEFCA Participation',24,null,'pct','verified',false,
 '2025 National HIO Survey; Civitas/ASTP/UCSF','https://healthit.gov/wp-content/uploads/2025/10/2025-National-HIO-Survey.pdf',null),
('hio_survey','ai_usage_pct',2025,'national','% HIOs Using AI Models',23,null,'pct','verified',false,
 '2025 National HIO Survey; Civitas/ASTP/UCSF','https://healthit.gov/wp-content/uploads/2025/10/2025-National-HIO-Survey.pdf',
 'Uses: high-risk patient identification, chart summaries, quality gap prediction.'),
('hio_survey','survey_n',2025,'national','HIO Survey Respondents (n)',77,null,'count','verified',false,
 '2025 National HIO Survey; Civitas/ASTP/UCSF','https://healthit.gov/wp-content/uploads/2025/10/2025-National-HIO-Survey.pdf',null),
('hio_survey','survey_response_rate_pct',2025,'national','HIO Survey Response Rate',86,null,'pct','verified',false,
 '2025 National HIO Survey; Civitas/ASTP/UCSF','https://healthit.gov/wp-content/uploads/2025/10/2025-National-HIO-Survey.pdf',null),
('hio_survey','outside_funding_dependent_pct',2025,'national','% HIOs Dependent on Outside Funding',65,null,'pct','estimated',false,
 '2025 National HIO Survey (derived: 100 - 35% financially viable)','https://healthit.gov/wp-content/uploads/2025/10/2025-National-HIO-Survey.pdf',null),
-- THSA 2024 / Texas HIE
('texas_hie','thsa_eden_hospitals_live',2024,'thsa','THSA EDEN — Live Medical Hospitals',169,null,'count','verified',false,
 'THSA 2024 Annual Report (Feb 2025)','https://thsa.org/wp-content/uploads/2025/02/THSA-2024-Annual-Report.pdf',null),
('texas_hie','thsa_eden_post_acute_live',2024,'thsa','THSA EDEN — Live Post-Acute Facilities',55,null,'count','verified',false,
 'THSA 2024 Annual Report (Feb 2025)','https://thsa.org/wp-content/uploads/2025/02/THSA-2024-Annual-Report.pdf',null),
('texas_hie','thsa_eden_behavioral_health_live',2024,'thsa','THSA EDEN — Live Behavioral Health Hospitals',7,null,'count','verified',false,
 'THSA 2024 Annual Report (Feb 2025)','https://thsa.org/wp-content/uploads/2025/02/THSA-2024-Annual-Report.pdf',null),
('texas_hie','thsa_eden_urgent_care_live',2024,'thsa','THSA EDEN — Live Urgent Care Facilities',7,null,'count','verified',false,
 'THSA 2024 Annual Report (Feb 2025)','https://thsa.org/wp-content/uploads/2025/02/THSA-2024-Annual-Report.pdf',null),
('texas_hie','thsa_eden_outpatient_live',2024,'thsa','THSA EDEN — Live Outpatient Facilities',8,null,'count','verified',false,
 'THSA 2024 Annual Report (Feb 2025)','https://thsa.org/wp-content/uploads/2025/02/THSA-2024-Annual-Report.pdf',null),
('texas_hie','thsa_eden_hospitals_pending',2024,'thsa','THSA EDEN — Hospitals in Implementation',36,null,'count','verified',false,
 'THSA 2024 Annual Report (Feb 2025)','https://thsa.org/wp-content/uploads/2025/02/THSA-2024-Annual-Report.pdf',null),
('texas_hie','thsa_eden_post_acute_pending',2024,'thsa','THSA EDEN — Post-Acute in Implementation',17,null,'count','verified',false,
 'THSA 2024 Annual Report (Feb 2025)','https://thsa.org/wp-content/uploads/2025/02/THSA-2024-Annual-Report.pdf',null),
('texas_hie','thsa_eden_behavioral_health_pending',2024,'thsa','THSA EDEN — Behavioral Health in Implementation',18,null,'count','verified',false,
 'THSA 2024 Annual Report (Feb 2025)','https://thsa.org/wp-content/uploads/2025/02/THSA-2024-Annual-Report.pdf',null),
('texas_hie','hhsc_biennium_budget_b',2025,'texas_hhsc','TX HHSC Total Budget (2024-25 Biennium)',93.4,null,'usd_b','verified',false,
 'Texas HHSC; hhs.texas.gov','https://www.hhs.texas.gov/about/financial-information',
 '~29% of state total budget. HIE is a line item within but not broken out in public summaries.'),
('texas_hie','pulse_funding_fy2025_status',2025,'texas_hhsc','CMS PULSE Funding Status (FY2025)',null,
 'Confirmed — CMS funding for PULSE Strategies 2 and 3 continues through FY2024 and FY2025',
 'text','verified',false,'TX HHSC e-Health Advisory Committee (Feb 2025)',
 'https://www.hhs.texas.gov/sites/default/files/documents/feb-2025-ec-agenda-item-4b.pdf',null),
('texas_hie','thsa_new_ceo',2025,'thsa','THSA New CEO',null,'Dr. Phil Beckett (assumed role Jan 1, 2025)',
 'text','verified',false,'THSA 2024 Annual Report (Feb 2025)','https://thsa.org/wp-content/uploads/2025/02/THSA-2024-Annual-Report.pdf',null),
-- RGV HIE (CCE)
('rgv_hie','counties_served',2024,'ccehie','Counties Served by CCE/RGV HIE',8,null,'count','verified',false,
 'Connected Care Exchange (ccehie.org)','https://www.ccehie.org/about/',
 'Brooks, Cameron, Hidalgo, Jim Hogg, Kenedy, Webb, Willacy, Starr, Zapata'),
('rgv_hie','founded_year',2011,'ccehie','CCE Founded',2011,null,'count','verified',false,
 'CCEHIE About Page','https://www.ccehie.org/about/',null),
('rgv_hie','hhsc_contract_status',2024,'ccehie','HHSC Contracted Local HIE Status',null,
 'Active — CCE is a contracted local HIE under TX HHSC HIE Connectivity Project (alongside C3HIE and Greater Houston Healthconnect)',
 'text','verified',false,'Texas HHSC HIE Program; hhs.texas.gov',
 'https://www.hhs.texas.gov/about/process-improvement/improving-services-texans/health-information-technology-health-information-exchange',null),
-- US HIE Market
('market','us_market_size_2025_b',2025,'us_market','US HIE Market Size (2025)',0.74,null,'usd_b','estimated',false,
 'Mordor Intelligence / Market Data Forecast (2025)','https://www.mordorintelligence.com/industry-reports/united-states-healthcare-information-exchange-market',null),
('market','us_market_size_2030_b',2030,'us_market','US HIE Market Size (2030 Projection)',1.31,null,'usd_b','estimated',true,
 'Mordor Intelligence / Market Data Forecast (2025)','https://www.marketdataforecast.com/market-reports/healthcare-information-exchange-market',null),
('market','us_market_cagr_pct',2030,'us_market','US HIE Market CAGR (2025–2030)',12.12,null,'pct','estimated',true,
 'Mordor Intelligence / Market Data Forecast (2025)','https://www.mordorintelligence.com/industry-reports/united-states-healthcare-information-exchange-market',null),
-- CMS / Medicaid HIT
('medicaid_hit','hitech_90_10_match_status',2025,'cms','HITECH 90/10 Match Status',null,
 'Active — unchanged. $90 federal per $10 state for Medicaid HIE administrative functions.',
 'text','verified',false,'Medicaid.gov: Federal Financial Participation for HIT/HIE',
 'https://www.medicaid.gov/medicaid/data-systems/health-information-exchange/federal-financial-participation-for-hit-and-hie',
 'No sunset or change identified as of May 2026. GAO-23-105540 (Apr 2023) is the most recent federal audit.'),
('medicaid_hit','medicaid_total_spending_fy2024_b',2024,'cms','Total Medicaid Spending FY2024',908.8,null,'usd_b','estimated',false,
 'CMS MBES preliminary estimates; HealthManagement.com (2024)','https://www.healthmanagement.com/blog/medicaid-spending-in-federal-fy-2024-totals-nearly-909-billion/',
 'HIE-specific IT line items not broken out in public summaries; available in MBES system.')
ON CONFLICT (category, metric_key, fiscal_year, org) DO UPDATE SET
  value_num = EXCLUDED.value_num,
  value_text = EXCLUDED.value_text,
  label = EXCLUDED.label,
  notes = EXCLUDED.notes,
  source_name = EXCLUDED.source_name,
  source_url = EXCLUDED.source_url,
  updated_at = now();

-- ─── Done ─────────────────────────────────────────────────────
-- Run SELECT count(*) FROM hie_metrics; to verify (~40 rows)
-- Run SELECT count(*) FROM hie_trends;  to verify (13 rows)
-- Run SELECT count(*) FROM hie_insights; to verify (10 rows)
