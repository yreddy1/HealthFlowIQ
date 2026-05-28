'use client';

import { useState } from 'react';
import type { ComparisonRow } from '@/lib/data';

type SortKey = keyof ComparisonRow;
type SortDir = 'asc' | 'desc';

interface Props {
  rows: ComparisonRow[];
}

function Badge({ value }: { value: number }) {
  const positive = value > 0;
  const neutral = value === 0;
  return (
    <span
      className={`inline-flex items-center gap-0.5 px-2 py-0.5 rounded-full text-[11px] font-semibold
        ${neutral ? 'bg-slate-700/50 text-slate-400' :
          positive ? 'bg-emerald-500/15 text-emerald-400' : 'bg-red-500/15 text-red-400'}`}
    >
      {neutral ? '—' : positive ? `+${value.toFixed(1)}pp` : `${value.toFixed(1)}pp`}
    </span>
  );
}

function YoY({ value }: { value: number }) {
  if (value === 0) return <span className="text-slate-600 text-xs">—</span>;
  return (
    <span className={`text-xs font-medium ${value > 0 ? 'text-emerald-400' : 'text-red-400'}`}>
      {value > 0 ? '↑' : '↓'} {Math.abs(value).toFixed(1)}%
    </span>
  );
}

export default function DataTable({ rows }: Props) {
  const [sortKey, setSortKey] = useState<SortKey>('rgvPct');
  const [sortDir, setSortDir] = useState<SortDir>('desc');
  const [search, setSearch] = useState('');

  const handleSort = (key: SortKey) => {
    if (sortKey === key) {
      setSortDir(sortDir === 'asc' ? 'desc' : 'asc');
    } else {
      setSortKey(key);
      setSortDir('desc');
    }
  };

  const sorted = [...rows]
    .filter((r) => r.source.toLowerCase().includes(search.toLowerCase()))
    .sort((a, b) => {
      const av = a[sortKey] as number;
      const bv = b[sortKey] as number;
      return sortDir === 'asc' ? av - bv : bv - av;
    });

  const SortIcon = ({ col }: { col: SortKey }) => (
    <span className={`ml-1 text-[10px] ${sortKey === col ? 'text-[#00b4d8]' : 'text-slate-600'}`}>
      {sortKey === col ? (sortDir === 'asc' ? '↑' : '↓') : '↕'}
    </span>
  );

  const Th = ({ col, label }: { col: SortKey; label: string }) => (
    <th
      onClick={() => handleSort(col)}
      className="px-4 py-3 text-left text-[11px] font-semibold text-slate-500 uppercase tracking-wider
                 cursor-pointer hover:text-[#00b4d8] transition-colors select-none whitespace-nowrap"
    >
      {label}<SortIcon col={col} />
    </th>
  );

  return (
    <div className="bg-[#0f2040] border border-[#1e3a6e]/50 rounded-2xl overflow-hidden">
      <div className="flex items-center justify-between px-6 py-4 border-b border-[#1e3a6e]/50">
        <div>
          <h3 className="text-white font-semibold text-sm">Funding Source Comparison</h3>
          <p className="text-slate-500 text-xs mt-0.5">RGV HIE vs National Average · FY 2023</p>
        </div>
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search sources…"
          className="px-3 py-1.5 rounded-lg bg-[#0a1628] border border-[#1e3a6e] text-white text-xs
                     placeholder-slate-600 focus:outline-none focus:ring-1 focus:ring-[#00b4d8] w-44"
        />
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-[#0a1628]/50">
            <tr>
              <Th col="source" label="Funding Source" />
              <Th col="rgvAmountK" label="RGV Amount" />
              <Th col="rgvPct" label="RGV %" />
              <Th col="natAvgPct" label="Nat'l Avg %" />
              <Th col="gap" label="Gap (pp)" />
              <Th col="rgvYoY" label="RGV YoY" />
              <Th col="natYoY" label="Nat'l YoY" />
            </tr>
          </thead>
          <tbody className="divide-y divide-[#1e3a6e]/30">
            {sorted.map((row) => (
              <tr
                key={row.source}
                className="hover:bg-[#00b4d8]/5 transition-colors"
              >
                <td className="px-4 py-3 text-white text-sm font-medium">{row.source}</td>
                <td className="px-4 py-3 text-[#00b4d8] text-sm font-semibold">
                  {row.rgvAmountK === 0 ? (
                    <span className="text-slate-600 text-xs font-normal">~$0</span>
                  ) : (
                    `$${row.rgvAmountK.toLocaleString()}K`
                  )}
                </td>
                <td className="px-4 py-3 text-slate-300 text-sm">{row.rgvPct.toFixed(1)}%</td>
                <td className="px-4 py-3 text-slate-300 text-sm">{row.natAvgPct.toFixed(1)}%</td>
                <td className="px-4 py-3"><Badge value={row.gap} /></td>
                <td className="px-4 py-3"><YoY value={row.rgvYoY} /></td>
                <td className="px-4 py-3"><YoY value={row.natYoY} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="px-6 py-3 border-t border-[#1e3a6e]/50 flex items-center justify-between">
        <p className="text-slate-600 text-xs">
          {sorted.length} source{sorted.length !== 1 ? 's' : ''} · pp = percentage points vs national avg
        </p>
        <p className="text-slate-600 text-xs italic">
          Data confidence: estimated unless otherwise noted
        </p>
      </div>
    </div>
  );
}
