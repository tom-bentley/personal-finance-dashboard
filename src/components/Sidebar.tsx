"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  TrendingUp,
  Wallet,
  CreditCard,
  Receipt,
  Settings,
  ChevronDown,
} from "lucide-react";
import { ToggleTheme } from "@/components/lightswind/toggle-theme";

const navItems = [
  { icon: LayoutDashboard, label: "Overview", href: "/" },
  { icon: TrendingUp, label: "Analytics", href: "/analytics" },
  { icon: Wallet, label: "Accounts", href: "/accounts" },
  { icon: CreditCard, label: "Cards", href: "/cards" },
  { icon: Receipt, label: "Budgets", href: "/budgets" },
  { icon: Settings, label: "Settings", href: "/settings" },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="flex h-full w-[240px] shrink-0 flex-col justify-between border-r border-[var(--bg-border)] bg-[var(--bg-page)] px-6 py-8">
      {/* Top */}
      <div className="flex flex-col gap-10">
        {/* Logo */}
        <div className="flex items-center gap-2.5">
          <div className="relative h-7 w-7 rotate-45 bg-[var(--lime)]">
            <div className="absolute left-[7px] top-[7px] h-3.5 w-3.5 bg-[var(--bg-page)]" />
          </div>
          <span className="neon-pulse-text font-ui text-[15px] font-semibold tracking-[3px]">
            FINAI
          </span>
        </div>

        {/* Nav */}
        <nav className="flex flex-col gap-0.5">
          {navItems.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.label}
                href={item.href}
                className={`flex items-center gap-3 px-3.5 py-3 font-mono text-[13px] transition-colors ${
                  active
                    ? "border-l-2 border-[var(--lime)] bg-[var(--bg-surface)] font-medium text-[var(--text-primary)]"
                    : "font-normal text-[var(--text-tertiary)] hover:text-[var(--text-secondary)]"
                }`}
              >
                <item.icon
                  size={16}
                  className={
                    active ? "text-[var(--lime)]" : "text-[var(--text-muted)]"
                  }
                />
                {item.label}
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Bottom */}
      <div className="flex flex-col gap-6">
        {/* AI Upgrade Box */}
        <div className="flex flex-col gap-5 bg-[var(--bg-surface)] p-4">
          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-1.5">
              <div className="h-1.5 w-1.5 rounded-sm bg-[var(--lime)]" />
              <span className="font-ui text-[13px] font-medium text-[var(--text-primary)]">
                AI Insights
              </span>
            </div>
            <p className="font-mono text-xs font-normal leading-[1.6] text-[var(--text-tertiary)]">
              Unlock AI-powered spending predictions and smart savings tips.
            </p>
          </div>
          <button className="flex w-full items-center justify-center bg-[var(--lime)] py-2.5 font-mono text-xs font-semibold text-black transition-opacity hover:opacity-90">
            Upgrade To Pro
          </button>
        </div>

        {/* Account Row */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center bg-[var(--bg-border)] font-mono text-[11px] font-medium text-[var(--text-tertiary)]">
              JD
            </div>
            <div className="flex items-center gap-1">
              <span className="font-mono text-xs font-medium text-[var(--text-primary)]">
                John Doe
              </span>
              <ChevronDown size={14} className="text-[var(--text-muted)]" />
            </div>
          </div>
          <ToggleTheme
            animationType="circle-spread"
            duration={400}
            className="!rounded-none !p-1.5 text-[var(--text-muted)] transition-colors hover:!text-[var(--lime)]"
          />
        </div>
      </div>
    </aside>
  );
}
