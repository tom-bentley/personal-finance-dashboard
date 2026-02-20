"use client";

import { useState } from "react";
import { Search, Download, ArrowUpDown } from "lucide-react";
import { Badge } from "@/components/lightswind/badge";

interface Transaction {
  id: string;
  date: string;
  description: string;
  category: string;
  amount: string;
  isIncome: boolean;
  status: "Completed" | "Pending" | "Failed";
}

const transactions: Transaction[] = [
  {
    id: "#4892",
    date: "Feb 18, 2026",
    description: "Whole Foods Market",
    category: "Food",
    amount: "-$124.50",
    isIncome: false,
    status: "Completed",
  },
  {
    id: "#4891",
    date: "Feb 17, 2026",
    description: "Netflix Subscription",
    category: "Entertainment",
    amount: "-$15.99",
    isIncome: false,
    status: "Completed",
  },
  {
    id: "#4890",
    date: "Feb 16, 2026",
    description: "Salary Deposit",
    category: "Income",
    amount: "+$4,210.00",
    isIncome: true,
    status: "Completed",
  },
  {
    id: "#4889",
    date: "Feb 15, 2026",
    description: "Transfer to Savings",
    category: "Transfer",
    amount: "-$1,500.00",
    isIncome: false,
    status: "Pending",
  },
  {
    id: "#4888",
    date: "Feb 14, 2026",
    description: "Amazon Purchase",
    category: "Shopping",
    amount: "-$67.89",
    isIncome: false,
    status: "Failed",
  },
  {
    id: "#4887",
    date: "Feb 13, 2026",
    description: "Gym Membership",
    category: "Health",
    amount: "-$49.99",
    isIncome: false,
    status: "Completed",
  },
  {
    id: "#4886",
    date: "Feb 12, 2026",
    description: "Freelance Payment",
    category: "Income",
    amount: "+$850.00",
    isIncome: true,
    status: "Completed",
  },
];

const statusConfig = {
  Completed: { bg: "rgba(191,255,0,0.1)", color: "var(--lime)", dotHex: "#BFFF00" },
  Pending: { bg: "rgba(245,158,11,0.1)", color: "var(--amber-warning)", dotHex: "#F59E0B" },
  Failed: { bg: "rgba(255,68,68,0.1)", color: "var(--red-error)", dotHex: "#FF4444" },
};

const categoryColors: Record<string, string> = {
  Food: "#F97316",
  Entertainment: "#8B5CF6",
  Income: "#BFFF00",
  Transfer: "#06B6D4",
  Shopping: "#F59E0B",
  Health: "#10B981",
};

