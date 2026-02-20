"use client";

import { useState, useEffect } from "react";
import { Plus, TrendingDown } from "lucide-react";
import { CountUp } from "@/components/lightswind/count-up";
import { ShinyText } from "@/components/lightswind/shiny-text";
import { Badge } from "@/components/lightswind/badge";
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
} from "recharts";

const summaryStats = [
  { label: "Total Budgeted", numericValue: 3650, prefix: "$", valueColor: "var(--text-primary)", beamColor: "#BFFF00", note: null, noteColor: null },
  { label: "Total Spent", numericValue: 2694, prefix: "$", valueColor: "var(--amber-warning)", beamColor: "#F59E0B", note: "73.8% of budget", noteColor: "var(--amber-warning)" },
  { label: "Remaining", numericValue: 956, prefix: "$", valueColor: "var(--lime)", beamColor: "#BFFF00", note: "26.2% left", noteColor: "var(--lime)" },
];

const budgetCategories = [
  {
    label: "Housing",
    spentNum: 1800,
    budgetNum: 2000,
    spent: "$1,800",
    budget: "$2,000",
    pct: 90,
    barColor: "var(--lime)",
    hexColor: "#BFFF00",
    note: "90% used — $200 remaining",
    status: "warning",
  },
  {
    label: "Food & Dining",
    spentNum: 432,
    budgetNum: 600,
    spent: "$432",
    budget: "$600",
    pct: 72,
    barColor: "var(--lime)",
    hexColor: "#BFFF00",
    note: "72% used — $168 remaining",
    status: "ok",
  },
  {
    label: "Transportation",
    spentNum: 187,
    budgetNum: 300,
    spent: "$187",
    budget: "$300",
    pct: 62,
    barColor: "var(--blue-info)",
    hexColor: "#3B82F6",
    note: "62% used — $113 remaining",
    status: "ok",
  },
  {
    label: "Shopping",
    spentNum: 312,
    budgetNum: 400,
    spent: "$312",
    budget: "$400",
    pct: 78,
    barColor: "var(--amber-warning)",
    hexColor: "#F59E0B",
    note: "78% used — $88 remaining",
    status: "ok",
  },
];

const pieData = budgetCategories.map((cat) => ({
  name: cat.label,
  value: cat.spentNum,
  color: cat.hexColor,
}));


