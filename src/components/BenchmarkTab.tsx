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
      className="flex flex-col gap-4 lg:gap-5"
    >
      {/* Scene 1 & 2 Context Banner */}
      <section className="bg-[#18181B] text-white rounded-[24px] p-5 sm:p-6 shadow-soft flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="px-2.5 py-0.5 rounded-full bg-[#F25C2A] text-white text-[11px] font-bold">
            Synthetic Test Results (Case PRM-2026-042)
          </span>
          <h2 className="text-lg sm:text-xl font-bold mt-2">
            Why Existing Workflows Break Before Court
          </h2>
          <p className="text-xs text-zinc-300 mt-1 max-w-2xl">
            Karnataka registered over <strong>85,000 IT Act cases</strong>{" "}
            (2020–July 2025) with only <strong>204 convictions (0.23%)</strong>
            . Across India, <strong>24.03 lakh</strong> financial-fraud
            complaints hit <strong>35 core forensic labs</strong>. In our
            synthetic test (60 receipts, 240 ledger rows, simulated OCR rules),
            Pramana eliminates false &ldquo;forged&rdquo; flags on genuine
            victims.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-2.5 shrink-0">
          <div className="p-3.5 rounded-2xl bg-white/10 text-center">
            <div className="text-2xl font-extrabold text-[#F25C2A]">0 of 48</div>
            <div className="text-[11px] text-zinc-300 mt-0.5">
              Genuine Receipts Wrongly Accused
            </div>
          </div>
          <div className="p-3.5 rounded-2xl bg-white/10 text-center">
            <div className="text-2xl font-extrabold text-emerald-400">
              12.8 → 1
            </div>
            <div className="text-[11px] text-zinc-300 mt-0.5">
              Subscribers After Adding Source Port
            </div>
          </div>
        </div>
      </section>

      {/* Scene 3: Three-Column Comparison */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white rounded-[24px] p-5 shadow-soft border border-[#EAECEF]">
          <span className="px-2.5 py-0.5 rounded-full bg-zinc-100 text-zinc-700 text-[11px] font-bold">
            1. Manual Officer
          </span>
          <h3 className="text-sm font-bold text-zinc-900 mt-2.5">
            Zoom, Read 12 Digits, Ctrl+F
          </h3>
          <p className="text-xs text-zinc-600 mt-1.5 leading-relaxed">
            Works for one receipt, but breaks down when checking{" "}
            <strong>60 receipts against 240 bank ledger rows</strong> under
            station workload.
          </p>
        </div>

        <div className="bg-white rounded-[24px] p-5 shadow-soft border border-rose-200">
          <span className="px-2.5 py-0.5 rounded-full bg-rose-50 text-rose-700 text-[11px] font-bold">
            2. Exact-Match OCR Tool
          </span>
          <h3 className="text-sm font-bold text-zinc-900 mt-2.5">
            1-Character Misread = &ldquo;Forged&rdquo;
          </h3>
          <p className="text-xs text-zinc-600 mt-1.5 leading-relaxed">
            When <span className="font-mono font-bold">8</span> is misread as{" "}
            <span className="font-mono font-bold">B</span>, exact match fails
            and labels a real receipt fake. In our synthetic test, it{" "}
            <strong>wrongly accused 10 of 48 genuine receipts</strong>.
          </p>
        </div>

        <div className="bg-white rounded-[24px] p-5 shadow-soft border border-amber-200">
          <span className="px-2.5 py-0.5 rounded-full bg-amber-50 text-amber-800 text-[11px] font-bold">
            3. Cloud AI Chatbot
          </span>
          <h3 className="text-sm font-bold text-zinc-900 mt-2.5">
            Unsafe Uploads &amp; Hallucinations
          </h3>
          <p className="text-xs text-zinc-600 mt-1.5 leading-relaxed">
            Officers cannot upload evidence to public cloud AI, and hallucinated
            answers were explicitly rejected by the{" "}
            <strong>Supreme Court in September 2026</strong>.
          </p>
        </div>
      </section>

      {/* Scene 5: Synthetic Test Metrics Summary Table */}
      <section className="bg-white rounded-[24px] p-5 shadow-soft border border-[#EAECEF]">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <h3 className="text-sm font-bold text-zinc-900">
            Synthetic Test Benchmark Numbers (60 Receipts • 240 Ledger Rows)
          </h3>
          <span className="text-[11px] font-semibold text-zinc-500">
            Note: Simulated OCR rules test — repeated on live OCR pipeline at
            finale
          </span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 text-xs">
          <div className="p-3.5 rounded-2xl bg-[#F8F9FA] border border-[#EAECEF]">
            <div className="text-zinc-500">Genuine Receipts Accused</div>
            <div className="text-lg font-extrabold text-emerald-700 mt-1">
              0 of 48{" "}
              <span className="text-xs font-normal text-zinc-500">
                (vs 10/48 exact)
              </span>
            </div>
          </div>
          <div className="p-3.5 rounded-2xl bg-[#F8F9FA] border border-[#EAECEF]">
            <div className="text-zinc-500">Non-Genuine Passed Silently</div>
            <div className="text-lg font-extrabold text-zinc-900 mt-1">
              0 of 12{" "}
              <span className="text-xs font-normal text-zinc-500">
                (100% caught)
              </span>
            </div>
          </div>
          <div className="p-3.5 rounded-2xl bg-[#F8F9FA] border border-[#EAECEF]">
            <div className="text-zinc-500">Routed to Human Review</div>
            <div className="text-lg font-extrabold text-[#F25C2A] mt-1">
              23.3%{" "}
              <span className="text-xs font-normal text-zinc-500">
                (by design)
              </span>
            </div>
          </div>
          <div className="p-3.5 rounded-2xl bg-[#F8F9FA] border border-[#EAECEF]">
            <div className="text-zinc-500">CGNAT Subscriber Narrowing</div>
            <div className="text-lg font-extrabold text-zinc-900 mt-1">
              12.8 → 1{" "}
              <span className="text-xs font-normal text-zinc-500">
                (with source port)
              </span>
            </div>
          </div>
        </div>
      </section>
    </motion.div>
  );
}
