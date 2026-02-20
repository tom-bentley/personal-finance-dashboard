"use client";

import { X } from "lucide-react";
import { Badge } from "@/components/lightswind/badge";

export default function AIBanner() {
  return (
    <div className="flex w-full items-center justify-between border border-[rgba(191,255,0,0.1)] bg-[var(--bg-surface)] px-5 py-3.5">
      <div className="flex items-center gap-4">
        <Badge
          shape="square"
          className="!rounded-none border-transparent bg-[var(--lime)] font-mono !text-[9px] !font-bold text-black !px-2.5 !py-1"
        >
          AI
        </Badge>
        <span className="font-mono text-xs font-normal text-[var(--text-secondary)]">
          Your AI advisor detected 3 savings opportunities this week
        </span>
        <button className="font-mono text-xs font-medium text-[var(--lime)] transition-opacity hover:opacity-70">
          Review Now →
        </button>
      </div>
      <button className="transition-opacity hover:opacity-70">
        <X size={14} className="text-[var(--text-muted)]" />
      </button>
    </div>
  );
}
