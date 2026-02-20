import { ChevronRight } from "lucide-react";
import { Badge } from "@/components/lightswind/badge";

interface InsightItem {
  dotColor: string;
  title: string;
  meta: string;
  status: string;
  statusColor: string;
  statusHex: string;
}

const insights: InsightItem[] = [
  {
    dotColor: "var(--lime)",
    title: "Spending below budget",
    meta: "Groceries category, -12% vs last month",
    status: "Done",
    statusColor: "var(--lime)",
    statusHex: "#BFFF00",
  },
  {
    dotColor: "var(--blue-info)",
    title: "New savings opportunity",
    meta: "Switch to high-yield account",
    status: "New",
    statusColor: "var(--blue-info)",
    statusHex: "#3B82F6",
  },
  {
    dotColor: "var(--amber-warning)",
    title: "Bill due in 3 days",
    meta: "Internet — $89.00",
    status: "Pending",
    statusColor: "var(--amber-warning)",
    statusHex: "#F59E0B",
  },
  {
    dotColor: "var(--lime)",
    title: "Investment rebalanced",
    meta: "Portfolio optimized by AI",
    status: "Done",
    statusColor: "var(--lime)",
    statusHex: "#BFFF00",
  },
];

export default function AIInsights() {
  return (
    <div className="flex w-[360px] shrink-0 flex-col gap-6 bg-[var(--bg-surface)] p-6">
      {/* Header */}
      <div className="flex w-full items-center justify-between">
        <span className="font-ui text-base font-semibold text-[var(--text-primary)]">
          AI Insights
        </span>
        <button className="font-mono text-[11px] font-medium text-[var(--lime)] transition-opacity hover:opacity-70">
          View All
        </button>
      </div>

      {/* Items */}
      <div className="flex flex-col">
        {insights.map((item, i) => (
          <div
            key={item.title}
            className={`flex w-full items-center gap-3.5 py-3.5 ${
              i < insights.length - 1
                ? "border-b border-[var(--bg-border)]"
                : ""
            }`}
          >
            <div
              className="h-1.5 w-1.5 shrink-0 rounded-sm"
              style={{ backgroundColor: item.dotColor }}
            />
            <div className="flex flex-1 flex-col gap-1">
              <span className="font-mono text-[13px] font-medium text-[var(--text-primary)]">
                {item.title}
              </span>
              <span className="font-mono text-xs font-normal text-[var(--text-tertiary)]">
                {item.meta}
              </span>
            </div>
            <Badge
              shape="square"
              className="!rounded-none border-transparent font-mono !text-[10px] !font-medium !px-1.5 !py-0.5"
              style={{
                color: item.statusColor,
                backgroundColor: `${item.statusHex}1A`,
              }}
            >
              {item.status}
            </Badge>
          </div>
        ))}
      </div>

      {/* Pagination */}
      <div className="flex w-full items-center justify-center gap-1">
        {[1, 2, 3].map((n) => (
          <div
            key={n}
            className={`flex h-7 w-7 items-center justify-center font-mono text-[11px] ${
              n === 1
                ? "bg-[var(--lime)] font-semibold text-black"
                : "font-normal text-[var(--text-tertiary)]"
            }`}
          >
            {n}
          </div>
        ))}
        <div className="flex h-7 w-7 items-center justify-center">
          <ChevronRight size={14} className="text-[var(--text-tertiary)]" />
        </div>
      </div>
    </div>
  );
}
