"use client";

import { Landmark, PiggyBank, TrendingUp, CreditCard, Link as LinkIcon, ArrowUpRight, ArrowDownRight } from "lucide-react";
import { CountUp } from "@/components/lightswind/count-up";
import { ShinyText } from "@/components/lightswind/shiny-text";
import {
  AreaChart,
  Area,
  ResponsiveContainer,
} from "recharts";

const accounts = [
  {
    icon: Landmark,
    iconColor: "var(--lime)",
    beamColor: "#BFFF00",
    name: "Chase Bank",
    type: "Checking Account",
    numericBalance: 12450,
    balanceColor: "var(--text-primary)",
    meta: "+$1,234.50 this month",
    metaColor: "var(--lime)",
    positive: true,
    sparkData: [
      { v: 11200 }, { v: 11050 }, { v: 11800 }, { v: 12100 },
      { v: 11900 }, { v: 12300 }, { v: 12450 },
    ],
  },
  {
    icon: PiggyBank,
    iconColor: "var(--lime)",
    beamColor: "#BFFF00",
    name: "Marcus",
    type: "High-Yield Savings",
    numericBalance: 45680,
    balanceColor: "var(--text-primary)",
    meta: "4.75% APY",
    metaColor: "var(--text-tertiary)",
    positive: true,
    sparkData: [
      { v: 43100 }, { v: 43500 }, { v: 44200 }, { v: 44800 },
      { v: 45100 }, { v: 45400 }, { v: 45680 },
    ],
  },
  {
    icon: TrendingUp,
    iconColor: "var(--lime)",
    beamColor: "#BFFF00",
    name: "Fidelity",
    type: "Investment Portfolio",
    numericBalance: 126100,
    balanceColor: "var(--text-primary)",
    meta: "+18.2% YTD",
    metaColor: "var(--lime)",
    positive: true,
    sparkData: [
      { v: 106500 }, { v: 110200 }, { v: 115800 }, { v: 118400 },
      { v: 121000 }, { v: 124300 }, { v: 126100 },
    ],
  },
  {
    icon: CreditCard,
    iconColor: "var(--amber-warning)",
    beamColor: "#FF4444",
    name: "Amex Platinum",
    type: "Credit Card",
    numericBalance: 2340,
    balanceNegative: true,
    balanceColor: "#FF4444",
    meta: "Limit $25,000 · 9.4% used",
    metaColor: "var(--text-muted)",
    positive: false,
    sparkData: [
      { v: 1200 }, { v: 1800 }, { v: 2100 }, { v: 1700 },
      { v: 2400 }, { v: 2100 }, { v: 2340 },
    ],
  },
];

const totalAssets = accounts
  .filter((a) => !a.balanceNegative)
  .reduce((sum, a) => sum + a.numericBalance, 0);

const totalLiabilities = accounts
  .filter((a) => a.balanceNegative)
  .reduce((sum, a) => sum + a.numericBalance, 0);

