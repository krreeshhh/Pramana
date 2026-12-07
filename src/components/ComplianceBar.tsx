"use client";

interface ComplianceBarProps {
  activeCaseId: string;
}

export function ComplianceBar({ activeCaseId }: ComplianceBarProps) {
  return (
    <div className="w-full bg-[#18181B] text-white px-6 py-2 flex flex-wrap items-center justify-between gap-2 text-[11px] font-semibold border-b border-white/10">
      <div className="hidden sm:block text-zinc-400">
        Nothing leaves this laptop
      </div>
      <div className="flex items-center gap-2">
        <span className="px-3 py-0.5 rounded-full bg-[#F25C2A] text-white font-extrabold tracking-wide uppercase">
          100% SYNTHETIC DATA — NO REAL VICTIM DATA
        </span>
      </div>
      <div className="font-mono text-zinc-300">
        Active Demo Case: <span className="text-white font-semibold">{activeCaseId}</span>
      </div>
    </div>
  );
}
