'use client';

import type { KPIMetric } from '@/types/hie';

const ICONS: Record<string, React.ReactNode> = {
  DollarSign: (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8}
        d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  ),
  Landmark: (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8}
        d="M8 14v3m4-3v3m4-3v3M3 21h18M3 10h18M3 7l9-4 9 4M4 10h16v11H4V10z" />
    </svg>
  ),
  TrendingUp: (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8}
        d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
    </svg>
  ),
  Award: (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8}
        d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
    </svg>
  ),
};

const TREND_COLORS = {
  up: 'text-emerald-400',
  down: 'text-amber-400',
  neutral: 'text-slate-400',
};

const TREND_ICONS = {
  up: '↑',
  down: '↓',
  neutral: '→',
};

interface Props {
  metric: KPIMetric;
}

export default function KPICard({ metric }: Props) {
  return (
    <div className="bg-[#0f2040] border border-[#1e3a6e]/50 rounded-2xl p-5
                    hover:border-[#00b4d8]/30 transition-all duration-200 group">
      <div className="flex items-start justify-between mb-4">
        <div className="w-10 h-10 rounded-xl bg-[#00b4d8]/10 border border-[#00b4d8]/20
                        flex items-center justify-center text-[#00b4d8]
                        group-hover:bg-[#00b4d8]/15 transition-colors">
          {ICONS[metric.icon]}
        </div>
        <span className={`text-xs font-semibold ${TREND_COLORS[metric.trend]} flex items-center gap-1`}>
          <span>{TREND_ICONS[metric.trend]}</span>
          <span>{metric.trendValue}</span>
        </span>
      </div>

      <p className="text-3xl font-bold text-white mb-1 tracking-tight">{metric.value}</p>
      <p className="text-sm font-medium text-slate-300">{metric.label}</p>
      <p className="text-xs text-slate-500 mt-0.5">{metric.subtext}</p>
    </div>
  );
}
