'use client';

import { useEffect, useState } from 'react';
import AuthGuard from '@/components/AuthGuard';
import Sidebar from '@/components/Sidebar';
import KPICard from '@/components/KPICard';
import FundingChart from '@/components/FundingChart';
import TrendChart from '@/components/TrendChart';
import DataTable from '@/components/DataTable';
import {
  KPI_METRICS,
  RGV_HIE_FY2023,
  NATIONAL_AVERAGE_FY2023,
  TREND_DATA,
  INSIGHTS,
  COMPARISON_TABLE,
} from '@/lib/data';
import type { OrgFundingProfile, TrendDataPoint, Insight } from '@/types/hie';
import type { ComparisonRow } from '@/lib/data';

const INSIGHT_COLORS = {
  funding:     { bg: 'bg-[#00b4d8]/10',  border: 'border-[#00b4d8]/25',  badge: 'bg-[#00b4d8]/20 text-[#00b4d8]',    dot: 'bg-[#00b4d8]'  },
  trend:       { bg: 'bg-[#264d91]/20',  border: 'border-[#264d91]/40',  badge: 'bg-[#264d91]/30 text-blue-300',      dot: 'bg-blue-400'   },
  risk:        { bg: 'bg-red-500/10',    border: 'border-red-500/25',    badge: 'bg-red-500/20 text-red-400',         dot: 'bg-red-400'    },
  opportunity: { bg: 'bg-emerald-500/10',border: 'border-emerald-500/25',badge: 'bg-emerald-500/20 text-emerald-400', dot: 'bg-emerald-400'},
};

