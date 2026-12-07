"use client";

interface ComplianceBarProps {
  activeCaseId: string;
}

export function ComplianceBar({ activeCaseId }: ComplianceBarProps) {
  return (
    <div className="w-full bg-[#18181B] text-white px-3 sm:px-6 py-2 flex flex-wrap items-center justify-center sm:justify-between gap-2 text-[10px] sm:text-[11px] font-semibold border-b border-white/10">
      <div className="hidden sm:block font-bold text-white tracking-tight">
        Pramana
      </div>
      <div className="flex items-center gap-2">
        <span className="px-2.5 sm:px-3 py-0.5 rounded-full bg-[#F25C2A] text-white font-extrabold tracking-wide uppercase text-center">
          100% SYNTHETIC DATA — NO REAL VICTIM DATA
        </span>
      </div>
      <div className="font-mono text-zinc-300">
        Case:{" "}
        <span className="text-white font-semibold">{activeCaseId}</span>
      </div>
    </div>
  );
}
