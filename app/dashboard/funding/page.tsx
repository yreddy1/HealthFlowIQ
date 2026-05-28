'use client';

import AuthGuard from '@/components/AuthGuard';
import Sidebar from '@/components/Sidebar';
import FundingChart from '@/components/FundingChart';
import DataTable from '@/components/DataTable';
import { RGV_HIE_FY2023, NATIONAL_AVERAGE_FY2023, COMPARISON_TABLE } from '@/lib/data';

export default function FundingPage() {
  const rgv = RGV_HIE_FY2023;

  return (
    <AuthGuard>
      <div className="flex h-screen overflow-hidden bg-[#0a1628]">
        <Sidebar />

        <main className="flex-1 overflow-y-auto">
          {/* Header */}
          <div className="sticky top-0 z-10 bg-[#0a1628]/90 backdrop-blur-md border-b border-[#1e3a6e]/50 px-6 py-4">
            <div>
              <h1 className="text-lg font-bold text-white">Funding Sources</h1>
              <p className="text-slate-500 text-xs mt-0.5">
                Detailed breakdown · RGV HIE vs National Average · FY 2023
              </p>
            </div>
          </div>

          <div className="px-6 py-6 space-y-6 max-w-[1400px]">

            {/* Summary Bar */}
            <div className="bg-[#0f2040] border border-[#1e3a6e]/50 rounded-2xl p-5">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                <div>
                  <p className="text-xs text-slate-500 uppercase tracking-wider mb-1">Total Budget</p>
                  <p className="text-2xl font-bold text-[#00b4d8]">$3.2M</p>
                  <p className="text-xs text-slate-500">FY 2023</p>
                </div>
                <div>
                  <p className="text-xs text-slate-500 uppercase tracking-wider mb-1">Public Funding</p>
                  <p className="text-2xl font-bold text-white">80%</p>
                  <p className="text-xs text-slate-500">Federal + State combined</p>
                </div>
                <div>
                  <p className="text-xs text-slate-500 uppercase tracking-wider mb-1">Fastest Growing</p>
                  <p className="text-2xl font-bold text-emerald-400">+18.7%</p>
                  <p className="text-xs text-slate-500">Member Dues YoY</p>
                </div>
                <div>
                  <p className="text-xs text-slate-500 uppercase tracking-wider mb-1">EHNAC Accredited</p>
                  <p className="text-2xl font-bold text-white">Yes</p>
                  <p className="text-xs text-slate-500">EHNAC / THSA certified</p>
                </div>
              </div>
            </div>

            {/* Charts */}
            <div>
              <h2 className="text-xs font-semibold text-slate-500 uppercase tracking-widest mb-3">
                Funding Distribution — Pie Charts
              </h2>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                <FundingChart profile={RGV_HIE_FY2023} />
                <FundingChart profile={NATIONAL_AVERAGE_FY2023} />
              </div>
            </div>

            {/* Source detail cards */}
            <div>
              <h2 className="text-xs font-semibold text-slate-500 uppercase tracking-widest mb-3">
                Source Deep-Dive — RGV HIE
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3">
                {rgv.sources.map((src, i) => {
                  const colors = ['#00b4d8','#264d91','#7c3aed','#10b981','#f59e0b','#ef4444'];
                  const color = colors[i % colors.length];
                  return (
                    <div key={src.source}
                      className="bg-[#0f2040] border border-[#1e3a6e]/50 rounded-xl p-4
                                 hover:border-[#00b4d8]/30 transition-all duration-200">
                      <div className="flex items-center gap-2 mb-3">
                        <div className="w-3 h-3 rounded-full shrink-0" style={{ backgroundColor: color }} />
                        <p className="text-white text-sm font-semibold truncate">{src.source}</p>
                      </div>
                      <div className="flex items-end justify-between mb-3">
                        <div>
                          <p className="text-2xl font-bold" style={{ color }}>
                            ${src.amountK.toLocaleString()}K
                          </p>
                          <p className="text-slate-500 text-xs">{src.percentage}% of budget</p>
                        </div>
                        <div className="text-right">
                          <p className={`text-sm font-semibold ${src.yoyChange >= 0 ? 'text-emerald-400' : 'text-red-400'}`}>
                            {src.yoyChange >= 0 ? '↑' : '↓'} {Math.abs(src.yoyChange)}%
                          </p>
                          <p className="text-slate-600 text-xs">YoY</p>
                        </div>
                      </div>
                      {/* Mini bar */}
                      <div className="w-full h-1.5 bg-[#0a1628] rounded-full overflow-hidden mb-3">
                        <div
                          className="h-full rounded-full transition-all"
                          style={{ width: `${src.percentage}%`, backgroundColor: color }}
                        />
                      </div>
                      <p className="text-slate-500 text-[11px] leading-relaxed">{src.notes}</p>
                      <div className="mt-2">
                        <span className={`text-[10px] px-2 py-0.5 rounded-full font-medium
                          ${src.dataConfidence === 'verified' ? 'bg-emerald-500/15 text-emerald-400' :
                            src.dataConfidence === 'estimated' ? 'bg-amber-500/15 text-amber-400' :
                            'bg-slate-500/15 text-slate-400'}`}>
                          {src.dataConfidence}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Table */}
            <div>
              <h2 className="text-xs font-semibold text-slate-500 uppercase tracking-widest mb-3">
                Comparison Table
              </h2>
              <DataTable rows={COMPARISON_TABLE} />
            </div>
          </div>
        </main>
      </div>
    </AuthGuard>
  );
}
