'use client';

import { useEffect, useState } from 'react';
import AuthGuard from '@/components/AuthGuard';
import Sidebar from '@/components/Sidebar';
import { ExternalLink } from 'lucide-react';

interface Metric {
  id: number;
  category: string;
  metric_key: string;
  value_text: string | null;
  value_num: number | null;
  fiscal_year: number | null;
  org: string | null;
  label: string;
  unit: string;
  source_name: string | null;
  source_url: string | null;
  confidence: string;
  is_projected: boolean;
  notes: string | null;
}

const CATEGORY_CONFIG: Record<string, { label: string; color: string; emoji: string }> = {
  onc_budget:   { label: 'ONC Budget',               color: '#00b4d8', emoji: '🏛️' },
  tefca:        { label: 'TEFCA / QHINs',             color: '#7c3aed', emoji: '🔗' },
  hio_survey:   { label: '2025 HIO National Survey',  color: '#10b981', emoji: '📊' },
  texas_hie:    { label: 'Texas HIE / THSA',          color: '#f59e0b', emoji: '⭐' },
  rgv_hie:      { label: 'RGV HIE (CCE)',             color: '#ef4444', emoji: '📍' },
  market:       { label: 'US HIE Market',             color: '#06b6d4', emoji: '📈' },
  medicaid_hit: { label: 'CMS / Medicaid HIT',        color: '#8b5cf6', emoji: '💊' },
};

function formatValue(m: Metric): string {
  if (m.value_text) return m.value_text;
  if (m.value_num === null) return '—';
  switch (m.unit) {
    case 'usd_m':  return `$${m.value_num.toLocaleString()}M`;
    case 'usd_k':  return `$${m.value_num.toLocaleString()}K`;
    case 'usd_b':  return `$${m.value_num.toFixed(2)}B`;
    case 'pct':    return `${m.value_num}%`;
    case 'count':  return m.value_num.toLocaleString();
    default:       return String(m.value_num);
  }
}

function ConfidenceBadge({ level }: { level: string }) {
  const map: Record<string, string> = {
    verified:  'bg-emerald-500/15 text-emerald-400',
    estimated: 'bg-amber-500/15 text-amber-400',
    projected: 'bg-slate-500/15 text-slate-400',
  };
  return (
    <span className={`text-[10px] px-2 py-0.5 rounded-full font-medium ${map[level] ?? map.estimated}`}>
      {level}
    </span>
  );
}

