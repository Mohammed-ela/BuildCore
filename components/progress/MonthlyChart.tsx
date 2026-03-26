"use client";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

interface DataPoint {
  week: string;
  rate: number;
}

interface Props {
  data: DataPoint[];
}

function CustomTooltip({ active, payload, label }: { active?: boolean; payload?: { value: number }[]; label?: string }) {
  if (!active || !payload?.length) return null;
  return (
    <div
      className="rounded-xl px-3 py-2 text-xs"
      style={{ background: "#2a2a2a", border: "1px solid #4a4455", color: "#e5e2e1" }}
    >
      <p className="font-medium mb-0.5">{label}</p>
      <p style={{ color: "#d2bbff" }}>{payload[0]?.value}% de complétion</p>
    </div>
  );
}

export default function MonthlyChart({ data }: Props) {
  return (
    <div
      className="rounded-2xl p-5 flex flex-col gap-4"
      style={{ background: "#201f1f", border: "1px solid #4a4455" }}
    >
      <h3 className="text-sm font-semibold" style={{ fontFamily: "Manrope, sans-serif", color: "#e5e2e1" }}>
        Consistance mensuelle
      </h3>
      <ResponsiveContainer width="100%" height={160}>
        <LineChart data={data} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
          <XAxis
            dataKey="week"
            tick={{ fill: "#958da1", fontSize: 11 }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            domain={[0, 100]}
            tick={{ fill: "#958da1", fontSize: 11 }}
            axisLine={false}
            tickLine={false}
            tickFormatter={(v) => `${v}%`}
          />
          <Tooltip content={<CustomTooltip />} cursor={{ stroke: "#4a4455" }} />
          <Line
            type="monotone"
            dataKey="rate"
            stroke="#d2bbff"
            strokeWidth={2}
            dot={{ fill: "#d2bbff", r: 4, strokeWidth: 0 }}
            activeDot={{ r: 6, fill: "#7c3aed" }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
