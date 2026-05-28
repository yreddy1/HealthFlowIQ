'use client';

import {
  ComposedChart,
  Line,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ReferenceLine,
  ResponsiveContainer,
} from 'recharts';
import type { TrendDataPoint } from '@/types/hie';

interface Props {
  data: TrendDataPoint[];
  mode: 'total' | 'breakdown';
}

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    const isProj = payload[0]?.payload?.isProjected;
    return (
      <div className="bg-[#0f2040] border border-[#1e3a6e] rounded-xl p-3 shadow-xl text-xs min-w-[160px]">
        <div className="flex items-center gap-2 mb-2">
          <span className="text-white font-bold">{label}</span>
          {isProj && (
            <span className="px-1.5 py-0.5 rounded-full bg-amber-500/20 text-amber-400 text-[10px] font-medium">
              Projected
            </span>
          )}
        </div>
        {payload.map((p: any, i: number) => (
          <div key={i} className="flex justify-between gap-4 py-0.5">
            <span style={{ color: p.color }} className="font-medium">{p.name}</span>
            <span className="text-white">${p.value?.toLocaleString()}K</span>
          </div>
        ))}
      </div>
    );
  }
  return null;
};

export default function TrendChart({ data, mode }: Props) {
  return (
    <div className="bg-[#0f2040] border border-[#1e3a6e]/50 rounded-2xl p-6">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-white font-semibold text-sm">
            {mode === 'total' ? 'Total Funding — RGV HIE vs National Average' : 'RGV HIE Funding Breakdown by Source'}
          </h3>
          <p className="text-slate-500 text-xs mt-0.5">
            Historical (2018–2023) + Projections (2024–2030)
          </p>
        </div>
        <div className="flex items-center gap-3 text-xs">
          <span className="flex items-center gap-1.5 text-slate-500">
            <span className="w-6 border-t-2 border-slate-500 border-dashed inline-block" />
            Projected
          </span>
        </div>
      </div>

      <ResponsiveContainer width="100%" height={340}>
        <ComposedChart data={data} margin={{ top: 5, right: 20, left: 10, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#1e3a6e" opacity={0.4} />
          <XAxis
            dataKey="year"
            tick={{ fill: '#64748b', fontSize: 11 }}
            axisLine={{ stroke: '#1e3a6e' }}
            tickLine={false}
          />
          <YAxis
            tick={{ fill: '#64748b', fontSize: 11 }}
            axisLine={{ stroke: '#1e3a6e' }}
            tickLine={false}
            tickFormatter={(v) => `$${(v / 1000).toFixed(1)}M`}
          />
          <Tooltip content={<CustomTooltip />} />
          <Legend
            formatter={(value) => <span className="text-slate-300 text-xs">{value}</span>}
          />
          <ReferenceLine
            x={2023}
            stroke="#00b4d8"
            strokeDasharray="4 4"
            strokeWidth={1.5}
            label={{
              value: '← Historical | Projected →',
              position: 'top',
              fill: '#00b4d8',
              fontSize: 10,
            }}
          />

          {mode === 'total' ? (
            <>
              <Area
                type="monotone"
                dataKey="rgvTotal"
                name="RGV HIE Total"
                stroke="#00b4d8"
                fill="#00b4d8"
                fillOpacity={0.12}
                strokeWidth={2.5}
                dot={(props: any) => {
                  const { cx, cy, payload } = props;
                  return (
                    <circle
                      key={`dot-rgv-${payload.year}`}
                      cx={cx}
                      cy={cy}
                      r={payload.isProjected ? 3 : 4}
                      fill={payload.isProjected ? 'none' : '#00b4d8'}
                      stroke="#00b4d8"
                      strokeWidth={2}
                      strokeDasharray={payload.isProjected ? '3 2' : '0'}
                    />
                  );
                }}
              />
              <Area
                type="monotone"
                dataKey="nationalAvgTotal"
                name="National Average"
                stroke="#264d91"
                fill="#264d91"
                fillOpacity={0.08}
                strokeWidth={2}
                strokeDasharray="6 3"
                dot={false}
              />
            </>
          ) : (
            <>
              <Line type="monotone" dataKey="rgvFederal" name="Federal Grants" stroke="#00b4d8" strokeWidth={2} dot={false} />
              <Line type="monotone" dataKey="rgvState" name="State (HHSC)" stroke="#7c3aed" strokeWidth={2} dot={false} />
              <Line type="monotone" dataKey="rgvMember" name="Member Dues" stroke="#10b981" strokeWidth={2} dot={false} />
              <Line type="monotone" dataKey="rgvPrivate" name="Private/Other" stroke="#f59e0b" strokeWidth={2} dot={false} />
            </>
          )}
        </ComposedChart>
      </ResponsiveContainer>
    </div>
  );
}
