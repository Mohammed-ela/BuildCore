"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";

interface DataPoint {
  day: string;
  completed: number;
  total: number;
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
      <p style={{ color: "#4edea3" }}>{payload[0]?.value} habitudes complétées</p>
    </div>
  );
}

export default function WeeklyChart({ data }: Props) {
  return (
    <div
      className="rounded-2xl p-5 flex flex-col gap-4"
      style={{ background: "#201f1f", border: "1px solid #4a4455" }}
    >
      <h3 className="text-sm font-semibold" style={{ fontFamily: "Manrope, sans-serif", color: "#e5e2e1" }}>
        Habitudes — 7 derniers jours
      </h3>
      <ResponsiveContainer width="100%" height={160}>
        <BarChart data={data} barSize={20} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
          <XAxis
            dataKey="day"
            tick={{ fill: "#958da1", fontSize: 11 }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            tick={{ fill: "#958da1", fontSize: 11 }}
            axisLine={false}
            tickLine={false}
            allowDecimals={false}
          />
          <Tooltip content={<CustomTooltip />} cursor={{ fill: "#ffffff08" }} />
          <Bar dataKey="completed" radius={[6, 6, 0, 0]}>
            {data.map((entry, i) => (
              <Cell
                key={i}
                fill={entry.completed === entry.total && entry.total > 0 ? "#4edea3" : "#7c3aed"}
              />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
