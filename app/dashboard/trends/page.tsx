'use client';

import { useEffect, useState } from 'react';
import AuthGuard from '@/components/AuthGuard';
import Sidebar from '@/components/Sidebar';
import TrendChart from '@/components/TrendChart';
import { TREND_DATA } from '@/lib/data';
import type { TrendDataPoint } from '@/types/hie';

const TREND_NOTES = [
  {
    year: '2020',
    label: 'COVID CARES Act',
    description: 'CARES Act supplemental telehealth and HIE funds boosted federal grant revenue. RGV HIE federal funding peaked at $840K.',
    color: '#00b4d8',
  },
  {
    year: '2024–2025',
    label: 'TEFCA Goes Live',
    description: 'TEFCA Final Rule effective Jan 2025. 11 QHINs designated; 10,600+ orgs live. ONC operating under continuing resolution.',
    color: '#7c3aed',
  },
  {
    year: '2025–2026',
    label: 'ONC Budget Contraction',
    description: 'FY2027 ONC budget proposed at $50M (-$19.2M from FY2026). Federal HIE grant pool shrinking — member dues and state funds become critical.',
    color: '#ef4444',
  },
  {
    year: '2026–2030',
    label: 'Value-Based Care & Analytics',
    description: 'CMS ACO REACH, MSSP, TX Medicaid managed care growth drive HIE transaction volume. Analytics services projected to become key revenue diversifier.',
    color: '#10b981',
  },
];

export default function TrendsPage() {
  const [trends, setTrends] = useState<TrendDataPoint[]>(TREND_DATA);
  const [dataSource, setDataSource] = useState<'supabase' | 'static'>('static');

  useEffect(() => {
    fetch('/api/trends')
      .then((r) => r.json())
      .then((d) => {
        if (d.trends?.length) setTrends(d.trends);
        if (d.source === 'supabase') setDataSource('supabase');
      })
      .catch(() => {});
  }, []);

  const historical = trends.filter((d) => !d.isProjected);
  const projected  = trends.filter((d) => d.isProjected);
  const last    = historical[historical.length - 1];
  const projEnd = projected[projected.length - 1];
  const cagr = last && projEnd
    ? (((projEnd.rgvTotal / last.rgvTotal) ** (1 / (projEnd.year - last.year))) - 1) * 100
    : 0;

  return (
    <AuthGuard>
      <div className="flex h-screen overflow-hidden bg-[#0a1628]">
        <Sidebar />

        <main className="flex-1 overflow-y-auto">
          <div className="sticky top-0 z-10 bg-[#0a1628]/90 backdrop-blur-md border-b border-[#1e3a6e]/50 px-6 py-4">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-lg font-bold text-white">Trends &amp; Projections</h1>
                <p className="text-slate-500 text-xs mt-0.5">
                  Historical 2018–2023 · Projections 2024–2030 · Updated May 2026 (ONC budget revised)
                </p>
              </div>
              <span className={`flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-lg border ${
                dataSource === 'supabase'
                  ? 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20'
                  : 'text-amber-400 bg-amber-500/10 border-amber-500/20'
              }`}>
                <span className="w-1.5 h-1.5 rounded-full bg-current animate-pulse" />
                {dataSource === 'supabase' ? 'Live Database' : 'Static Data'}
              </span>
            </div>
          </div>

          <div className="px-6 py-6 space-y-6 max-w-[1400px]">

            {/* Summary stats */}
            <div className="bg-[#0f2040] border border-[#1e3a6e]/50 rounded-2xl p-5">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                <div>
                  <p className="text-xs text-slate-500 uppercase tracking-wider mb-1">FY2023 Budget</p>
                  <p className="text-2xl font-bold text-[#00b4d8]">
                    {last ? `$${(last.rgvTotal / 1000).toFixed(1)}M` : '—'}
                  </p>
                  <p className="text-xs text-slate-500">Historical baseline</p>
                </div>
                <div>
                  <p className="text-xs text-slate-500 uppercase tracking-wider mb-1">FY2030 Projection</p>
                  <p className="text-2xl font-bold text-white">
                    {projEnd ? `$${(projEnd.rgvTotal / 1000).toFixed(1)}M` : '—'}
                  </p>
                  <p className="text-xs text-slate-500">If VBC revenue materializes</p>
                </div>
                <div>
                  <p className="text-xs text-slate-500 uppercase tracking-wider mb-1">Projected CAGR</p>
                  <p className="text-2xl font-bold text-emerald-400">{cagr.toFixed(1)}%</p>
                  <p className="text-xs text-slate-500">2023–2030 (revised)</p>
                </div>
                <div>
                  <p className="text-xs text-slate-500 uppercase tracking-wider mb-1">Nat'l Avg 2030</p>
                  <p className="text-2xl font-bold text-white">
                    {projEnd ? `$${(projEnd.nationalAvgTotal / 1000).toFixed(1)}M` : '—'}
                  </p>
                  <p className="text-xs text-slate-500">Comparable HIE benchmark</p>
                </div>
              </div>
            </div>

            {/* Charts */}
            <div>
              <h2 className="text-xs font-semibold text-slate-500 uppercase tracking-widest mb-3">
                Total Budget Trajectory
              </h2>
              <TrendChart data={trends} mode="total" />
            </div>

            <div>
              <h2 className="text-xs font-semibold text-slate-500 uppercase tracking-widest mb-3">
                Revenue Stream Breakdown
              </h2>
              <TrendChart data={trends} mode="breakdown" />
            </div>

            {/* Key events */}
            <div>
              <h2 className="text-xs font-semibold text-slate-500 uppercase tracking-widest mb-3">
                Key Trend Drivers &amp; Milestones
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
              <h3 className="text-white font-semibold text-sm mb-3">
                Projection Methodology
                <span className="ml-2 text-[10px] font-normal text-[#00b4d8] bg-[#00b4d8]/10 px-2 py-0.5 rounded-full">
                  Updated May 2026
                </span>
              </h3>
              <div className="space-y-2 text-slate-400 text-xs leading-relaxed">
                <p>
                  <span className="text-white font-medium">Federal Grants:</span> Revised downward for 2026–2030 to reflect
                  the FY2027 ONC budget proposal of $50M (-$19.2M from FY2026). ONC stated it will "substantially reduce
                  contract and grant budgets." Federal stream projected flat-to-declining 2025–2027, with modest recovery
                  2028–2030 as TEFCA creates new interoperability grant opportunities.
                </p>
                <p>
                  <span className="text-white font-medium">State Funds (TX HHSC):</span> Conservative 4–6% CAGR tied to
                  Texas Medicaid managed care growth. CMS PULSE funding confirmed through FY2025. HHSC 2024–25 biennium:
                  $93.4B all funds. Biennial appropriation risk in 2027 TX Legislature session.
                </p>
                <p>
                  <span className="text-white font-medium">Member Dues:</span> Projected 15–20% CAGR (2024–2026) slowing
                  to 8–10% (2027–2030). Key upside: DHR Health and Valley Baptist enterprise agreements.
                  Nationally, only 35% of HIOs (2025 survey) are self-sustaining on dues alone.
                </p>
                <p>
                  <span className="text-white font-medium">Transaction Fees:</span> Tied to ADT notification volume and
                  CMS CoP compliance mandates. TEFCA FHIR exchange (piloting 2025) may create new per-transaction revenue.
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
