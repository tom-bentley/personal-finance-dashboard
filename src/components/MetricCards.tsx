"use client";

import { CountUp } from "@/components/lightswind/count-up";
import { Badge } from "@/components/lightswind/badge";

interface MetricCardProps {
  label: string;
  numericValue: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  changeArrow: string;
  changePct: string;
  changeColor: string;
  accentColor: string;
}

function MetricCard({
  label,
  numericValue,
  prefix = "",
  suffix = "",
  decimals = 0,
  changeArrow,
  changePct,
  changeColor,
  accentColor,
}: MetricCardProps) {
  const isPositive = changeColor === "var(--lime)";
  const badgeBg = isPositive ? "rgba(191,255,0,0.1)" : "rgba(255,68,68,0.1)";

  return (
    <div
      className="relative flex flex-1 flex-col gap-4 bg-[var(--bg-surface)] p-6 transition-all duration-300 hover:bg-[rgba(255,255,255,0.02)]"
      style={{
        borderLeft: `2px solid ${accentColor}`,
        borderTop: "1px solid var(--bg-border)",
        borderRight: "1px solid var(--bg-border)",
        borderBottom: "1px solid var(--bg-border)",
      }}
    >
      <span className="font-mono text-xs font-normal text-[var(--text-tertiary)]">
        {label}
      </span>
      <CountUp
        value={numericValue}
        prefix={prefix}
        suffix={suffix}
        decimals={decimals}
        duration={1.8}
        easing="easeOut"
        animationStyle="gentle"
        className="!justify-start !inline-flex"
        numberClassName="font-ui text-[32px] font-semibold text-[var(--text-primary)]"
      />
      <div className="flex items-center gap-1.5">
        <Badge
          shape="square"
          className="!rounded-none border-transparent font-mono !text-[10px] !font-semibold !px-1.5 !py-0.5"
          style={{ color: changeColor, backgroundColor: badgeBg }}
        >
          {changeArrow} {changePct}
        </Badge>
      </div>
    </div>
  );
}

const metrics = [
  {
    label: "Net Worth",
    numericValue: 184230,
    prefix: "$",
    decimals: 0,
    changeArrow: "↑",
    changePct: "12.5%",
    changeColor: "var(--lime)",
    accentColor: "var(--lime)",
  },
  {
    label: "Monthly Income",
    numericValue: 8420,
    prefix: "$",
    decimals: 0,
    changeArrow: "↑",
    changePct: "8.2%",
    changeColor: "var(--lime)",
    accentColor: "var(--lime)",
  },
  {
    label: "Spending",
    numericValue: 3847,
    prefix: "$",
    decimals: 0,
    changeArrow: "↓",
    changePct: "5.3%",
    changeColor: "var(--red-error)",
    accentColor: "var(--red-error)",
  },
  {
    label: "Savings Rate",
    numericValue: 54.3,
    suffix: "%",
    decimals: 1,
    changeArrow: "↑",
    changePct: "3.1%",
    changeColor: "var(--lime)",
    accentColor: "var(--lime)",
  },
];

export default function MetricCards() {
  return (
    <div className="flex w-full gap-4">
      {metrics.map((m) => (
        <MetricCard key={m.label} {...m} />
      ))}
    </div>
  );
}