export default function TransactionsTable() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("All");

  const filtered = transactions.filter((tx) => {
    const matchesSearch =
      tx.description.toLowerCase().includes(search.toLowerCase()) ||
      tx.id.toLowerCase().includes(search.toLowerCase()) ||
      tx.category.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = statusFilter === "All" || tx.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="flex w-full flex-col gap-5 bg-[var(--bg-surface)] p-6">
      {/* Header */}
      <div className="flex w-full items-center justify-between">
        <span className="font-ui text-base font-semibold text-[var(--text-primary)]">Recent Transactions</span>
        <div className="flex items-center gap-2">
          {/* Status Filter */}
          <div className="flex items-center border border-[var(--bg-border)]">
            {["All", "Completed", "Pending", "Failed"].map((s) => (
              <button
                key={s}
                onClick={() => setStatusFilter(s)}
                className={`px-3 py-1.5 font-mono text-[11px] transition-colors ${
                  statusFilter === s
                    ? "bg-[var(--bg-border)] font-medium text-[var(--text-primary)]"
                    : "text-[var(--text-muted)] hover:text-[var(--text-secondary)]"
                }`}
              >
                {s}
              </button>
            ))}
          </div>

          {/* Search */}
          <div className="flex items-center gap-2 border border-[var(--bg-border)] bg-[var(--bg-border)] px-3 py-1.5">
            <Search size={12} className="text-[var(--text-muted)]" />
            <input
              type="text"
              placeholder="Search..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-28 bg-transparent font-mono text-[11px] text-[var(--text-primary)] outline-none placeholder:text-[var(--text-muted)]"
            />
          </div>

          <button className="flex items-center gap-1.5 bg-[var(--lime)] px-3.5 py-2 transition-opacity hover:opacity-90">
            <Download size={12} className="text-black" />
            <span className="font-mono text-[11px] font-semibold text-black">Export</span>
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="flex w-full flex-col">
        {/* Head Row */}
        <div className="flex w-full border-b border-[var(--bg-border)] py-3">
          <div className="w-[90px]">
            <span className="font-mono text-xs font-medium text-[var(--text-tertiary)]">ID</span>
          </div>
          <div className="w-[130px]">
            <span className="font-mono text-xs font-medium text-[var(--text-tertiary)]">Date</span>
          </div>
          <div className="flex-1">
            <span className="font-mono text-xs font-medium text-[var(--text-tertiary)]">
              Description
            </span>
          </div>
          <div className="w-[110px]">
            <span className="font-mono text-xs font-medium text-[var(--text-tertiary)]">
              Category
            </span>
          </div>
          <div className="w-[120px] flex items-center gap-1">
            <span className="font-mono text-xs font-medium text-[var(--text-tertiary)]">Amount</span>
            <ArrowUpDown size={10} className="text-[var(--text-muted)]" />
          </div>
          <div className="w-[110px]">
            <span className="font-mono text-xs font-medium text-[var(--text-tertiary)]">Status</span>
          </div>
        </div>

        {/* Data Rows */}
        {filtered.length === 0 ? (
          <div className="py-8 text-center font-mono text-[13px] text-[var(--text-muted)]">
            No transactions match your search.
          </div>
        ) : (
          filtered.map((tx, i) => {
            const st = statusConfig[tx.status];
            const catColor = categoryColors[tx.category] ?? "#6e6e6e";
            return (
              <div
                key={tx.id}
                className={`flex w-full items-center py-3.5 transition-colors hover:bg-[rgba(255,255,255,0.02)] ${
                  i < filtered.length - 1 ? "border-b border-[var(--bg-border)]" : ""
                }`}
              >
                <div className="w-[90px]">
                  <span className="font-mono text-[13px] font-medium text-[var(--text-tertiary)]">
                    {tx.id}
                  </span>
                </div>
                <div className="w-[130px]">
                  <span className="font-mono text-[13px] font-normal text-[var(--text-secondary)]">
                    {tx.date}
                  </span>
                </div>
                <div className="flex-1">
                  <span className="font-mono text-[13px] font-normal text-[var(--text-primary)]">
                    {tx.description}
                  </span>
                </div>
                <div className="w-[110px]">
                  <Badge
                    shape="square"
                    className="!rounded-none border-transparent font-mono !text-[11px] !font-medium !px-2 !py-0.5"
                    style={{ color: catColor, backgroundColor: `${catColor}18` }}
                  >
                    {tx.category}
                  </Badge>
                </div>
                <div className="w-[120px]">
                  <span
                    className="font-mono text-[13px] font-semibold"
                    style={{ color: tx.isIncome ? "var(--lime)" : "var(--text-primary)" }}
                  >
                    {tx.amount}
                  </span>
                </div>
                <div className="w-[110px]">
                  <Badge
                    shape="square"
                    withDot={true}
                    dotColor={st.dotHex}
                    className="!rounded-none border-transparent font-mono !text-[11px] !font-medium !px-2 !py-0.5 !gap-1.5"
                    style={{ color: st.color, backgroundColor: st.bg }}
                  >
                    {tx.status}
                  </Badge>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between border-t border-[var(--bg-border)] pt-4">
        <span className="font-mono text-[11px] text-[var(--text-muted)]">
          Showing {filtered.length} of {transactions.length} transactions
        </span>
        <button className="font-mono text-[11px] font-medium text-[var(--lime)] transition-opacity hover:opacity-70">
          View all transactions →
        </button>
      </div>
    </div>
  );
}
