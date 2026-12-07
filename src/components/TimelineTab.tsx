"use client";

import { motion } from "framer-motion";
import { AlertTriangle, Clock, Flag } from "lucide-react";
import { tabTransition } from "@/lib/animations";

export function TimelineTab() {
  return (
    <motion.div
      variants={tabTransition}
      initial="initial"
      animate="animate"
      exit="exit"
      className="flex flex-col gap-5"
    >
      <section className="bg-white rounded-[24px] p-6 md:p-8 shadow-soft border border-[#EAECEF] flex flex-col gap-6">
        {/* Card Header */}
        <div className="flex flex-wrap items-start justify-between gap-4 pb-4 border-b border-[#EAECEF]">
          <div className="max-w-2xl">
            <h2 className="text-lg font-bold text-[#18181B]">
              Event Time Order (With Clock Uncertainty Windows)
            </h2>
            <p className="text-xs text-zinc-500 mt-1">
              When device clocks or CCTV DVRs drift, Pramana shows a time range
              instead of guessing an exact order.
            </p>
          </div>
          <span className="px-3.5 py-1.5 rounded-full bg-[#FFF2ED] text-[#F25C2A] text-xs font-semibold inline-flex items-center gap-1.5 shrink-0">
            <AlertTriangle className="w-3.5 h-3.5" />
            1 Overlapping Window Flagged
          </span>
        </div>

        {/* 3 Stacked Timeline Interval Cards */}
        <div className="flex flex-col gap-4">
          {/* Card 1 */}
          <article className="bg-[#F8F9FA] border border-[#EAECEF] rounded-2xl p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex flex-col gap-1">
              <span className="font-mono text-xs text-zinc-500">
                09:40:00 – 09:40:30 IST
              </span>
              <h3 className="text-sm font-bold text-[#18181B]">
                1. Scammer sends UPI ID in Hinglish chat (chat_export_01.txt)
              </h3>
            </div>
            <span className="inline-flex items-center gap-1.5 bg-sky-100 text-sky-900 rounded-full px-3.5 py-1 font-mono text-[11px] font-semibold self-start md:self-auto shrink-0">
              <span className="w-1.5 h-1.5 rounded-full bg-sky-600" />
              Exact Phone Time
            </span>
          </article>

          {/* Card 2 */}
          <article className="bg-[#FFF2ED]/65 border border-[#F25C2A]/35 rounded-2xl p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-2xs">
            <div className="flex flex-col gap-1 max-w-3xl">
              <span className="font-mono text-xs text-[#F25C2A] font-semibold">
                09:42:00 – 09:51:30 IST (Overlapping Window)
              </span>
              <h3 className="text-sm font-bold text-[#18181B]">
                2. UPI Transfer Screenshot &amp; Telecom IP Session Overlap
              </h3>
              <p className="text-xs text-zinc-600">
                Bank server log and TSP IPDR window overlap — flagged for
                officer check rather than forced linear order.
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 bg-[#F25C2A] text-white rounded-full px-3.5 py-1.5 font-mono text-[11px] font-semibold self-start md:self-auto shrink-0">
              <Flag className="w-3 h-3" />
              Needs Officer Check
            </span>
          </article>

          {/* Card 3 */}
          <article className="bg-[#F8F9FA] border border-[#EAECEF] rounded-2xl p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex flex-col gap-1 max-w-3xl">
              <span className="font-mono text-xs text-zinc-500">
                10:11:00 – 10:19:00 IST (DVR Clock Drift ±4 min)
              </span>
              <h3 className="text-sm font-bold text-[#18181B]">
                3. ATM CCTV Clip (atm_cctv_06.mp4)
              </h3>
              <p className="text-xs text-zinc-500">
                CCTV DVR clock is uncalibrated (±4 min uncertainty interval
                applied).
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 bg-[#FFF2ED] text-[#9A3412] rounded-full px-3.5 py-1 font-mono text-[11px] font-semibold self-start md:self-auto shrink-0">
              <Clock className="w-3 h-3" />
              DVR Clock Drift
            </span>
          </article>
        </div>
      </section>
    </motion.div>
  );
}
