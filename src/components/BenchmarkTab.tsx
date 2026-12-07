"use client";

import { motion } from "framer-motion";
import { tabTransition } from "@/lib/animations";

export function BenchmarkTab() {
  return (
    <motion.div
      variants={tabTransition}
      initial="initial"
      animate="animate"
      exit="exit"
      className="flex flex-col gap-5"
    >
      {/* Scene 1 & 2 Context Banner */}
      <section className="bg-[#18181B] text-white rounded-[24px] p-6 sm:p-7 shadow-soft flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <span className="px-3 py-1 rounded-full bg-[#F25C2A] text-white text-[11px] font-bold">
            Synthetic Test Results (Case PRM-2026-042)
          </span>
          <h2 className="text-xl sm:text-2xl font-bold mt-3">
            Why Existing Workflows Break Before Court
          </h2>
          <p className="text-xs text-zinc-300 mt-1.5 max-w-2xl leading-relaxed">
            Across 85,000+ IT Act cases in Karnataka, only 204 convictions
            (0.23%) were secured—while 24.03 lakh financial-fraud complaints
            overwhelm just 35 forensic labs. Manual triage and brittle
            automation fail before evidence ever reaches a magistrate.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-3 shrink-0">
          <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
            <div className="text-2xl font-extrabold text-[#F25C2A]">0 of 48</div>
            <div className="text-[11px] text-zinc-300 mt-1">
              Genuine Receipts Wrongly Accused
            </div>
          </div>
          <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
            <div className="text-2xl font-extrabold text-sky-400">
              12.8 → 1
            </div>
            <div className="text-[11px] text-zinc-300 mt-1">
              Subscribers After Adding Source Port
            </div>
          </div>
        </div>
      </section>

      {/* Scene 3: Three-Column Comparison */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white rounded-[24px] p-6 shadow-soft border border-[#EAECEF]">
          <span className="text-[11px] font-mono font-semibold text-zinc-500">
            1. Manual Officer
          </span>
          <h3 className="text-base font-bold text-zinc-900 mt-2">
            Zoom, Read 12 Digits, Ctrl+F
          </h3>
          <p className="text-xs text-zinc-600 mt-2 leading-relaxed">
            Cross-checking compressed WhatsApp screenshots against raw bank CSVs
            by eye. Fatigue sets in rapidly and breaks down completely at 60
            receipts vs. 240 ledger rows.
          </p>
        </div>

        <div className="bg-white rounded-[24px] p-6 shadow-soft border border-rose-200">
          <span className="text-[11px] font-mono font-semibold text-rose-600">
            2. Exact-Match OCR Tool
          </span>
          <h3 className="text-base font-bold text-zinc-900 mt-2">
            1-Character Misread = Forged
          </h3>
          <p className="text-xs text-zinc-600 mt-2 leading-relaxed">
            Rigid string matching treats compression artifacts as tampering. A
            single <span className="font-mono font-bold">8</span> misread as{" "}
            <span className="font-mono font-bold">B</span> wrongly accused 10 of
            48 genuine receipts.
          </p>
        </div>

        <div className="bg-white rounded-[24px] p-6 shadow-soft border border-amber-200">
          <span className="text-[11px] font-mono font-semibold text-[#F25C2A]">
            3. Cloud AI Chatbot
          </span>
          <h3 className="text-base font-bold text-zinc-900 mt-2">
            Unsafe Uploads &amp; Hallucinations
          </h3>
          <p className="text-xs text-zinc-600 mt-2 leading-relaxed">
            Uploading victim PII to external servers violates chain-of-custody,
            while ungrounded summaries risk immediate Supreme Court Sept 2026
            admissibility rejection.
          </p>
        </div>
      </section>

      {/* Scene 5: Synthetic Test Metrics Summary Table */}
      <section className="bg-white rounded-[24px] p-6 shadow-soft border border-[#EAECEF]">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
          <h3 className="text-sm font-bold text-zinc-900">
            Synthetic Test Benchmark Numbers (60 Receipts • 240 Ledger Rows)
          </h3>
          <span className="text-[11px] font-mono font-semibold text-zinc-400">
            Offline Deterministic Verification
          </span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 text-xs">
          <div className="p-4 rounded-2xl bg-[#F8F9FA] border border-[#EAECEF]">
            <div className="text-xl font-extrabold text-zinc-900">0 of 48</div>
            <div className="text-[11px] text-zinc-500 mt-1">
              False Accusations (vs 10/48 exact)
            </div>
          </div>
          <div className="p-4 rounded-2xl bg-[#F8F9FA] border border-[#EAECEF]">
            <div className="text-xl font-extrabold text-zinc-900">0 of 12</div>
            <div className="text-[11px] text-zinc-500 mt-1">
              Missed Tampering (100% caught)
            </div>
          </div>
          <div className="p-4 rounded-2xl bg-[#F8F9FA] border border-[#EAECEF]">
            <div className="text-xl font-extrabold text-zinc-900">23.3%</div>
            <div className="text-[11px] text-zinc-500 mt-1">
              Routed to Human Review
            </div>
          </div>
          <div className="p-4 rounded-2xl bg-[#F8F9FA] border border-[#EAECEF]">
            <div className="text-xl font-extrabold text-zinc-900">12.8 → 1</div>
            <div className="text-[11px] text-zinc-500 mt-1">
              CGNAT Narrowing
            </div>
          </div>
        </div>
      </section>
    </motion.div>
  );
}
