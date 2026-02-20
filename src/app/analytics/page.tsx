"use client";

import { useState, useEffect } from "react";
import { Download, TrendingUp } from "lucide-react";
import { CountUp } from "@/components/lightswind/count-up";
import { ShinyText } from "@/components/lightswind/shiny-text";
import { Badge } from "@/components/lightswind/badge";
import {
  ComposedChart,
  Bar,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
  ReferenceLine,
  Area,
  AreaChart,
} from "recharts";

const chartDataByRange: Record<string, { month: string; income: number; expense: number }[]> = {
  "1W": [
    { month: "Mon", income: 420, expense: -180 },
    { month: "Tue", income: 0, expense: -240 },
    { month: "Wed", income: 850, expense: -120 },
    { month: "Thu", income: 0, expense: -310 },
    { month: "Fri", income: 4210, expense: -90 },
    { month: "Sat", income: 0, expense: -450 },
    { month: "Sun", income: 0, expense: -67 },
  ],
  "1M": [
    { month: "Jan 5", income: 1200, expense: -890 },
    { month: "Jan 12", income: 4210, expense: -1200 },
    { month: "Jan 19", income: 850, expense: -760 },
    { month: "Jan 26", income: 2100, expense: -980 },
    { month: "Feb 2", income: 4210, expense: -1100 },
    { month: "Feb 9", income: 750, expense: -650 },
    { month: "Feb 16", income: 4210, expense: -870 },
  ],
  "3M": [
    { month: "Dec", income: 8200, expense: -3800 },
    { month: "Jan", income: 8420, expense: -3500 },
    { month: "Feb", income: 9100, expense: -3847 },
  ],
  "1Y": [
    { month: "Mar", income: 7800, expense: -3200 },
    { month: "Apr", income: 8100, expense: -3400 },
    { month: "May", income: 8300, expense: -3600 },
    { month: "Jun", income: 7900, expense: -3100 },
    { month: "Jul", income: 8500, expense: -3800 },
    { month: "Aug", income: 8200, expense: -3500 },
    { month: "Sep", income: 8600, expense: -3900 },
    { month: "Oct", income: 8400, expense: -3600 },
    { month: "Nov", income: 8700, expense: -3700 },
    { month: "Dec", income: 8200, expense: -3800 },
    { month: "Jan", income: 8420, expense: -3500 },
    { month: "Feb", income: 9100, expense: -3847 },
  ],
};

const netWorthData = [
  { month: "Mar", value: 162050 },
  { month: "Apr", value: 165200 },
  { month: "May", value: 168800 },
  { month: "Jun", value: 167300 },
  { month: "Jul", value: 172100 },
  { month: "Aug", value: 174500 },
  { month: "Sep", value: 177800 },
  { month: "Oct", value: 176200 },
  { month: "Nov", value: 180100 },
  { month: "Dec", value: 179300 },
  { month: "Jan", value: 181900 },
  { month: "Feb", value: 184230 },
];

const metricsData = [
  { label: "Total Income", numericValue: 28420, prefix: "$", decimals: 0, change: "↑1.4%", changeColor: "var(--lime)", changeBg: "rgba(191,255,0,0.1)", note: "vs last month" },
  { label: "Total Expenses", numericValue: 12340, prefix: "$", decimals: 0, change: "↑2.3%", changeColor: "var(--red-error)", changeBg: "rgba(255,68,68,0.1)", note: "vs last month" },
  { label: "Net Savings", numericValue: 16080, prefix: "$", decimals: 0, change: "↑1.5%", changeColor: "var(--lime)", changeBg: "rgba(191,255,0,0.1)", note: "vs last month" },
  { label: "Investment Return", numericValue: 18.2, suffix: "%", decimals: 1, change: "↑1.8%", changeColor: "var(--lime)", changeBg: "rgba(191,255,0,0.1)", note: "this quarter" },
];

const categories = [
  { label: "Housing", spent: 1800, budget: 2000, pct: 90, color: "var(--lime)" },
  { label: "Food & Dining", spent: 432, budget: 600, pct: 72, color: "var(--lime)" },
  { label: "Transport", spent: 187, budget: 300, pct: 62, color: "var(--blue-info)" },
  { label: "Shopping", spent: 312, budget: 400, pct: 78, color: "var(--amber-warning)" },
];

