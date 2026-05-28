'use client';

import AuthGuard from '@/components/AuthGuard';
import Sidebar from '@/components/Sidebar';
import KPICard from '@/components/KPICard';
import FundingChart from '@/components/FundingChart';
import TrendChart from '@/components/TrendChart';
import DataTable from '@/components/DataTable';
import { KPI_METRICS, RGV_HIE_FY2023, NATIONAL_AVERAGE_FY2023, TREND_DATA, INSIGHTS, COMPARISON_TABLE } from '@/lib/data';
import type { Insight } from '@/types/hie';

const INSIGHT_COLORS = {
  funding: { bg: 'bg-[#00b4d8]/10', border: 'border-[#00b4d8]/25', badge: 'bg-[#00b4d8]/20 text-[#00b4d8]', dot: 'bg-[#00b4d8]' },
  trend: { bg: 'bg-[#264d91]/20', border: 'border-[#264d91]/40', badge: 'bg-[#264d91]/30 text-blue-300', dot: 'bg-blue-400' },
  risk: { bg: 'bg-red-500/10', border: 'border-red-500/25', badge: 'bg-red-500/20 text-red-400', dot: 'bg-red-400' },
  opportunity: { bg: 'bg-emerald-500/10', border: 'border-emerald-500/25', badge: 'bg-emerald-500/20 text-emerald-400', dot: 'bg-emerald-400' },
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
                  RGV HIE Funding Analytics · FY 2023 · Data: estimated from public sources
                </p>
              </div>
              <div className="flex items-center gap-2">
                <span className="flex items-center gap-1.5 text-xs text-slate-500 bg-[#0f2040] border border-[#1e3a6e]/50 px-3 py-1.5 rounded-lg">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  Live Data View
                </span>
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
                <FundingChart profile={RGV_HIE_FY2023} />
                <FundingChart profile={NATIONAL_AVERAGE_FY2023} />
              </div>
            </div>

            {/* Trend Chart */}
            <div>
              <h2 className="text-xs font-semibold text-slate-500 uppercase tracking-widest mb-3">
                Funding Trends — Total Budget
              </h2>
              <TrendChart data={TREND_DATA} mode="total" />
            </div>

            {/* Data Table */}
            <div>
              <h2 className="text-xs font-semibold text-slate-500 uppercase tracking-widest mb-3">
                Source-by-Source Comparison
              </h2>
              <DataTable rows={COMPARISON_TABLE} />
            </div>

            {/* Insights */}
            <div>
              <h2 className="text-xs font-semibold text-slate-500 uppercase tracking-widest mb-3">
                Strategic Insights
              </h2>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
                {INSIGHTS.map((ins) => <InsightCard key={ins.id} ins={ins} />)}
              </div>
            </div>

            {/* Footer */}
            <div className="border-t border-[#1e3a6e]/50 pt-4 pb-2">
              <p className="text-slate-700 text-[11px]">
                HealthFlowIQ Analytics Platform · Data estimated from ONC, Texas HHSC, HHS TAGGS, HIMSS, eHealth Initiative,
                Brookings Institution, and Civitas for Health public sources. Figures are estimates unless marked "verified."
                Internal use only. Last updated: May 2026.
              </p>
            </div>
          </div>
        </main>
      </div>
    </AuthGuard>
  );
}
