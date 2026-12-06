"use client";

import { motion } from "framer-motion";
import { tabTransition } from "@/lib/animations";

export function TimelineTab() {
  return (
    <motion.div
      variants={tabTransition}
      initial="initial"
      animate="animate"
      exit="exit"
      className="flex flex-col gap-4 lg:gap-5"
    >
      <section className="bg-white rounded-[24px] p-5 shadow-soft border border-[#EAECEF] space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h2 className="text-base font-bold text-zinc-900">
              Event Time Order (With Clock Uncertainty Windows)
            </h2>
            <p className="text-xs text-zinc-500">
              When device clocks or CCTV DVRs drift, Pramana shows a time range
              instead of guessing an exact order.
            </p>
          </div>
          <span className="px-3 py-1 rounded-full bg-amber-50 text-amber-800 text-[11px] font-bold self-start sm:self-auto">
            1 Overlapping Window Flagged
          </span>
        </div>

        <div className="space-y-3 text-xs">
          <div className="p-4 rounded-2xl bg-[#F8F9FA] border border-[#EAECEF] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <span className="font-mono font-bold text-zinc-900">
                09:40:00 – 09:40:30 IST
              </span>
              <div className="font-bold text-zinc-800 mt-0.5">
                1. Scammer sends UPI ID in Hinglish chat (chat_export_01.txt)
              </div>
            </div>
            <span className="px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 font-bold text-[11px] self-start">
              Exact Phone Time
            </span>
          </div>

          <div className="p-4 rounded-2xl bg-[#FFF2ED]/60 border border-[#F25C2A]/30 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <span className="font-mono font-bold text-[#F25C2A]">
                09:42:00 – 09:51:30 IST (Overlapping Window)
              </span>
              <div className="font-bold text-zinc-900 mt-0.5">
                2. UPI Transfer Screenshot &amp; Telecom IP Session Overlap
              </div>
              <div className="text-[11px] text-zinc-600">
                Bank server log and TSP IPDR window overlap — flagged for
                officer check rather than forced linear order.
              </div>
            </div>
            <span className="px-2.5 py-1 rounded-full bg-[#F25C2A] text-white font-bold text-[11px] self-start">
              Needs Officer Check
            </span>
          </div>

          <div className="p-4 rounded-2xl bg-[#F8F9FA] border border-[#EAECEF] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <span className="font-mono font-bold text-zinc-900">
                10:11:00 – 10:19:00 IST (DVR Clock Drift ±4 min)
              </span>
              <div className="font-bold text-zinc-800 mt-0.5">
                3. ATM CCTV Clip (atm_cctv_06.mp4)
              </div>
              <div className="text-[11px] text-zinc-500">
                CCTV DVR clock is uncalibrated (±4 min uncertainty interval
                applied).
              </div>
            </div>
            <span className="px-2.5 py-1 rounded-full bg-amber-100 text-amber-800 font-bold text-[11px] self-start">
              DVR Clock Drift
            </span>
          </div>
        </div>
      </section>
    </motion.div>
  );
}
