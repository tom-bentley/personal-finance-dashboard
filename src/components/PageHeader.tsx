"use client";

import { Search, Calendar, Plus } from "lucide-react";
import { ShinyText } from "@/components/lightswind/shiny-text";

export default function PageHeader() {
  return (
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
          Personal Finance Dashboard
        </ShinyText>
        <p className="font-mono text-[13px] font-normal text-[var(--text-tertiary)]">
          AI-powered insights for smarter money management
        </p>
      </div>
      <div className="flex items-center gap-2">
        <button className="flex items-center gap-2.5 border border-[var(--bg-border)] px-3.5 py-2.5 transition-colors hover:border-[rgba(191,255,0,0.2)] hover:bg-[rgba(191,255,0,0.03)]">
          <Search size={14} className="text-[var(--text-muted)]" />
          <span className="font-mono text-xs font-normal text-[var(--text-muted)]">
            Search
          </span>
        </button>
        <button className="flex items-center gap-2 border border-[var(--bg-border)] px-3.5 py-2.5 transition-colors hover:border-[rgba(191,255,0,0.2)]">
          <Calendar size={14} className="text-[var(--text-tertiary)]" />
          <span className="font-mono text-xs font-normal text-[var(--text-tertiary)]">
            Feb 2026
          </span>
        </button>
        <button className="flex items-center gap-2 bg-[var(--lime)] px-[18px] py-2.5 transition-opacity hover:opacity-90">
          <Plus size={14} className="text-black" />
          <span className="font-mono text-xs font-semibold text-black">
            Add Goal
          </span>
        </button>
      </div>
    </div>
  );
}
