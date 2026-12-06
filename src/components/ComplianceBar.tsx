"use client";

import { Plane } from "lucide-react";

interface ComplianceBarProps {
  activeCaseId: string;
}

export function ComplianceBar({ activeCaseId }: ComplianceBarProps) {
  return (
    <div className="w-full bg-[#18181B] text-white px-4 py-1.5 flex flex-wrap items-center justify-between gap-2 text-[11px] font-semibold border-b border-white/10">
      <div className="flex items-center gap-3">
        <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 font-bold">
          <Plane className="w-3.5 h-3.5" />
          AIRPLANE MODE ON • OFFLINE (127.0.0.1)
        </span>
        <span className="hidden sm:inline text-zinc-400">
          Nothing leaves this laptop
        </span>
      </div>
      <div className="flex items-center gap-2">
        <span className="px-2.5 py-0.5 rounded-full bg-[#F25C2A] text-white font-extrabold tracking-wide uppercase">
          100% SYNTHETIC DATA — NO REAL VICTIM DATA
        </span>
        <span className="hidden md:inline font-mono text-zinc-300">
          Active Demo Case: {activeCaseId}
        </span>
      </div>
    </div>
  );
}
