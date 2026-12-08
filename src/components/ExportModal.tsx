"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, FileSearch, FolderLock, Terminal, X } from "lucide-react";
import { modalBackdrop, modalCard } from "@/lib/animations";

interface ExportModalProps {
  isOpen: boolean;
  pendingCount: number;
  onClose: () => void;
  onCheckNow: () => void;
  onDownload: () => void;
}

const SHA256_SUMS_LINES = [
  "e3b0c44298fc1c149afbf4c8996fb924...9a41b8  01_ReadOnly_Working_Copy_And_BSA63_Checklist/upi_receipt_01.png: OK",
  "8f434346648f6b96df89dda901c5176b...02d91c  01_ReadOnly_Working_Copy_And_BSA63_Checklist/upi_receipt_02.png: OK",
  "4b227777d4dd1fc61c6f884f48641d02...71e40f  01_ReadOnly_Working_Copy_And_BSA63_Checklist/mule_account_ledger_03.csv: OK",
  "7902699be42c8a8e46fbbb4501726517...33c812  01_ReadOnly_Working_Copy_And_BSA63_Checklist/ipdr_session_04.csv: OK",
  "2c26b46b68ffc68ff99b453c1d304134...55a901  01_ReadOnly_Working_Copy_And_BSA63_Checklist/chat_export_01.txt: OK",
];

export function ExportModal({
  isOpen,
  pendingCount,
  onClose,
  onCheckNow,
  onDownload,
}: ExportModalProps) {
  const isReady = pendingCount === 0;
  const [showShaPreview, setShowShaPreview] = useState(false);

  const handleDownloadManifest = () => {
    const content = [
      "# Pramana Split Court-Handoff Manifest (100% Synthetic Demo)",
      "# Folder 1: /01_ReadOnly_Working_Copy_And_BSA63_Checklist/ (Working Copies + Unsigned BSA Sec. 63(4) Part A/B)",
      "# Folder 2: /02_AI_Triage_And_Review_Audit/ (Non-Evidentiary AI Brief + Officer Review Audit)",
      "",
      ...SHA256_SUMS_LINES,
    ].join("\n");

    const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "SHA256SUMS_PRM-2026-042.txt";
    a.click();
    URL.revokeObjectURL(url);
    onDownload();
  };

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
            className="bg-white rounded-[24px] sm:rounded-[28px] max-w-2xl w-full p-4 sm:p-6 shadow-float border border-[#EAECEF] max-h-[92vh] overflow-y-auto"
          >
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-zinc-100">
              <div>
                <span className="px-2.5 py-0.5 rounded-full bg-zinc-100 text-zinc-700 text-[11px] font-bold">
                  Two-Folder Court Pack
                </span>
                <h3 className="text-lg font-bold text-zinc-900 mt-1">
                  Court Evidence &amp; BSA Section 63 Checklist
                </h3>
                <p className="text-xs text-zinc-500">
                  Original evidence files and AI notes are kept in two separate
                  folders so court records stay clean. Software never signs
                  certificates.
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

            {isReady ? (
              <div className="mt-4 p-3.5 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center justify-between gap-3">
                <div className="text-xs text-emerald-900 flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>
                    <strong>Download Unlocked:</strong> Officer has checked all
                    flagged items.
                  </span>
                </div>
              </div>
            ) : (
              <div className="mt-4 p-3.5 rounded-2xl bg-[#FFF2ED] border border-[#F25C2A]/30 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="text-xs text-zinc-800">
                  <strong className="text-[#F25C2A]">Download Locked:</strong>{" "}
                  <span>{pendingCount} flagged item(s)</span> still need an
                  officer&apos;s check before downloading the court pack.
                </div>
                <button
                  type="button"
                  onClick={onCheckNow}
                  className="px-3.5 py-1.5 rounded-full bg-[#F25C2A] text-white text-xs font-bold shrink-0 cursor-pointer"
                >
                  Check Now
                </button>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 my-4">
              <div className="p-4 rounded-2xl bg-[#F8F9FA] border border-[#EAECEF]">
                <div className="text-xs font-extrabold text-zinc-900 flex items-center gap-1.5">
                  <FolderLock className="w-4 h-4 text-emerald-600" />
                  /01_ReadOnly_Working_Copy_And_BSA63/
                </div>
                <ul className="mt-2.5 space-y-1.5 text-[11px] text-zinc-600">
                  <li>• Read-only working copies (post-ingestion SHA-256)</li>
                  <li>• Unkeyed SHA-256 verification list</li>
                  <li>• Date &amp; time handling log (IST)</li>
                  <li>
                    • Unsigned{" "}
                    <strong>BSA Sec. 63(4) &amp; Schedule Part A/B Checklist</strong>{" "}
                    (Part A by custodian; Part B by qualified expert under BSA
                    Sec. 39(1) or IT Act Sec. 79A)
                  </li>
                </ul>
              </div>

              <div className="p-4 rounded-2xl bg-[#F8F9FA] border border-[#EAECEF]">
                <div className="text-xs font-extrabold text-zinc-900 flex items-center gap-1.5">
                  <FileSearch className="w-4 h-4 text-[#F25C2A]" />
                  /02_AI_Triage_And_Review_Audit/
                </div>
                <ul className="mt-2.5 space-y-1.5 text-[11px] text-zinc-600">
                  <li>• Non-evidentiary AI triage brief</li>
                  <li>• Screenshot boxes, audio &amp; CCTV timestamps</li>
                  <li>• Event time-order interval chart</li>
                  <li>• Complete record of every item checked by officer</li>
                </ul>
              </div>
            </div>

            {/* sha256sum Verification Preview */}
            <div className="mb-4">
              <button
                type="button"
                onClick={() => setShowShaPreview((prev) => !prev)}
                className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-zinc-700 hover:text-[#F25C2A] cursor-pointer"
              >
                <Terminal className="w-3.5 h-3.5" />
                <span>
                  {showShaPreview
                    ? "Hide sha256sum -c Verification Output"
                    : "Preview sha256sum -c SHA256SUMS.txt Output"}
                </span>
              </button>

              {showShaPreview && (
                <div className="mt-2.5 rounded-2xl bg-[#18181B] text-emerald-300 p-4 font-mono text-[11px] space-y-1 overflow-x-auto">
                  <div className="text-zinc-400">
                    $ sha256sum -c SHA256SUMS.txt
                  </div>
                  {SHA256_SUMS_LINES.map((line) => (
                    <div key={line} className="whitespace-nowrap">
                      {line}
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded-full bg-zinc-100 text-zinc-700 text-xs font-semibold cursor-pointer"
              >
                Close
              </button>
              <button
                type="button"
                disabled={!isReady}
                onClick={handleDownloadManifest}
                className={`px-5 py-2 rounded-full text-xs font-bold transition-colors ${
                  isReady
                    ? "bg-[#18181B] hover:bg-zinc-800 text-white cursor-pointer"
                    : "bg-zinc-200 text-zinc-400 cursor-not-allowed"
                }`}
              >
                Download Court Pack &amp; SHA256SUMS
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
