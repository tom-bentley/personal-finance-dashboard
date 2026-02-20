"use client";

import { useState, useEffect } from "react";
import { Plus, Zap } from "lucide-react";
import { ShinyText } from "@/components/lightswind/shiny-text";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
  Cell,
} from "recharts";

const platinumSpending = [
  { month: "Sep", amount: 2100 },
  { month: "Oct", amount: 1850 },
  { month: "Nov", amount: 2400 },
  { month: "Dec", amount: 2900 },
  { month: "Jan", amount: 2200 },
  { month: "Feb", amount: 2444 },
];

const rewardsSpending = [
  { month: "Sep", amount: 750 },
  { month: "Oct", amount: 640 },
  { month: "Nov", amount: 820 },
  { month: "Dec", amount: 980 },
  { month: "Jan", amount: 810 },
  { month: "Feb", amount: 900 },
];

const cards = [
  {
    name: "FINAI PLATINUM",
    number: "6392 •••• •••• 3301",
    holder: "JOHN DOE",
    expiry: "09/28",
    bg: "#1A1A1A",
    accentColor: "var(--lime)",
    accentHex: "#BFFF00",
    chipColor: "#C0A060",
    stats: [
      { label: "Credit Limit", value: "$25,000", valueColor: "var(--text-primary)" },
      { label: "Available Credit", value: "$22,445", valueColor: "var(--lime)" },
      { label: "Current Balance", value: "-$2,444", valueColor: "var(--red-error)" },
      { label: "Cashback Earned", value: "$250.45", valueColor: "var(--lime)" },
    ],
    spendingData: platinumSpending,
  },
  {
    name: "FINAI REWARDS",
    number: "5678 •••• •••• 9912",
    holder: "JOHN DOE",
    expiry: "05/27",
    bg: "#0D0D0D",
    accentColor: "var(--blue-info)",
    accentHex: "#3B82F6",
    chipColor: "#5A5A5A",
    stats: [
      { label: "Credit Limit", value: "$15,000", valueColor: "var(--text-primary)" },
      { label: "Available Credit", value: "$14,100", valueColor: "var(--blue-info)" },
      { label: "Current Balance", value: "-$900", valueColor: "var(--red-error)" },
      { label: "Points Earned", value: "12,000 pts", valueColor: "var(--blue-info)" },
    ],
    spendingData: rewardsSpending,
  },
];


export default function CardsPage() {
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
  const inactiveBarColor = isDark ? "#2A2A2A" : "#DDDDDD";

  return (
    <div className="flex flex-1 flex-col gap-8 px-12 py-8">
        {/* Header */}
        <div className="flex w-full items-center justify-between">
          <div className="flex flex-col gap-1.5">
            <ShinyText
              size="4xl"
              weight="semibold"
              baseColor="var(--text-primary)"
              shineColor="var(--lime)"
              speed={5}
              intensity={0.85}
              className="font-ui"
            >
              Cards
            </ShinyText>
            <p className="font-mono text-[13px] text-[var(--text-tertiary)]">
              Manage your physical cards and spending limits
            </p>
          </div>
          <button className="flex items-center gap-2 bg-[var(--lime)] px-4 py-2.5 transition-opacity hover:opacity-90">
            <Plus size={14} className="text-black" />
            <span className="font-mono text-xs font-semibold text-black">Request Card</span>
          </button>
        </div>

        {/* Cards */}
        <div className="flex gap-6">
          {cards.map((card) => (
            <div key={card.name} className="flex flex-1 flex-col gap-6">
              {/* Physical Card Mockup */}
              <div
                className="relative flex flex-col justify-between p-6 border border-[var(--bg-border)]"
                style={{ backgroundColor: card.bg, height: "200px" }}
              >
                {/* Top row */}
                <div className="flex items-start justify-between">
                  <span className="font-ui text-sm font-semibold tracking-[2px] text-white">
                    {card.name}
                  </span>
                  <div className="h-5 w-5 rotate-45" style={{ backgroundColor: card.accentColor }} />
                </div>

                {/* Card number */}
                <div>
                  <span className="font-mono text-lg tracking-widest text-white">{card.number}</span>
                </div>

                {/* Bottom row */}
                <div className="flex items-end justify-between">
                  <div className="flex flex-col gap-0.5">
                    <span className="font-mono text-[10px] text-[var(--text-muted)]">{card.holder}</span>
                    <span className="font-mono text-xs text-white">{card.expiry}</span>
                  </div>
                  <div className="h-8 w-10 rounded" style={{ backgroundColor: card.chipColor }} />
                </div>

                {/* Accent bottom border */}
                <div
                  className="absolute bottom-0 left-0 h-0.5 w-full"
                  style={{ backgroundColor: card.accentColor }}
                />

              </div>

              {/* Card Stats */}
              <div className="flex flex-col bg-[var(--bg-surface)]">
                {card.stats.map((stat, i) => (
                  <div
                    key={stat.label}
                    className={`flex items-center justify-between px-6 py-4 transition-colors hover:bg-[rgba(255,255,255,0.02)] ${
                      i < card.stats.length - 1 ? "border-b border-[var(--bg-border)]" : ""
                    }`}
                  >
                    <span className="font-mono text-[13px] text-[var(--text-tertiary)]">
                      {stat.label}
                    </span>
                    <span className="font-mono text-[13px] font-semibold" style={{ color: stat.valueColor }}>
                      {stat.value}
                    </span>
                  </div>
                ))}
              </div>

              {/* Monthly Spending Chart */}
              <div className="flex flex-col gap-4 bg-[var(--bg-surface)] p-5">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Zap size={12} style={{ color: card.accentHex }} />
                    <span className="font-ui text-sm font-semibold text-[var(--text-primary)]">Monthly Spending</span>
                  </div>
                  <span className="font-mono text-[11px] text-[var(--text-tertiary)]">Last 6 months</span>
                </div>
                <ResponsiveContainer width="100%" height={100}>
                  <BarChart
                    data={card.spendingData}
                    barSize={32}
                    margin={{ top: 4, right: 0, left: -24, bottom: 0 }}
                  >
                    <CartesianGrid vertical={false} stroke={gridColor} strokeDasharray="3 3" />
                    <XAxis
                      dataKey="month"
                      tick={{ fontFamily: "JetBrains Mono", fontSize: 12, fill: axisColor }}
                      axisLine={false}
                      tickLine={false}
                    />
                    <YAxis
                      tick={{ fontFamily: "JetBrains Mono", fontSize: 12, fill: axisColor }}
                      axisLine={false}
                      tickLine={false}
                      tickFormatter={(v) => `$${v / 1000}k`}
                    />
                    <Bar dataKey="amount" radius={[2, 2, 0, 0]}>
                      {card.spendingData.map((entry, idx) => (
                        <Cell
                          key={`${entry.month}-${idx}`}
                          fill={
                            idx === card.spendingData.length - 1
                              ? card.accentHex
                              : inactiveBarColor
                          }
                        />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          ))}
        </div>
      </div>
  );
}