export default function BudgetsPage() {
  const totalSpent = budgetCategories.reduce((s, c) => s + c.spentNum, 0);
  const [isDark, setIsDark] = useState(true);
  useEffect(() => {
    const update = () => setIsDark(document.documentElement.classList.contains("dark"));
    update();
    const obs = new MutationObserver(update);
    obs.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    return () => obs.disconnect();
  }, []);
  const textPrimaryHex = isDark ? "#FFFFFF" : "#0A0A0A";
  const limeHex = isDark ? "#BFFF00" : "#7CB800";
  const amberHex = isDark ? "#F59E0B" : "#D48000";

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
              Budgets
            </ShinyText>
            <p className="font-mono text-[13px] text-[var(--text-tertiary)]">
              Set limits and track spending by category
            </p>
          </div>
          <button className="flex items-center gap-2 bg-[var(--lime)] px-4 py-2.5 transition-opacity hover:opacity-90">
            <Plus size={14} className="text-black" />
            <span className="font-mono text-xs font-semibold text-black">Create Budget</span>
          </button>
        </div>

        {/* Summary Cards */}
        <div className="flex w-full gap-4">
          {summaryStats.map((s) => (
            <div
              key={s.label}
              className="flex flex-1 flex-col gap-3 border border-[var(--bg-border)] bg-[var(--bg-surface)] p-6 transition-colors hover:bg-[rgba(255,255,255,0.02)]"
            >
              <span className="font-mono text-xs text-[var(--text-tertiary)]">{s.label}</span>
              <CountUp
                value={s.numericValue}
                prefix={s.prefix}
                decimals={0}
                duration={1.6}
                easing="easeOut"
                animationStyle="gentle"
                className="!text-[32px] !font-semibold !justify-start !inline-flex font-ui"
                numberClassName="font-ui !text-[32px] !font-semibold"
                colorScheme="custom"
                customColor={s.valueColor === "var(--text-primary)" ? textPrimaryHex : s.valueColor === "var(--lime)" ? limeHex : amberHex}
              />
              {s.note && (
                <span className="font-mono text-xs" style={{ color: s.noteColor ?? "var(--text-muted)" }}>
                  {s.note}
                </span>
              )}
            </div>
          ))}
        </div>

        {/* Main Content Row */}
        <div className="flex w-full gap-4">
          {/* Budget Categories Table */}
          <div className="flex flex-1 flex-col bg-[var(--bg-surface)]">
            <div className="flex items-center justify-between border-b border-[var(--bg-border)] px-6 py-4">
              <span className="font-ui text-base font-semibold text-[var(--text-primary)]">Budget Categories</span>
              <div className="flex items-center gap-1.5">
                <TrendingDown size={12} className="text-[var(--amber-warning)]" />
                <span className="font-mono text-[11px] text-[var(--amber-warning)]">
                  {Math.round((totalSpent / 3650) * 100)}% of total used
                </span>
              </div>
            </div>

            {budgetCategories.map((cat, i) => (
              <div
                key={cat.label}
                className={`flex flex-col gap-3 px-6 py-5 transition-colors hover:bg-[rgba(255,255,255,0.02)] ${
                  i < budgetCategories.length - 1 ? "border-b border-[var(--bg-border)]" : ""
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="h-1.5 w-1.5 rounded-sm" style={{ backgroundColor: cat.hexColor }} />
                    <span className="font-mono text-[13px] font-medium text-[var(--text-primary)]">{cat.label}</span>
                    {cat.status === "warning" && (
                      <Badge
                        shape="square"
                        className="!rounded-none border-transparent font-mono !text-[10px] !font-medium !px-1.5 !py-0.5"
                        style={{ backgroundColor: "rgba(255,68,68,0.1)", color: "var(--red-error)" }}
                      >
                        NEAR LIMIT
                      </Badge>
                    )}
                  </div>
                  <div className="flex items-center gap-1">
                    <span className="font-mono text-[13px] text-[var(--text-secondary)]">{cat.spent}</span>
                    <span className="font-mono text-[13px] text-[var(--text-muted)]"> / {cat.budget}</span>
                  </div>
                </div>
                <div className="relative h-2 w-full overflow-hidden bg-[var(--bg-border)]">
                  <div
                    className="h-full transition-all duration-700 ease-out"
                    style={{ width: `${cat.pct}%`, backgroundColor: cat.hexColor }}
                  />
                </div>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] text-[var(--text-muted)]">{cat.note}</span>
                  <span
                    className="font-mono text-[11px] font-medium"
                    style={{ color: cat.pct >= 90 ? "var(--red-error)" : cat.pct >= 75 ? "var(--amber-warning)" : "var(--text-muted)" }}
                  >
                    {cat.pct}%
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Pie Chart Panel */}
          <div className="flex w-[280px] shrink-0 flex-col gap-5 bg-[var(--bg-surface)] p-6">
            <span className="font-ui text-base font-semibold text-[var(--text-primary)]">Spending Breakdown</span>

            <ResponsiveContainer width="100%" height={180}>
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={55}
                  outerRadius={80}
                  paddingAngle={3}
                  dataKey="value"
                  strokeWidth={0}
                >
                  {pieData.map((entry) => (
                    <Cell key={entry.name} fill={entry.color} opacity={0.9} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>

            {/* Legend */}
            <div className="flex flex-col gap-3">
              {budgetCategories.map((cat) => (
                <div key={cat.label} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="h-2 w-2 rounded-sm" style={{ backgroundColor: cat.hexColor }} />
                    <span className="font-mono text-[12px] text-[var(--text-secondary)]">{cat.label}</span>
                  </div>
                  <span className="font-mono text-[12px] font-semibold" style={{ color: cat.hexColor }}>
                    {Math.round((cat.spentNum / totalSpent) * 100)}%
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-auto border-t border-[var(--bg-border)] pt-4">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs text-[var(--text-tertiary)]">Total this month</span>
                <span className="font-mono text-xs font-semibold text-[var(--text-primary)]">
                  ${totalSpent.toLocaleString()}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
  );
}
