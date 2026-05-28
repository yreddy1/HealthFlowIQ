// ─── Core funding types ────────────────────────────────────────────────────

export type FundingSource =
  | 'Federal Grants (ONC/HRSA)'
  | 'State Funds (TX HHSC)'
  | 'Medicaid Admin (90/10)'
  | 'Member / Provider Dues'
  | 'Transaction Fees'
  | 'Private / Philanthropic'
  | 'Analytics Services';

export interface FundingBreakdown {
  source: FundingSource;
  /** Dollar amount in thousands */
  amountK: number;
  percentage: number;
  yoyChange: number; // percent change vs prior year
  dataConfidence: 'verified' | 'estimated' | 'projected';
  notes?: string;
}

export interface OrgFundingProfile {
  orgName: string;
  orgType: 'RGV HIE' | 'National Average';
  fiscalYear: number;
  totalBudgetK: number;
  sources: FundingBreakdown[];
}

// ─── Trend data ────────────────────────────────────────────────────────────

export interface TrendDataPoint {
  year: number;
  rgvTotal: number;         // $K
  nationalAvgTotal: number; // $K normalized to comparable HIE size
  rgvFederal: number;
  rgvState: number;
  rgvPrivate: number;
  rgvMember: number;
  isProjected: boolean;
}

// ─── KPI cards ────────────────────────────────────────────────────────────

export interface KPIMetric {
  label: string;
  value: string;
  subtext: string;
  trend: 'up' | 'down' | 'neutral';
  trendValue: string;
  icon: string;
}

// ─── Insights ─────────────────────────────────────────────────────────────

export interface Insight {
  id: string;
  category: 'funding' | 'trend' | 'risk' | 'opportunity';
  title: string;
  body: string;
  source?: string;
  sourceUrl?: string;
}
