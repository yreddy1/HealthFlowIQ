'use client';

import AuthGuard from '@/components/AuthGuard';
import Sidebar from '@/components/Sidebar';
import TrendChart from '@/components/TrendChart';
import { TREND_DATA } from '@/lib/data';

const TREND_NOTES = [
  {
    year: '2020',
    label: 'COVID CARES Act',
    description:
      'CARES Act supplemental telehealth and HIE funds boosted federal grant revenue significantly. RGV HIE federal funding peaked at $840K.',
    color: '#00b4d8',
  },
  {
    year: '2023–2024',
    label: 'ONC TEFCA Launch',
    description:
      'Trusted Exchange Framework and Common Agreement (TEFCA) creates QHIN designation, opening new ONC grant pathways. ONC FY2024 budget +56%.',
    color: '#7c3aed',
  },
  {
    year: '2025–2027',
    label: 'Value-Based Care Inflection',
    description:
      'CMS ACO REACH, MSSP expansion, and TX Medicaid managed care growth expected to drive HIE transaction revenue and member dues.',
    color: '#10b981',
  },
  {
    year: '2028–2030',
    label: 'Analytics Revenue Maturation',
    description:
      'National trend toward HIE analytics-as-a-service for MCOs and ACOs. RGV HIE projected to capture $150–300K in analytics revenue if buildout proceeds.',
    color: '#f59e0b',
  },
];

export default function TrendsPage() {
  const historical = TREND_DATA.filter((d) => !d.isProjected);
  const projected = TREND_DATA.filter((d) => d.isProjected);
  const last = historical[historical.length - 1];
  const projEnd = projected[projected.length - 1];

  const cagr = ((projEnd.rgvTotal / last.rgvTotal) ** (1 / (projEnd.year - last.year)) - 1) * 100;

  return (
    <AuthGuard>
      <div className="flex h-screen overflow-hidden bg-[#0a1628]">
        <Sidebar />

        <main className="flex-1 overflow-y-auto">
          <div className="sticky top-0 z-10 bg-[#0a1628]/90 backdrop-blur-md border-b border-[#1e3a6e]/50 px-6 py-4">
            <div>
              <h1 className="text-lg font-bold text-white">Trends & Projections</h1>
              <p className="text-slate-500 text-xs mt-0.5">
                Historical 2018–2023 · Projected 2024–2030 · Based on ONC, CMS, HHSC trajectory
              </p>
            </div>
          </div>

          <div className="px-6 py-6 space-y-6 max-w-[1400px]">

            {/* Summary stats */}
            <div className="bg-[#0f2040] border border-[#1e3a6e]/50 rounded-2xl p-5">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                <div>
                  <p className="text-xs text-slate-500 uppercase tracking-wider mb-1">FY2023 Budget</p>
                  <p className="text-2xl font-bold text-[#00b4d8]">${(last.rgvTotal / 1000).toFixed(1)}M</p>
                  <p className="text-xs text-slate-500">Historical baseline</p>
                </div>
                <div>
                  <p className="text-xs text-slate-500 uppercase tracking-wider mb-1">FY2030 Projection</p>
                  <p className="text-2xl font-bold text-white">${(projEnd.rgvTotal / 1000).toFixed(1)}M</p>
                  <p className="text-xs text-slate-500">If VBC revenue materializes</p>
                </div>
                <div>
                  <p className="text-xs text-slate-500 uppercase tracking-wider mb-1">Projected CAGR</p>
                  <p className="text-2xl font-bold text-emerald-400">{cagr.toFixed(1)}%</p>
                  <p className="text-xs text-slate-500">2023–2030</p>
                </div>
                <div>
                  <p className="text-xs text-slate-500 uppercase tracking-wider mb-1">Nat'l Avg 2030</p>
                  <p className="text-2xl font-bold text-white">${(projEnd.nationalAvgTotal / 1000).toFixed(1)}M</p>
                  <p className="text-xs text-slate-500">Comparable HIE benchmark</p>
                </div>
              </div>
            </div>

            {/* Charts */}
            <div>
              <h2 className="text-xs font-semibold text-slate-500 uppercase tracking-widest mb-3">
                Total Budget Trajectory
              </h2>
              <TrendChart data={TREND_DATA} mode="total" />
            </div>

            <div>
              <h2 className="text-xs font-semibold text-slate-500 uppercase tracking-widest mb-3">
                Revenue Stream Breakdown
              </h2>
              <TrendChart data={TREND_DATA} mode="breakdown" />
            </div>

            {/* Key events */}
            <div>
              <h2 className="text-xs font-semibold text-slate-500 uppercase tracking-widest mb-3">
                Key Trend Drivers & Milestones
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {TREND_NOTES.map((note) => (
                  <div
                    key={note.year}
                    className="bg-[#0f2040] border border-[#1e3a6e]/50 rounded-xl p-4
                               hover:border-opacity-60 transition-all duration-200"
                    style={{ borderColor: `${note.color}30` }}
                  >
                    <div className="flex items-center gap-2 mb-2">
                      <div className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: note.color }} />
                      <span className="text-xs font-bold" style={{ color: note.color }}>{note.year}</span>
                      <span className="text-white text-sm font-semibold">{note.label}</span>
                    </div>
                    <p className="text-slate-400 text-xs leading-relaxed pl-4">{note.description}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Projection methodology */}
            <div className="bg-[#0f2040] border border-[#1e3a6e]/50 rounded-2xl p-5">
              <h3 className="text-white font-semibold text-sm mb-3">Projection Methodology</h3>
              <div className="space-y-2 text-slate-400 text-xs leading-relaxed">
                <p>
                  <span className="text-white font-medium">Federal Grants:</span> Projected at ~5–8% CAGR, reflecting ONC budget growth (+56% in FY2024) and TEFCA-era grant opportunities. ONC Challenge Grants provide a floor of ~$16M nationally per cycle.
                </p>
                <p>
                  <span className="text-white font-medium">State Funds (TX HHSC):</span> Conservative 4–6% CAGR tied to Texas Medicaid managed care growth and biennial appropriations. Risk: 2025 or 2027 TX Legislature could reduce HIE appropriations.
                </p>
                <p>
                  <span className="text-white font-medium">Member Dues:</span> Projected at 15–20% CAGR (2024–2026) slowing to 8–10% (2027–2030) as market penetration in RGV saturates. Key upside: large DHR Health and Valley Baptist health systems signing enterprise agreements.
                </p>
                <p>
                  <span className="text-white font-medium">Transaction Fees:</span> Tied to ADT notification volume growth from CMS Conditions of Participation (CoP) compliance mandates. All hospitals >25 beds required to send ADT alerts — RGV HIE positioned as compliance backbone.
                </p>
                <p className="text-slate-600 italic">
                  All projections are forward-looking estimates subject to significant uncertainty. Not for external distribution.
                </p>
              </div>
            </div>
          </div>
        </main>
      </div>
    </AuthGuard>
  );
}
