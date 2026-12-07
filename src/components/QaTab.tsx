"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, BadgeCheck, Scale, Search } from "lucide-react";
import { tabTransition } from "@/lib/animations";

interface QaTabProps {
  activeCaseId: string;
}

export function QaTab({ activeCaseId }: QaTabProps) {
  const [questionInput, setQuestionInput] = useState("");
  const [askedQuestion, setAskedQuestion] = useState<string | null>(null);
  const [isUnverifiedTopic, setIsUnverifiedTopic] = useState(false);

  const handleAsk = (e: React.FormEvent) => {
    e.preventDefault();
    const q = questionInput.trim() || "Is the CCTV face match confirmed?";
    const lower = q.toLowerCase();
    setIsUnverifiedTopic(
      lower.includes("cctv") ||
        lower.includes("face") ||
        lower.includes("voice")
    );
    setAskedQuestion(q);
    setQuestionInput("");
  };

  return (
    <motion.div
      variants={tabTransition}
      initial="initial"
      animate="animate"
      exit="exit"
      className="max-w-4xl mx-auto w-full flex flex-col gap-5"
    >
      <section className="bg-white rounded-[24px] p-6 sm:p-8 shadow-soft border border-[#EAECEF] flex flex-col gap-6">
        <div className="flex flex-wrap items-start justify-between gap-4 pb-5 border-b border-[#EAECEF]">
          <div className="max-w-xl">
            <h2 className="text-lg font-bold text-[#18181B]">
              Ask Questions About Verified Case Facts
            </h2>
            <p className="text-xs text-zinc-500 mt-1">
              Answers ONLY from items already confirmed by an officer. It
              refuses to guess on unverified CCTV or voice clips.
            </p>
          </div>
          <span className="px-4 py-2 rounded-full bg-[#18181B] text-white text-[11px] font-semibold inline-flex items-center gap-2 shrink-0">
            <Scale className="w-3.5 h-3.5" />
            No Guessing Rule Active
          </span>
        </div>

        <motion.div
          key={askedQuestion ?? "default"}
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2 }}
          className="p-6 rounded-2xl bg-[#F8F9FA] border border-[#EAECEF] space-y-2.5 text-xs"
        >
          {askedQuestion === null ? (
            <>
              <div className="font-bold text-[#18181B] flex items-center gap-2 text-sm">
                <BadgeCheck className="w-4 h-4 text-[#18181B]" />
                Example Question: &ldquo;Which UPI reference numbers are
                confirmed in the bank statement?&rdquo;
              </div>
              <p className="text-zinc-700 leading-relaxed text-[13px]">
                Confirmed in bank records:{" "}
                <span className="font-mono bg-white px-1.5 py-0.5 rounded border border-[#EAECEF]">
                  RRN 634019284772
                </span>{" "}
                (₹45,000) is present in{" "}
                <span className="font-mono bg-white px-1.5 py-0.5 rounded border border-[#EAECEF]">
                  axis_ledger_dec2026.csv
                </span>{" "}
                (Line #42). Item{" "}
                <span className="font-mono bg-[#FFF2ED] text-[#9A3412] px-1.5 py-0.5 rounded">
                  CLM-101 (634019284712)
                </span>{" "}
                is still waiting for officer check due to a 1-digit difference.
              </p>
            </>
          ) : isUnverifiedTopic ? (
            <>
              <div className="font-bold text-zinc-900 text-sm">
                Your Question: &ldquo;{askedQuestion}&rdquo;
              </div>
              <p className="text-[#F25C2A] font-semibold text-[13px]">
                Cannot Confirm Yet: CCTV and voice recordings (
                <span className="font-mono">CALL-05</span>,{" "}
                <span className="font-mono">CCTV-06</span>) are clues only. An
                officer must check them first before they count as confirmed
                facts.
              </p>
            </>
          ) : (
            <>
              <div className="font-bold text-zinc-900 text-sm">
                Your Question: &ldquo;{askedQuestion}&rdquo;
              </div>
              <p className="text-zinc-700 text-[13px]">
                Based on currently confirmed records in{" "}
                <span className="font-mono">{activeCaseId}</span>, only verified
                items with matching bank or officer check are listed as
                confirmed facts.
              </p>
            </>
          )}
        </motion.div>

        <form onSubmit={handleAsk} className="flex flex-col sm:flex-row gap-2.5">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-zinc-400 absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={questionInput}
              onChange={(e) => setQuestionInput(e.target.value)}
              placeholder="Type a simple question (e.g., Is the CCTV face match confirmed?)"
              className="w-full pl-10 pr-4 py-3 rounded-full bg-[#F8F9FA] border border-[#EAECEF] text-xs focus:outline-none focus:border-zinc-900 focus:bg-white transition-colors"
            />
          </div>
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            type="submit"
            className="px-6 py-3 rounded-full bg-[#18181B] text-white text-xs font-bold hover:bg-zinc-800 cursor-pointer inline-flex items-center justify-center gap-2 shrink-0"
          >
            <span>Ask Question</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </motion.button>
        </form>
      </section>
    </motion.div>
  );
}