function InsightCard({ ins }: { ins: Insight }) {
  const c = INSIGHT_COLORS[ins.category];
  return (
    <div className={`${c.bg} border ${c.border} rounded-xl p-4`}>
      <div className="flex items-start gap-3">
        <div className={`w-2 h-2 rounded-full ${c.dot} shrink-0 mt-1.5`} />
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap mb-1.5">
            <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full ${c.badge}`}>
              {ins.category}
            </span>
          </div>
          <p className="text-white text-sm font-semibold mb-1">{ins.title}</p>
          <p className="text-slate-400 text-xs leading-relaxed">{ins.body}</p>
          {ins.source && (
            <p className="text-slate-600 text-[10px] mt-2 italic">
              Source:{' '}
              {ins.sourceUrl ? (
                <a href={ins.sourceUrl} target="_blank" rel="noopener noreferrer"
                  className="text-[#00b4d8] hover:underline">
                  {ins.source}
                </a>
              ) : ins.source}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

export default function DashboardPage() {
  const [rgvProfile, setRgvProfile]       = useState<OrgFundingProfile>(RGV_HIE_FY2023);
  const [natProfile, setNatProfile]       = useState<OrgFundingProfile>(NATIONAL_AVERAGE_FY2023);
  const [trends, setTrends]               = useState<TrendDataPoint[]>(TREND_DATA);
  const [insights, setInsights]           = useState<Insight[]>(INSIGHTS);
  const [comparison, setComparison]       = useState<ComparisonRow[]>(COMPARISON_TABLE);
  const [dataSource, setDataSource]       = useState<'supabase' | 'static'>('static');
  const [loading, setLoading]             = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const [rgvRes, natRes, trendRes, insightRes, compRes] = await Promise.all([
          fetch('/api/funding-sources?org=rgv_hie&year=2023'),
          fetch('/api/funding-sources?org=national_avg&year=2023'),
          fetch('/api/trends'),
          fetch('/api/insights'),
          fetch('/api/comparison'),
        ]);

        const [rgvData, natData, trendData, insightData, compData] = await Promise.all([
          rgvRes.json(), natRes.json(), trendRes.json(), insightRes.json(), compRes.json(),
        ]);

        if (rgvData.profile)    setRgvProfile(rgvData.profile);
        if (natData.profile)    setNatProfile(natData.profile);
        if (trendData.trends?.length)   setTrends(trendData.trends);
        if (insightData.insights?.length) setInsights(insightData.insights);
        if (compData.rows?.length)      setComparison(compData.rows);

        // Show which source answered first (they all share the same source)
        if (rgvData.source === 'supabase') setDataSource('supabase');
      } catch (_) {
        // silently use static fallback
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  return (
    <AuthGuard>
      <div className="flex h-screen overflow-hidden bg-[#0a1628]">
        <Sidebar />

        <main className="flex-1 overflow-y-auto">
          {/* Header */}
          <div className="sticky top-0 z-10 bg-[#0a1628]/90 backdrop-blur-md border-b border-[#1e3a6e]/50 px-6 py-4">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-lg font-bold text-white">Overview Dashboard</h1>
                <p className="text-slate-500 text-xs mt-0.5">
                  RGV HIE Funding Analytics · FY 2023 baseline + 2024/2025 benchmarks
                </p>
              </div>
              <div className="flex items-center gap-2">
                {loading ? (
                  <span className="flex items-center gap-1.5 text-xs text-slate-500 bg-[#0f2040] border border-[#1e3a6e]/50 px-3 py-1.5 rounded-lg">
                    <span className="w-1.5 h-1.5 rounded-full bg-slate-500 animate-pulse" />
                    Loading…
                  </span>
                ) : (
                  <span className={`flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-lg border ${
                    dataSource === 'supabase'
                      ? 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20'
                      : 'text-amber-400 bg-amber-500/10 border-amber-500/20'
                  }`}>
                    <span className="w-1.5 h-1.5 rounded-full bg-current animate-pulse" />
                    {dataSource === 'supabase' ? 'Live Database' : 'Static Data'}
                  </span>
                )}
              </div>
            </div>
          </div>

          <div className="px-6 py-6 space-y-6 max-w-[1400px]">

            {/* KPI Cards */}
            <div>
              <h2 className="text-xs font-semibold text-slate-500 uppercase tracking-widest mb-3">
                Key Performance Indicators
              </h2>
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {KPI_METRICS.map((m) => <KPICard key={m.label} metric={m} />)}
              </div>
            </div>

            {/* Funding Donut Charts */}
            <div>
              <h2 className="text-xs font-semibold text-slate-500 uppercase tracking-widest mb-3">
                Funding Source Breakdown
              </h2>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                <FundingChart profile={rgvProfile} />
                <FundingChart profile={natProfile} />
              </div>
            </div>

            {/* Trend Chart */}
            <div>
              <h2 className="text-xs font-semibold text-slate-500 uppercase tracking-widest mb-3">
                Funding Trends — Total Budget
              </h2>
              <TrendChart data={trends} mode="total" />
            </div>

            {/* Data Table */}
            <div>
              <h2 className="text-xs font-semibold text-slate-500 uppercase tracking-widest mb-3">
                Source-by-Source Comparison
              </h2>
              <DataTable rows={comparison} />
            </div>

            {/* Insights */}
            <div>
              <h2 className="text-xs font-semibold text-slate-500 uppercase tracking-widest mb-3">
                Strategic Insights
                {insights.length > INSIGHTS.length && (
                  <span className="ml-2 text-[#00b4d8] normal-case font-normal">
                    ({insights.length} total — {insights.length - INSIGHTS.length} new from 2025 research)
                  </span>
                )}
              </h2>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
                {insights.map((ins) => <InsightCard key={ins.id} ins={ins} />)}
              </div>
            </div>

            {/* Footer */}
            <div className="border-t border-[#1e3a6e]/50 pt-4 pb-2">
              <p className="text-slate-700 text-[11px]">
                HealthFlowIQ Analytics Platform · Data from ONC, Texas HHSC, HHS TAGGS, HIMSS, Civitas for Health,
                Brookings Institution. FY2023 figures estimated from public sources.
                2024/2025 benchmarks from ONC budgets, THSA Annual Report, 2025 National HIO Survey.
                Last research update: May 2026. Internal use only.
              </p>
            </div>
          </div>
        </main>
      </div>
    </AuthGuard>
  );
}