export default function AccountsPage() {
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
              Accounts
            </ShinyText>
            <p className="font-mono text-[13px] text-[var(--text-tertiary)]">
              Manage and monitor all your linked bank accounts
            </p>
          </div>
          <button className="flex items-center gap-2 bg-[var(--lime)] px-4 py-2.5 transition-opacity hover:opacity-90">
            <LinkIcon size={14} className="text-black" />
            <span className="font-mono text-xs font-semibold text-black">Link Account</span>
          </button>
        </div>

        {/* Portfolio Summary Bar */}
        <div className="flex w-full gap-4">
          <div className="flex flex-1 flex-col gap-2 border border-[var(--bg-border)] bg-[var(--bg-surface)] p-6 transition-colors hover:bg-[rgba(255,255,255,0.02)]">
            <span className="font-mono text-xs text-[var(--text-tertiary)]">Total Assets</span>
            <CountUp
              value={totalAssets}
              prefix="$"
              decimals={0}
              duration={1.8}
              easing="easeOut"
              animationStyle="gentle"
              className="!text-[28px] !font-semibold !text-[var(--text-primary)] !justify-start !inline-flex font-ui"
              numberClassName="font-ui !text-[28px] !font-semibold !text-[var(--text-primary)]"
            />
            <div className="flex items-center gap-1">
              <ArrowUpRight size={12} className="text-[var(--lime)]" />
              <span className="font-mono text-xs text-[var(--lime)]">+12.8% YTD</span>
            </div>
          </div>
          <div className="flex flex-1 flex-col gap-2 border border-[var(--bg-border)] bg-[var(--bg-surface)] p-6 transition-colors hover:bg-[rgba(255,255,255,0.02)]">
            <span className="font-mono text-xs text-[var(--text-tertiary)]">Total Liabilities</span>
            <CountUp
              value={totalLiabilities}
              prefix="-$"
              decimals={0}
              duration={1.8}
              easing="easeOut"
              animationStyle="gentle"
              className="!text-[28px] !font-semibold !justify-start !inline-flex font-ui"
              numberClassName="font-ui !text-[28px] !font-semibold"
              customColor="var(--red-error)"
              colorScheme="custom"
            />
            <div className="flex items-center gap-1">
              <ArrowDownRight size={12} className="text-[var(--red-error)]" />
              <span className="font-mono text-xs text-[var(--red-error)]">9.4% credit used</span>
            </div>
          </div>
          <div className="flex flex-1 flex-col gap-2 border border-[var(--bg-border)] bg-[var(--bg-surface)] p-6 transition-colors hover:bg-[rgba(255,255,255,0.02)]">
            <span className="font-mono text-xs text-[var(--text-tertiary)]">Net Worth</span>
            <CountUp
              value={totalAssets - totalLiabilities}
              prefix="$"
              decimals={0}
              duration={1.8}
              easing="easeOut"
              animationStyle="gentle"
              className="!text-[28px] !font-semibold !text-[var(--text-primary)] !justify-start !inline-flex font-ui"
              numberClassName="font-ui !text-[28px] !font-semibold !text-[var(--text-primary)]"
            />
            <div className="flex items-center gap-1">
              <ArrowUpRight size={12} className="text-[var(--lime)]" />
              <span className="font-mono text-xs text-[var(--lime)]">↑ $22,180 this year</span>
            </div>
          </div>
          <div className="flex flex-1 flex-col gap-2 border border-[var(--bg-border)] bg-[var(--bg-surface)] p-6 transition-colors hover:bg-[rgba(255,255,255,0.02)]">
            <span className="font-mono text-xs text-[var(--text-tertiary)]">Linked Accounts</span>
            <span className="font-ui text-[28px] font-semibold text-[var(--text-primary)]">4</span>
            <span className="font-mono text-xs text-[var(--text-muted)]">
              3 assets · 1 credit
            </span>
          </div>
        </div>

        {/* Account Cards Grid */}
        <div className="grid grid-cols-2 gap-4">
          {accounts.map((acc) => (
            <div
              key={acc.name + acc.type}
              className="flex flex-col gap-5 border border-[var(--bg-border)] bg-[var(--bg-surface)] p-6 transition-all duration-300 hover:border-[rgba(191,255,0,0.15)]"
            >
              {/* Top row */}
              <div className="flex items-start justify-between">
                <div className="flex flex-col gap-1.5">
                  <span className="font-mono text-xs text-[var(--text-tertiary)]">{acc.type}</span>
                  <span className="font-ui text-base font-semibold text-[var(--text-primary)]">{acc.name}</span>
                </div>
                <div className="flex h-10 w-10 items-center justify-center bg-[var(--bg-border)]">
                  <acc.icon size={18} style={{ color: acc.iconColor }} />
                </div>
              </div>

              {/* Balance + Sparkline Row */}
              <div className="flex items-end justify-between gap-4">
                <div className="flex flex-col gap-1.5">
                  <div className="flex items-baseline gap-1">
                    {acc.balanceNegative && (
                      <span className="font-ui text-[28px] font-semibold" style={{ color: acc.balanceColor }}>
                        -
                      </span>
                    )}
                    <CountUp
                      value={acc.numericBalance}
                      prefix={acc.balanceNegative ? "" : "$"}
                      decimals={0}
                      duration={1.6}
                      easing="easeOut"
                      animationStyle="gentle"
                      className="!text-[28px] !font-semibold !justify-start !inline-flex font-ui"
                      numberClassName="font-ui !text-[28px] !font-semibold"
                      customColor={acc.balanceColor.includes("var") ? undefined : acc.balanceColor}
                      colorScheme={acc.balanceNegative ? "custom" : "default"}
                    />
                    {!acc.balanceNegative && (
                      <span className="font-ui text-[28px] font-semibold text-[var(--text-primary)]" style={{ marginLeft: "-4px" }}>
                      </span>
                    )}
                  </div>
                  <span className="font-mono text-xs" style={{ color: acc.metaColor }}>
                    {acc.meta}
                  </span>
                </div>

                {/* Mini Sparkline */}
                <div className="h-10 w-24 shrink-0">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={acc.sparkData} margin={{ top: 2, right: 0, bottom: 2, left: 0 }}>
                      <defs>
                        <linearGradient id={`spark-${acc.name}`} x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor={acc.positive ? "#BFFF00" : "#FF4444"} stopOpacity={0.2} />
                          <stop offset="95%" stopColor={acc.positive ? "#BFFF00" : "#FF4444"} stopOpacity={0} />
                        </linearGradient>
                      </defs>
                      <Area
                        type="monotone"
                        dataKey="v"
                        stroke={acc.positive ? "#BFFF00" : "#FF4444"}
                        strokeWidth={1.5}
                        fill={`url(#spark-${acc.name})`}
                        dot={false}
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>

            </div>
          ))}
        </div>
      </div>
  );
}
