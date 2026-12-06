"use client";

import { useState } from "react";
import { motion } from "framer-motion";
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
    const q =
      questionInput.trim() || "Is the CCTV face match confirmed?";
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
      className="flex flex-col gap-4 lg:gap-5"
    >
      <section className="bg-white rounded-[24px] p-5 shadow-soft border border-[#EAECEF] flex flex-col gap-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h2 className="text-base font-bold text-zinc-900">
              Ask Questions About Verified Case Facts
            </h2>
            <p className="text-xs text-zinc-500">
              Answers ONLY from items already confirmed by an officer. It
              refuses to guess on unverified CCTV or voice clips.
            </p>
          </div>
          <span className="px-3 py-1 rounded-full bg-zinc-900 text-white text-[11px] font-bold self-start sm:self-auto">
            No Guessing Rule Active
          </span>
        </div>

        <motion.div
          key={askedQuestion ?? "default"}
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2 }}
          className="p-4 rounded-2xl bg-[#F8F9FA] border border-[#EAECEF] space-y-2 text-xs"
        >
          {askedQuestion === null ? (
            <>
              <div className="font-bold text-zinc-800">
                Example Question: &ldquo;Which UPI reference numbers are
                confirmed in the bank statement?&rdquo;
              </div>
              <p className="text-zinc-700 leading-relaxed">
                Confirmed in bank records:{" "}
                <strong>RRN 634019284772 (₹45,000)</strong> is present in{" "}
                <span className="font-mono bg-white px-1.5 py-0.5 rounded border">
                  axis_ledger_dec2026.csv (Line #42)
                </span>
                . Item{" "}
                <span className="font-mono bg-white px-1.5 py-0.5 rounded border">
                  CLM-101
                </span>{" "}
                (<span className="font-mono">634019284712</span>) is still
                waiting for officer check due to a 1-digit difference.
              </p>
            </>
          ) : isUnverifiedTopic ? (
            <>
              <div className="font-bold text-zinc-900">
                Your Question: &ldquo;{askedQuestion}&rdquo;
              </div>
              <p className="text-[#F25C2A] font-semibold mt-1">
                Cannot Confirm Yet: CCTV and voice recordings (
                <span className="font-mono">CALL-05</span>,{" "}
                <span className="font-mono">CCTV-06</span>) are clues only. An
                officer must check them first before they count as confirmed
                facts.
              </p>
            </>
          ) : (
            <>
              <div className="font-bold text-zinc-900">
                Your Question: &ldquo;{askedQuestion}&rdquo;
              </div>
              <p className="text-zinc-700 mt-1">
                Based on currently confirmed records in{" "}
                <span className="font-mono">{activeCaseId}</span>, only verified
                items with matching bank or officer check are listed as
                confirmed facts.
              </p>
            </>
          )}
        </motion.div>

        <form onSubmit={handleAsk} className="flex gap-2">
          <input
            type="text"
            value={questionInput}
            onChange={(e) => setQuestionInput(e.target.value)}
            placeholder="Type a simple question (e.g., Is the CCTV face match confirmed?)"
            className="flex-1 px-4 py-2.5 rounded-full bg-[#F8F9FA] border border-[#EAECEF] text-xs focus:outline-none focus:border-zinc-900 transition-colors"
          />
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            type="submit"
            className="px-5 py-2.5 rounded-full bg-[#18181B] text-white text-xs font-bold hover:bg-zinc-800 cursor-pointer"
          >
            Ask Question
          </motion.button>
        </form>
      </section>
    </motion.div>
  );
}