const dateRanges = ["1W", "1M", "3M", "1Y"];


export default function AnalyticsPage() {
  const [activeRange, setActiveRange] = useState("1Y");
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
  const refLineColor = isDark ? "#2A2A2A" : "#CCCCCC";
  const limeHex = isDark ? "#BFFF00" : "#7CB800";
  const redHex = isDark ? "#FF4444" : "#E03838";
  const purpleHex = isDark ? "#8B5CF6" : "#7C3AED";

  // Compute net savings for trendline
  const chartData = chartDataByRange[activeRange].map((d) => ({
    ...d,
    net: d.income + d.expense,
  }));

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
              Analytics
            </ShinyText>
            <p className="font-mono text-[13px] text-[var(--text-tertiary)]">
              Track your income, expenses and investment performance
            </p>
          </div>
          <div className="flex items-center gap-2">
            <div className="flex items-center border border-[var(--bg-border)]">
              {dateRanges.map((r) => (
                <button
                  key={r}
                  onClick={() => setActiveRange(r)}
                  className={`px-3.5 py-2 font-mono text-xs transition-colors ${
                    activeRange === r
                      ? "bg-[var(--lime)] font-semibold text-black"
                      : "font-normal text-[var(--text-tertiary)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  {r}
                </button>
              ))}
            </div>
            <button className="flex items-center gap-1.5 bg-[var(--lime)] px-3.5 py-2 transition-opacity hover:opacity-90">
              <Download size={12} className="text-black" />
              <span className="font-mono text-[11px] font-semibold text-black">Export</span>
            </button>
          </div>
        </div>

        {/* Metric Cards */}
        <div className="flex w-full gap-4">
          {metricsData.map((m) => (
            <div
              key={m.label}
              className="relative flex flex-1 flex-col gap-3 border border-[var(--bg-border)] bg-[var(--bg-surface)] p-6 transition-colors hover:bg-[rgba(255,255,255,0.02)]"
            >
              <span className="font-mono text-xs text-[var(--text-tertiary)]">{m.label}</span>
              <CountUp
                value={m.numericValue}
                prefix={m.prefix ?? ""}
                suffix={m.suffix ?? ""}
                decimals={m.decimals}
                duration={1.6}
                easing="easeOut"
                animationStyle="gentle"
                className="!text-[32px] !font-semibold !text-[var(--text-primary)] !justify-start !inline-flex font-ui"
                numberClassName="font-ui !text-[32px] !font-semibold !text-[var(--text-primary)]"
              />
              <div className="flex items-center gap-1.5">
                <Badge
                  shape="square"
                  className="!rounded-none border-transparent font-mono !text-[10px] !font-semibold !px-1.5 !py-0.5"
                  style={{ color: m.changeColor, backgroundColor: m.changeBg }}
                >
                  {m.change}
                </Badge>
                <span className="font-mono text-xs text-[var(--text-muted)]">{m.note}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Chart Row */}
        <div className="flex w-full gap-4">
          {/* Diverging Bar Chart with Trendline */}
          <div className="flex flex-1 flex-col gap-5 bg-[var(--bg-surface)] p-6">
            <div className="flex w-full items-center justify-between">
              <div className="flex items-center gap-2">
                <TrendingUp size={16} className="text-[var(--lime)]" />
                <span className="font-ui text-base font-semibold text-[var(--text-primary)]">Income vs Expenses</span>
              </div>
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-1.5">
                  <div className="h-2 w-2 bg-[var(--lime)]" />
                  <span className="font-mono text-[11px] text-[var(--text-secondary)]">Income</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <div className="h-2 w-2 bg-[var(--red-error)]" />
                  <span className="font-mono text-[11px] text-[var(--text-secondary)]">Expenses</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <div className="h-0.5 w-4 opacity-80" style={{ borderTop: `2px dashed ${purpleHex}` }} />
                  <span className="font-mono text-[11px] text-[var(--text-secondary)]">Net</span>
                </div>
              </div>
            </div>

            <div className="flex-1" style={{ minHeight: 0 }}>
            <ResponsiveContainer width="100%" height="100%">
              <ComposedChart
                data={chartData}
                stackOffset="sign"
                margin={{ top: 8, right: 0, left: -10, bottom: 0 }}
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
                  tickFormatter={(v) => `$${Math.abs(v / 1000)}k`}
                />
                <ReferenceLine y={0} stroke={refLineColor} strokeWidth={1} />
                <Bar dataKey="income" stackId="a" fill={limeHex} radius={[2, 2, 0, 0]} maxBarSize={36} />
                <Bar dataKey="expense" stackId="a" fill={redHex} radius={[0, 0, 2, 2]} maxBarSize={36} />
                <Line
                  type="monotone"
                  dataKey="net"
                  stroke={purpleHex}
                  strokeWidth={2}
                  dot={false}
                  strokeDasharray="5 3"
                  activeDot={{ r: 3, fill: purpleHex, strokeWidth: 0 }}
                />
              </ComposedChart>
            </ResponsiveContainer>
            </div>
          </div>

          {/* Category Breakdown */}
          <div className="flex w-[300px] shrink-0 flex-col gap-5 bg-[var(--bg-surface)] p-6">
            <div className="flex w-full items-center justify-between">
              <span className="font-ui text-base font-semibold text-[var(--text-primary)]">Category Breakdown</span>
              <span className="font-mono text-[11px] text-[var(--text-tertiary)]">This Month</span>
            </div>
            <div className="flex flex-col gap-5">
              {categories.map((cat) => (
                <div key={cat.label} className="flex flex-col gap-2">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[13px] font-medium text-[var(--text-primary)]">{cat.label}</span>
                    <span className="font-mono text-[11px] text-[var(--text-tertiary)]">
                      ${cat.spent.toLocaleString()} / ${cat.budget.toLocaleString()}
                    </span>
                  </div>
                  <div className="h-1.5 w-full overflow-hidden bg-[var(--bg-border)]">
                    <div
                      className="h-full transition-all duration-700 ease-out"
                      style={{ width: `${cat.pct}%`, backgroundColor: cat.color }}
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10px] text-[var(--text-muted)]">
                      {cat.pct}% used
                    </span>
                    <span
                      className="font-mono text-[10px] font-medium"
                      style={{ color: cat.pct >= 90 ? "var(--red-error)" : "var(--text-muted)" }}
                    >
                      ${(cat.budget - cat.spent).toLocaleString()} left
                    </span>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-auto border-t border-[var(--bg-border)] pt-4">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs text-[var(--text-tertiary)]">Total Spent</span>
                <span className="font-mono text-xs font-semibold text-[var(--amber-warning)]">
                  ${categories.reduce((s, c) => s + c.spent, 0).toLocaleString()}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Net Worth Trend */}
        <div className="flex flex-col gap-5 bg-[var(--bg-surface)] p-6">
          <div className="flex w-full items-center justify-between">
            <span className="font-ui text-base font-semibold text-[var(--text-primary)]">Net Worth Trend</span>
            <div className="flex items-center gap-2">
              <span className="font-mono text-[11px] text-[var(--lime)]">↑ +$22,180</span>
              <span className="font-mono text-[11px] text-[var(--text-muted)]">this year</span>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={120}>
            <AreaChart data={netWorthData} margin={{ top: 4, right: 0, left: -10, bottom: 0 }}>
              <defs>
                <linearGradient id="netWorthGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={limeHex} stopOpacity={0.15} />
                  <stop offset="95%" stopColor={limeHex} stopOpacity={0} />
                </linearGradient>
              </defs>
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
                tickFormatter={(v) => `$${Math.round(v / 1000)}k`}
                domain={["dataMin - 5000", "dataMax + 5000"]}
              />
              <Area
                type="monotone"
                dataKey="value"
                stroke={limeHex}
                strokeWidth={1.5}
                fill="url(#netWorthGrad)"
                dot={false}
                activeDot={{ r: 3, fill: limeHex, strokeWidth: 0 }}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
  );
}