export default function BenchmarksPage() {
  const [metrics, setMetrics] = useState<Metric[]>([]);
  const [loading, setLoading] = useState(true);
  const [dataSource, setDataSource] = useState<'supabase' | 'static' | 'empty' | null>(null);

  useEffect(() => {
    fetch('/api/metrics')
      .then((r) => r.json())
      .then((d) => {
        setMetrics(d.metrics ?? []);
        setDataSource(d.source);
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const grouped = metrics.reduce<Record<string, Metric[]>>((acc, m) => {
    (acc[m.category] ??= []).push(m);
    return acc;
  }, {});

  const categories = Object.keys(CATEGORY_CONFIG).filter((c) => grouped[c]?.length);

  return (
    <AuthGuard>
      <div className="flex h-screen overflow-hidden bg-[#0a1628]">
        <Sidebar />
        <main className="flex-1 overflow-y-auto">

          {/* Header */}
          <div className="sticky top-0 z-10 bg-[#0a1628]/90 backdrop-blur-md border-b border-[#1e3a6e]/50 px-6 py-4">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-lg font-bold text-white">2024 / 2025 Benchmarks</h1>
                <p className="text-slate-500 text-xs mt-0.5">
                  Latest national data — ONC · TEFCA · HIO Survey · THSA · CMS · US HIE Market
                </p>
              </div>
              <div className="flex items-center gap-2">
                {dataSource && (
                  <span className={`flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-lg border ${
                    dataSource === 'supabase'
                      ? 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20'
                      : dataSource === 'empty'
                        ? 'text-amber-400 bg-amber-500/10 border-amber-500/20'
                        : 'text-amber-400 bg-amber-500/10 border-amber-500/20'
                  }`}>
                    <span className="w-1.5 h-1.5 rounded-full bg-current animate-pulse" />
                    {dataSource === 'supabase'
                      ? 'Live Database'
                      : dataSource === 'empty'
                        ? 'Connected — No Data'
                        : 'Static Fallback'}
                  </span>
                )}
              </div>
            </div>
          </div>

          <div className="px-6 py-6 space-y-8 max-w-[1400px]">

            {loading && (
              <div className="flex items-center justify-center py-20">
                <div className="animate-spin w-6 h-6 border-2 border-[#00b4d8] border-t-transparent rounded-full" />
              </div>
            )}

            {!loading && categories.length === 0 && (
              <div className="bg-amber-500/10 border border-amber-500/30 rounded-xl p-6 text-center">
                <p className="text-amber-400 font-medium mb-1">
                  {dataSource === 'empty' ? 'Database connected — no benchmark data yet' : 'Database not connected'}
                </p>
                <p className="text-slate-500 text-sm">
                  {dataSource === 'empty' ? (
                    <>
                      Run the seed script:{' '}
                      <code className="text-slate-300 bg-[#0f2040] px-1 rounded">npm run seed</code>
                      {' '}(or paste <code className="text-slate-300 bg-[#0f2040] px-1 rounded">supabase/seed.sql</code> in the Supabase SQL Editor).
                    </>
                  ) : (
                    <>
                      Add <code className="text-slate-300 bg-[#0f2040] px-1 rounded">NEXT_PUBLIC_SUPABASE_URL</code> and{' '}
                      <code className="text-slate-300 bg-[#0f2040] px-1 rounded">NEXT_PUBLIC_SUPABASE_ANON_KEY</code> to{' '}
                      <code className="text-slate-300 bg-[#0f2040] px-1 rounded">.env.local</code>, then run{' '}
                      <code className="text-slate-300 bg-[#0f2040] px-1 rounded">npm run seed</code>.
                    </>
                  )}
                </p>
              </div>
            )}

            {!loading && categories.map((cat) => {
              const cfg = CATEGORY_CONFIG[cat];
              const rows = grouped[cat];
              return (
                <section key={cat}>
                  <div className="flex items-center gap-2 mb-3">
                    <span className="text-base">{cfg.emoji}</span>
                    <h2 className="text-xs font-semibold uppercase tracking-widest" style={{ color: cfg.color }}>
                      {cfg.label}
                    </h2>
                    <span className="text-slate-600 text-xs">{rows.length} metrics</span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3">
                    {rows.map((m) => (
                      <div
                        key={m.id}
                        className="bg-[#0f2040] border border-[#1e3a6e]/50 rounded-xl p-4
                                   hover:border-opacity-60 transition-all duration-200"
                        style={{ borderColor: `${cfg.color}25` }}
                      >
                        <p className="text-slate-400 text-[11px] uppercase tracking-wider mb-1">
                          {m.fiscal_year ? `FY${m.fiscal_year}` : ''}
                          {m.is_projected ? ' · projected' : ''}
                        </p>
                        <p className="text-white text-sm font-medium mb-2 leading-snug">{m.label}</p>
                        <p className="font-bold text-xl mb-2" style={{ color: cfg.color }}>
                          {formatValue(m)}
                        </p>
                        {m.notes && (
                          <p className="text-slate-500 text-[11px] leading-relaxed mb-2">{m.notes}</p>
                        )}
                        <div className="flex items-center justify-between flex-wrap gap-2 mt-1">
                          <ConfidenceBadge level={m.confidence} />
                          {m.source_name && (
                            <div className="flex items-center gap-1 min-w-0">
                              {m.source_url ? (
                                <a
                                  href={m.source_url}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="text-[10px] text-[#00b4d8] hover:underline flex items-center gap-0.5 truncate max-w-[180px]"
                                >
                                  <ExternalLink className="w-2.5 h-2.5 shrink-0" />
                                  <span className="truncate">{m.source_name}</span>
                                </a>
                              ) : (
                                <span className="text-[10px] text-slate-600 truncate max-w-[180px]">{m.source_name}</span>
                              )}
                            </div>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </section>
              );
            })}

            {/* Footer */}
            <div className="border-t border-[#1e3a6e]/50 pt-4 pb-2">
              <p className="text-slate-700 text-[11px]">
                Research conducted May 2026. Sources: ONC/ASTP (healthit.gov), Texas HHSC (hhs.texas.gov),
                THSA (thsa.org), Civitas for Health / ASTP / UCSF (2025 National HIO Survey),
                Federal Register, CMS, Mordor Intelligence. Internal use only.
              </p>
            </div>
          </div>
        </main>
      </div>
    </AuthGuard>
  );
}
