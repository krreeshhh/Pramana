"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { TriageItem, TriageStatus } from "@/types/pramana";
import { modalBackdrop, modalCard } from "@/lib/animations";

interface ReviewModalProps {
  isOpen: boolean;
  item: TriageItem | null;
  onClose: () => void;
  onResolve: (decision: Extract<TriageStatus, "Verified" | "Corrected" | "Rejected">) => void;
  onToast: (msg: string) => void;
}

const OBSERVATION_CHOICES = ["Looks Real", "Suspicious", "Not Clear"] as const;

export function ReviewModal({
  isOpen,
  item,
  onClose,
  onResolve,
  onToast,
}: ReviewModalProps) {
  const [initialCheck, setInitialCheck] = useState<string | null>(null);
  const [aiRevealed, setAiRevealed] = useState(false);
  const [rationale, setRationale] = useState("");
  const [sourcePortAdded, setSourcePortAdded] = useState(false);

  useEffect(() => {
    if (isOpen && item) {
      setInitialCheck(null);
      setAiRevealed(false);
      setSourcePortAdded(false);
      setRationale(`Checked ${item.source} — ${item.stateLabel}`);
    }
  }, [isOpen, item]);

  const handleSimulatePort = () => {
    setSourcePortAdded(true);
    onToast("Added translated source port: 12.8 candidates narrowed to 1");
  };

  if (!item) return null;

  const isScenarioB = item.id === "SCN-B";
  const isTanglish = item.id === "TANGLISH-01";
  const isIpdrDemo = item.id === "IPDR-CGNAT";
  const isStfd = item.id === "STFD-01";
  const isAiForge = item.id === "AIFORGE-01";
  const isPrm045Receipt = isStfd || isAiForge;

  let aiPanelTitle = "Bank Statement & Text Comparison";
  let aiConfidenceTag = "1 Digit Diff";
  if (item.mediaKind === "chat") {
    aiPanelTitle = isTanglish
      ? "Tanglish Entity & Character Span Check"
      : "Hinglish Entity & Character Span Check";
    aiConfidenceTag = "Unverified Claim";
  } else if (item.mediaKind === "ipdr") {
    aiPanelTitle = "Telecom CGNAT Source-Port Guardrail";
    aiConfidenceTag = sourcePortAdded ? "12.8 → 1 Subscriber" : "12.8 Candidates";
  } else if (item.mediaKind === "audio") {
    aiPanelTitle = "Voice Transcript & Playback Check";
    aiConfidenceTag = "Audio Lead";
  } else if (item.mediaKind === "video") {
    aiPanelTitle = "CCTV Frame & DVR Clock Check";
    aiConfidenceTag = "DVR ±4m";
  } else if (isAiForge) {
    aiPanelTitle = "ABSTAIN_HUMAN_REVIEW: Bank Ledger Check";
    aiConfidenceTag = "₹45k vs ₹15k";
  } else if (isStfd) {
    aiPanelTitle = "STFD Screenshot vs. Bank Ledger Mismatch";
    aiConfidenceTag = "₹45k vs ₹15k";
  } else {
    aiPanelTitle = isScenarioB
      ? "Scenario B: Possible OCR Misread (8 vs B)"
      : "Scenario A: Contradicted / Ledger Mismatch";
    aiConfidenceTag = isScenarioB ? "1 Char Diff" : "₹45k vs ₹5k";
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          variants={modalBackdrop}
          initial="initial"
          animate="animate"
          exit="exit"
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/50 backdrop-blur-xs p-4"
        >
          <motion.div
            variants={modalCard}
            initial="initial"
            animate="animate"
            exit="exit"
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-[24px] sm:rounded-[28px] max-w-3xl w-full p-4 sm:p-6 shadow-float border border-[#EAECEF] max-h-[92vh] overflow-y-auto"
          >
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-zinc-100">
              <div>
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-0.5 rounded-full bg-[#FFF2ED] text-[#F25C2A] text-[11px] font-bold">
                    Look First, AI Second
                  </span>
                  <span className="text-xs font-mono font-semibold text-zinc-400">
                    {item.id}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-zinc-900 mt-1">
                  Check Original File — {item.source}
                </h3>
                <p className="text-xs text-zinc-500">
                  Step 1: Look at the original file yourself and pick what you
                  see before revealing the computer&apos;s findings.
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="w-8 h-8 rounded-full bg-zinc-100 hover:bg-zinc-200 flex items-center justify-center text-zinc-600 cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 my-5">
              {/* Left: Media-Aware Artifact Preview */}
              <div className="rounded-2xl bg-[#F8F9FA] border border-[#EAECEF] p-4 flex flex-col justify-between">
                <div className="flex items-center justify-between text-[11px] font-semibold text-zinc-500 mb-2">
                  <span>{item.source}</span>
                  <span
                    className={`font-bold ${
                      aiRevealed ? "text-[#F25C2A]" : "text-zinc-900"
                    }`}
                  >
                    {aiRevealed ? "AI Marks: SHOWN" : "AI Marks: HIDDEN"}
                  </span>
                </div>

                <div className="my-auto">
                  {item.mediaKind === "chat" && (
                    <div className="rounded-xl bg-white border border-zinc-200 p-4 shadow-2xs space-y-2.5 text-xs">
                      <div className="flex items-center justify-between border-b border-zinc-100 pb-2">
                        <span className="font-bold text-zinc-900">
                          {isTanglish ? "Tanglish Chat Export" : "Hinglish Chat Export"}
                        </span>
                        <span className="font-mono text-[10px] text-zinc-400">
                          {isTanglish ? "chat_tanglish.txt" : "chat_export_01.txt"}
                        </span>
                      </div>
                      {isTanglish ? (
                        <div className="text-zinc-700 leading-relaxed bg-[#F8F9FA] p-3 rounded-xl font-mono text-[11px] space-y-2">
                          <p>
                            [14/11/2026, 18:42:10]{" "}
                            <span
                              className={
                                aiRevealed
                                  ? "px-1 py-0.5 rounded bg-[#FFF2ED] border border-[#F25C2A] font-bold text-[#F25C2A] transition-all"
                                  : "transition-all"
                              }
                            >
                              +91 98765 00112 (Ramesh_Broker)
                            </span>
                            : Bro naan{" "}
                            <span
                              className={
                                aiRevealed
                                  ? "px-1 py-0.5 rounded bg-[#FFF2ED] border border-[#F25C2A] font-bold text-[#F25C2A] transition-all"
                                  : "transition-all"
                              }
                            >
                              45000
                            </span>{" "}
                            anupitten ippo check pannu, UTR{" "}
                            <span
                              className={
                                aiRevealed
                                  ? "px-1 py-0.5 rounded bg-[#FFF2ED] border border-[#F25C2A] font-bold text-[#F25C2A] transition-all"
                                  : "transition-all"
                              }
                            >
                              420199990001
                            </span>{" "}
                            receipt anupiruken.
                          </p>
                          <p>
                            [14/11/2026, 18:43:05] +91 98765 00199 (Victim_Store): Receipt la 45000 kaatuthu aana en bank statement la{" "}
                            <span
                              className={
                                aiRevealed
                                  ? "px-1 py-0.5 rounded bg-emerald-100 border border-emerald-400 font-bold text-emerald-800 transition-all"
                                  : "transition-all"
                              }
                            >
                              15000
                            </span>{" "}
                            thaan vanthiruku!
                          </p>
                        </div>
                      ) : (
                        <p className="text-zinc-700 leading-relaxed bg-[#F8F9FA] p-3 rounded-xl font-mono text-[11px]">
                          &ldquo;Sir CBI arrest warrant rukwane ke liye abhi{" "}
                          <span
                            className={
                              aiRevealed
                                ? "px-1 py-0.5 rounded bg-[#FFF2ED] border border-[#F25C2A] font-bold text-[#F25C2A] transition-all"
                                : "transition-all"
                            }
                          >
                            ₹45,000
                          </span>{" "}
                          UPI ID{" "}
                          <span
                            className={
                              aiRevealed
                                ? "px-1 py-0.5 rounded bg-[#FFF2ED] border border-[#F25C2A] font-bold text-[#F25C2A] transition-all"
                                : "transition-all"
                            }
                          >
                            mule@okaxis
                          </span>{" "}
                          ya{" "}
                          <span
                            className={
                              aiRevealed
                                ? "px-1 py-0.5 rounded bg-[#FFF2ED] border border-[#F25C2A] font-bold text-[#F25C2A] transition-all"
                                : "transition-all"
                            }
                          >
                            +91-98110-44219
                          </span>{" "}
                          par bhejo.&rdquo;
                        </p>
                      )}
                      {aiRevealed && (
                        <motion.div
                          initial={{ opacity: 0, y: 4 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="p-2 rounded-lg bg-[#FFF2ED] border border-[#F25C2A] text-[11px] text-[#F25C2A] font-semibold"
                        >
                          {isTanglish
                            ? "Exact character spans: 45000 [66..71], UTR 420199990001 [102..114], bank statement 15000 [212..217] — Labelled: UNVERIFIED CLAIM"
                            : "Exact character offsets: ₹45,000 [48..55], mule@okaxis [64..75], +91-98110-44219 [79..94] — Labelled: UNVERIFIED CLAIM"}
                        </motion.div>
                      )}
                    </div>
                  )}

                  {item.mediaKind === "ipdr" && (
                    <div className="rounded-xl bg-white border border-zinc-200 p-4 shadow-2xs space-y-2.5 text-xs">
                      <div className="flex items-center justify-between border-b border-zinc-100 pb-2">
                        <span className="font-bold text-zinc-900">
                          {isIpdrDemo ? "Telecom IPDR Row (ipdr_syslog.csv)" : "Telecom IPDR Row #04"}
                        </span>
                        <span className="font-mono text-[10px] text-rose-600 font-bold">
                          SOURCE PORT:{" "}
                          {sourcePortAdded ? "54321" : "NULL"}
                        </span>
                      </div>
                      <div className="font-mono text-[11px] bg-[#F8F9FA] p-3 rounded-xl space-y-1">
                        <div>
                          Public_IPv4: <strong>203.0.113.45</strong>
                        </div>
                        <div>
                          Timestamp_IST:{" "}
                          <strong>
                            {isIpdrDemo ? "14-Nov-2026 18:42:08" : "06-Dec-2026 09:51:12"}
                          </strong>
                        </div>
                        {isIpdrDemo && (
                          <div>
                            Account_Alias: <strong>Ramesh_Broker</strong>
                          </div>
                        )}
                        <div>
                          Translated_Port:{" "}
                          <strong
                            className={
                              sourcePortAdded
                                ? "text-emerald-700"
                                : "text-rose-600"
                            }
                          >
                            {sourcePortAdded
                              ? "54321 (Verified TSP Port)"
                              : "MISSING (NULL)"}
                          </strong>
                        </div>
                        <div>
                          Candidate_Subscribers:{" "}
                          <strong
                            className={
                              sourcePortAdded
                                ? "text-emerald-700"
                                : "text-rose-600"
                            }
                          >
                            {sourcePortAdded
                              ? "1 single subscriber (down from 12.8)"
                              : "12.8 average subscribers"}
                          </strong>
                        </div>
                      </div>
                      {aiRevealed && (
                        <motion.div
                          initial={{ opacity: 0, y: 4 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="p-2 rounded-lg bg-rose-50 border border-rose-200 text-[11px] text-rose-800 font-semibold"
                        >
                          Red CGNAT Flag: Attribution blocked — Shared Network
                          Ambiguity
                        </motion.div>
                      )}
                    </div>
                  )}

                  {item.mediaKind === "audio" && (
                    <div className="rounded-xl bg-white border border-zinc-200 p-4 shadow-2xs space-y-2.5 text-xs">
                      <div className="flex items-center justify-between border-b border-zinc-100 pb-2">
                        <span className="font-bold text-zinc-900">
                          Voice Note / Call Audio Clip
                        </span>
                        <span className="font-mono text-[10px] text-indigo-700 font-bold">
                          00:12 – 00:18
                        </span>
                      </div>
                      <div className="p-3 rounded-xl bg-[#F8F9FA] font-mono text-[11px] text-zinc-700">
                        &ldquo;...transfer 45k to mule UPI now...&rdquo;
                      </div>
                      {aiRevealed && (
                        <motion.div
                          initial={{ opacity: 0, y: 4 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="p-2 rounded-lg bg-[#FFF2ED] border border-[#F25C2A] text-[11px] font-semibold text-zinc-800"
                        >
                          Unverified Voice Lead: Officer must listen directly to
                          original audio before treating transcript as fact.
                        </motion.div>
                      )}
                    </div>
                  )}

                  {item.mediaKind === "video" && (
                    <div className="rounded-xl bg-white border border-zinc-200 p-4 shadow-2xs space-y-2.5 text-xs">
                      <div className="flex items-center justify-between border-b border-zinc-100 pb-2">
                        <span className="font-bold text-zinc-900">
                          CCTV Frame #1850 (01:14)
                        </span>
                        <span className="font-mono text-[10px] text-amber-700 font-bold">
                          DVR Clock ±4m
                        </span>
                      </div>
                      <div className="p-3 rounded-xl bg-zinc-900 text-white font-mono text-[11px] flex items-center justify-between">
                        <span>[Person / Face Box]</span>
                        <span className="text-[#F25C2A]">
                          Unverified Visual Lead
                        </span>
                      </div>
                      {aiRevealed && (
                        <motion.div
                          initial={{ opacity: 0, y: 4 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="p-2 rounded-lg bg-[#FFF2ED] border border-[#F25C2A] text-[11px] font-semibold text-zinc-800"
                        >
                          CCTV DVR clock drift interval applies (±4 min) —
                          visual clue only, not standalone identity proof.
                        </motion.div>
                      )}
                    </div>
                  )}

                  {item.mediaKind === "receipt" && (
                    isPrm045Receipt ? (
                      <div className="rounded-xl bg-white border border-zinc-200 p-3 shadow-2xs space-y-2">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={
                            isStfd
                              ? "/datasets/upi_spliced_stfd.jpg"
                              : "/datasets/ai_inpainted_aiforge.png"
                          }
                          alt={item.source}
                          className="w-full rounded-lg border border-zinc-200 object-cover"
                        />
                        <div className="flex items-center justify-between text-[11px] font-mono text-zinc-500 px-1">
                          <span>{item.source}</span>
                          <span>UTR 420199990001</span>
                        </div>
                      </div>
                    ) : (
                      <div className="rounded-xl bg-white border border-zinc-200 p-4 shadow-2xs space-y-2.5">
                        <div className="flex items-center justify-between border-b border-zinc-100 pb-2">
                          <span className="text-xs font-bold text-emerald-700">
                            Payment Successful
                          </span>
                          <span className="text-[11px] text-zinc-400">
                            UPI Transfer
                          </span>
                        </div>
                        <div className="text-2xl font-extrabold text-zinc-900">
                          ₹45,000.00
                        </div>
                        <div className="text-[11px] text-zinc-500">
                          Sent To:{" "}
                          <span className="font-semibold text-zinc-800">
                            Mule Account (mule@okaxis)
                          </span>
                        </div>
                        <div
                          className={`p-2 rounded-lg border transition-all ${
                            aiRevealed
                              ? "bg-[#FFF2ED] border-[#F25C2A]"
                              : "border-transparent"
                          }`}
                        >
                          <div className="text-[10px] text-zinc-400 uppercase">
                            UPI Reference Number (RRN)
                          </div>
                          <div className="font-mono text-xs font-bold text-zinc-900 mt-0.5">
                            {item.claim}
                          </div>
                        </div>
                      </div>
                    )
                  )}
                </div>
              </div>

              {/* Right: Two-Step Human Verification Gate */}
              <div className="flex flex-col justify-between gap-4">
                <div className="p-3.5 rounded-2xl bg-[#F8F9FA] border border-[#EAECEF]">
                  <div className="text-xs font-bold text-zinc-900 mb-2">
                    Step 1: What do you see in this original file? (Required)
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    {OBSERVATION_CHOICES.map((choice) => {
                      const active = initialCheck === choice;
                      return (
                        <motion.button
                          key={choice}
                          whileTap={{ scale: 0.96 }}
                          type="button"
                          onClick={() => setInitialCheck(choice)}
                          className={`py-2 px-2 rounded-xl text-[11px] cursor-pointer transition-all ${
                            active
                              ? "border-2 border-[#18181B] bg-zinc-900 font-bold text-white"
                              : "border border-zinc-200 bg-white font-semibold text-zinc-700 hover:border-zinc-900"
                          }`}
                        >
                          {choice}
                        </motion.button>
                      );
                    })}
                  </div>
                  <motion.button
                    whileTap={initialCheck && !aiRevealed ? { scale: 0.98 } : undefined}
                    type="button"
                    disabled={!initialCheck || aiRevealed}
                    onClick={() => setAiRevealed(true)}
                    className={`w-full mt-3 px-5 py-2.5 rounded-full text-xs font-bold leading-snug text-center transition-all ${
                      aiRevealed
                        ? "bg-emerald-50 text-emerald-700 border border-emerald-200 cursor-default"
                        : initialCheck
                        ? "bg-[#F25C2A] hover:brightness-110 text-white cursor-pointer shadow-xs"
                        : "bg-zinc-200 text-zinc-400 cursor-not-allowed"
                    }`}
                  >
                    {aiRevealed
                      ? "AI & Bank Check Revealed Below"
                      : initialCheck
                      ? "Show AI & Bank Check"
                      : "Pick Your Observation Above"}
                  </motion.button>
                </div>

                <AnimatePresence>
                  {aiRevealed && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 6 }}
                      transition={{ duration: 0.22 }}
                      className="flex flex-col gap-4"
                    >
                      <div className="p-3.5 rounded-2xl bg-[#FFF2ED]/60 border border-[#F25C2A]/30 space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-bold text-[#F25C2A]">
                            {aiPanelTitle}
                          </span>
                          <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-white text-zinc-700">
                            {aiConfidenceTag}
                          </span>
                        </div>

                        {item.mediaKind === "receipt" ? (
                          <div className="space-y-2.5">
                            <p className="text-xs text-zinc-700 leading-relaxed">
                              {isScenarioB ? (
                                <>
                                  1-character difference detected between
                                  screenshot OCR and bank CSV. Pramana marks{" "}
                                  <strong>Possible OCR Misread</strong> (not
                                  forged) so a genuine victim is protected.
                                </>
                              ) : (
                                <>
                                  Receipt amount conflicts with the signed bank
                                  ledger row. Marked{" "}
                                  <strong>Contradicted — Ledger Mismatch</strong>.
                                </>
                              )}
                            </p>

                            {/* Side-by-side Receipt vs Bank Ledger Row Visual */}
                            <div className="grid grid-cols-1 gap-2 rounded-xl bg-white border border-[#EAECEF] p-3 text-[11px]">
                              <div className="flex items-center justify-between gap-2 pb-1.5 border-b border-zinc-100">
                                <span className="font-semibold text-zinc-500">
                                  Receipt OCR
                                </span>
                                <span className="font-mono font-bold text-zinc-900">
                                  {isScenarioB ? (
                                    <>
                                      63401928471
                                      <span className="px-1 py-0.2 rounded bg-amber-200 text-amber-950 font-extrabold">
                                        B
                                      </span>{" "}
                                      • ₹45,000
                                    </>
                                  ) : isPrm045Receipt ? (
                                    <>
                                      420199990001 •{" "}
                                      <span className="px-1 py-0.2 rounded bg-rose-100 text-rose-800 font-extrabold">
                                        ₹45,000
                                      </span>
                                    </>
                                  ) : (
                                    <>
                                      634019991204 •{" "}
                                      <span className="px-1 py-0.2 rounded bg-rose-100 text-rose-800 font-extrabold">
                                        ₹45,000
                                      </span>
                                    </>
                                  )}
                                </span>
                              </div>
                              <div className="flex items-center justify-between gap-2">
                                <span className="font-semibold text-zinc-500">
                                  {isScenarioB
                                    ? "Bank CSV Row #42"
                                    : isPrm045Receipt
                                    ? "bank_ledger.csv #1"
                                    : "Bank CSV Row #19"}
                                </span>
                                <span className="font-mono font-bold text-zinc-900">
                                  {isScenarioB ? (
                                    <>
                                      63401928471
                                      <span className="px-1 py-0.2 rounded bg-emerald-200 text-emerald-950 font-extrabold">
                                        8
                                      </span>{" "}
                                      • ₹45,000
                                    </>
                                  ) : isPrm045Receipt ? (
                                    <>
                                      420199990001 •{" "}
                                      <span className="px-1 py-0.2 rounded bg-emerald-100 text-emerald-800 font-extrabold">
                                        ₹15,000
                                      </span>
                                    </>
                                  ) : (
                                    <>
                                      634019991204 •{" "}
                                      <span className="px-1 py-0.2 rounded bg-emerald-100 text-emerald-800 font-extrabold">
                                        ₹5,000
                                      </span>
                                    </>
                                  )}
                                </span>
                              </div>
                            </div>
                          </div>
                        ) : (
                          <p className="text-xs text-zinc-700 leading-relaxed">
                            {item.detail}
                          </p>
                        )}

                        {item.mediaKind === "ipdr" && (
                          <div className="pt-1">
                            <button
                              type="button"
                              onClick={handleSimulatePort}
                              className="px-3.5 py-1.5 rounded-full bg-[#18181B] hover:bg-zinc-800 text-white text-[11px] font-bold cursor-pointer"
                            >
                              Simulate Adding Source Port (:54321) → Narrow 12.8
                              to 1
                            </button>
                          </div>
                        )}

                        <div>
                          <label className="text-[11px] font-semibold text-zinc-600 block mb-1">
                            Officer Note / Correct Number (Required):
                          </label>
                          <input
                            type="text"
                            value={rationale}
                            onChange={(e) => setRationale(e.target.value)}
                            className="w-full px-3 py-1.5 rounded-xl bg-white border border-zinc-200 text-xs text-zinc-800"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-3 gap-2">
                        <motion.button
                          whileTap={{ scale: 0.96 }}
                          type="button"
                          onClick={() => onResolve("Verified")}
                          className="py-2.5 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold cursor-pointer"
                        >
                          Confirm
                        </motion.button>
                        <motion.button
                          whileTap={{ scale: 0.96 }}
                          type="button"
                          onClick={() => onResolve("Corrected")}
                          className="py-2.5 rounded-full bg-[#18181B] hover:bg-zinc-800 text-white text-xs font-bold cursor-pointer"
                        >
                          Fix &amp; Save
                        </motion.button>
                        <motion.button
                          whileTap={{ scale: 0.96 }}
                          type="button"
                          onClick={() => onResolve("Rejected")}
                          className="py-2.5 rounded-full bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold cursor-pointer"
                        >
                          Reject
                        </motion.button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
