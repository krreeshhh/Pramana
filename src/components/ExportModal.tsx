"use client";

import { AnimatePresence, motion } from "framer-motion";
import { FileSearch, FolderLock, X } from "lucide-react";
import { modalBackdrop, modalCard } from "@/lib/animations";

interface ExportModalProps {
  isOpen: boolean;
  pendingCount: number;
  onClose: () => void;
  onCheckNow: () => void;
  onDownload: () => void;
}

export function ExportModal({
  isOpen,
  pendingCount,
  onClose,
  onCheckNow,
  onDownload,
}: ExportModalProps) {
  const isReady = pendingCount === 0;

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
            className="bg-white rounded-[28px] max-w-2xl w-full p-6 shadow-float border border-[#EAECEF]"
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
                  folders so court records stay clean.
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="w-8 h-8 rounded-full bg-zinc-100 hover:bg-zinc-200 flex items-center justify-center text-zinc-600 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {isReady ? (
              <div className="mt-4 p-3.5 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center justify-between gap-3">
                <div className="text-xs text-emerald-900">
                  <strong>Download Unlocked:</strong> Officer has checked all
                  flagged items.
                </div>
              </div>
            ) : (
              <div className="mt-4 p-3.5 rounded-2xl bg-[#FFF2ED] border border-[#F25C2A]/30 flex items-center justify-between gap-3">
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
                  Folder 1: Original Evidence &amp; Sec. 63 Form
                </div>
                <ul className="mt-2.5 space-y-1.5 text-[11px] text-zinc-600">
                  <li>• Untouched original case files</li>
                  <li>• SHA-256 safety lock numbers list</li>
                  <li>• Date &amp; time handling log (IST)</li>
                  <li>
                    • Ready-to-sign{" "}
                    <strong>BSA Sec. 63 Part A &amp; Part B Checklist</strong>{" "}
                    (Part A by file keeper; Part B by cyber expert under BSA
                    Sec. 39(1) or IT Act Sec. 79A)
                  </li>
                </ul>
              </div>

              <div className="p-4 rounded-2xl bg-[#F8F9FA] border border-[#EAECEF]">
                <div className="text-xs font-extrabold text-zinc-900 flex items-center gap-1.5">
                  <FileSearch className="w-4 h-4 text-[#F25C2A]" />
                  Folder 2: Investigation Notes &amp; Officer Log
                </div>
                <ul className="mt-2.5 space-y-1.5 text-[11px] text-zinc-600">
                  <li>• Summary of clues for investigation only</li>
                  <li>• Screenshot boxes, audio &amp; CCTV timestamps</li>
                  <li>• Event time-order chart</li>
                  <li>• Complete record of every item checked by officer</li>
                </ul>
              </div>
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
                onClick={onDownload}
                className={`px-5 py-2 rounded-full text-xs font-bold transition-colors ${
                  isReady
                    ? "bg-[#18181B] hover:bg-zinc-800 text-white cursor-pointer"
                    : "bg-zinc-200 text-zinc-400 cursor-not-allowed"
                }`}
              >
                Download Court Pack (.zip)
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
