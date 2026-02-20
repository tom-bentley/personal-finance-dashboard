"use client";

import { useState, useEffect } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
  Cell,
} from "recharts";

const data = [
  { day: "Mon", amount: 45 },
  { day: "Tue", amount: 120 },
  { day: "Wed", amount: 89 },
  { day: "Thu", amount: 156 },
  { day: "Fri", amount: 210 },
  { day: "Sat", amount: 78 },
  { day: "Sun", amount: 45 },
];

const maxDay = data.reduce((max, d) => (d.amount > max.amount ? d : max), data[0]).day;

export default function SpendingChart() {
  const [isDark, setIsDark] = useState(true);

  useEffect(() => {
    const update = () => setIsDark(document.documentElement.classList.contains("dark"));
    update();
    const obs = new MutationObserver(update);
    obs.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    return () => obs.disconnect();
  }, []);

  const gridColor = isDark ? "#1A1A1A" : "#E4E4E4";
  const axisColor = isDark ? "#6e6e6e" : "#888888";
  const barInactiveColor = isDark ? "#2A2A2A" : "#DDDDDD";

  return (
    <div className="flex flex-1 flex-col gap-6 bg-[var(--bg-surface)] p-6">
      {/* Header */}
      <div className="flex w-full items-center justify-between">
        <span className="font-ui text-base font-semibold text-[var(--text-primary)]">Weekly Spending</span>
        <button className="font-mono text-[11px] font-medium text-[var(--lime)]">
          View All
        </button>
      </div>

      {/* Chart fills all remaining height of the card */}
      <div className="flex-1" style={{ minHeight: 0 }}>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} barSize={56} margin={{ top: 4, right: 4, left: -16, bottom: 0 }}>
            <CartesianGrid vertical={false} stroke={gridColor} strokeDasharray="3 3" />
            <XAxis
              dataKey="day"
              tick={{ fontFamily: "JetBrains Mono", fontSize: 12, fill: axisColor }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              tick={{ fontFamily: "JetBrains Mono", fontSize: 12, fill: axisColor }}
              axisLine={false}
              tickLine={false}
              tickFormatter={(v) => `$${v}`}
            />
            <Bar dataKey="amount" radius={[3, 3, 0, 0]}>
              {data.map((entry) => (
                <Cell
                  key={entry.day}
                  fill={entry.day === maxDay ? "var(--lime)" : barInactiveColor}
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
