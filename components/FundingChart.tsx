'use client';

import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import type { OrgFundingProfile } from '@/types/hie';

const COLORS = [
  '#00b4d8', // teal
  '#264d91', // navy blue
  '#7c3aed', // purple
  '#10b981', // emerald
  '#f59e0b', // amber
  '#ef4444', // red
  '#8b5cf6', // violet
];

interface Props {
  profile: OrgFundingProfile;
}

const CustomTooltip = ({ active, payload }: any) => {
  if (active && payload && payload.length) {
    const d = payload[0].payload;
    return (
      <div className="bg-[#0f2040] border border-[#1e3a6e] rounded-xl p-3 shadow-xl text-xs">
        <p className="text-white font-semibold mb-1">{d.source}</p>
        <p className="text-[#00b4d8]">${d.amountK.toLocaleString()}K</p>
        <p className="text-slate-400">{d.percentage}% of total</p>
        <p className={`mt-1 font-medium ${d.yoyChange >= 0 ? 'text-emerald-400' : 'text-red-400'}`}>
          {d.yoyChange >= 0 ? '↑' : '↓'} {Math.abs(d.yoyChange)}% YoY
        </p>
        <p className="text-slate-600 mt-1 italic">{d.dataConfidence}</p>
      </div>
    );
  }
  return null;
};

const RADIAN = Math.PI / 180;
const renderCustomLabel = ({ cx, cy, midAngle, innerRadius, outerRadius, percentage }: any) => {
  const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
  const x = cx + radius * Math.cos(-midAngle * RADIAN);
  const y = cy + radius * Math.sin(-midAngle * RADIAN);
  if (percentage < 5) return null;
  return (
    <text x={x} y={y} fill="white" textAnchor="middle" dominantBaseline="central"
      className="text-xs font-semibold" style={{ fontSize: 11, fontWeight: 600 }}>
      {`${percentage}%`}
    </text>
  );
};

export default function FundingChart({ profile }: Props) {
  const data = profile.sources.map((s) => ({ ...s, name: s.source }));
  const totalK = profile.totalBudgetK;

  return (
    <div className="bg-[#0f2040] border border-[#1e3a6e]/50 rounded-2xl p-6">
      <div className="flex items-start justify-between mb-1">
        <div>
          <h3 className="text-white font-semibold text-sm">{profile.orgName}</h3>
          <p className="text-slate-500 text-xs mt-0.5">FY {profile.fiscalYear}</p>
        </div>
        <div className="text-right">
          <p className="text-[#00b4d8] font-bold text-lg">${(totalK / 1000).toFixed(1)}M</p>
          <p className="text-slate-500 text-xs">Total Budget</p>
        </div>
      </div>

      <ResponsiveContainer width="100%" height={280}>
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            innerRadius={60}
            outerRadius={105}
            paddingAngle={2}
            dataKey="amountK"
            labelLine={false}
            label={renderCustomLabel}
          >
            {data.map((_, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip content={<CustomTooltip />} />
          <Legend
            formatter={(value) => (
              <span className="text-slate-300 text-xs">{value}</span>
            )}
            iconType="circle"
            iconSize={8}
          />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}
