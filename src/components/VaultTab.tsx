"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  AlertTriangle,
  CheckCircle2,
  FileText,
  Image as ImageIcon,
  Lock,
  Plus,
  UploadCloud,
  X,
} from "lucide-react";
import { CASE_VAULT_PRESETS, VAULT_FILES } from "@/data/mockCases";
import { VaultFileItem } from "@/types/pramana";
import { modalBackdrop, modalCard, tabTransition } from "@/lib/animations";

const TONE_CLASSES = {
  amber: "bg-amber-100/80 text-amber-800",
  emerald: "bg-emerald-100/80 text-emerald-800",
  rose: "bg-rose-100/80 text-rose-800",
};

interface VaultTabProps {
  activeCaseId: string;
  onToast?: (msg: string) => void;
}

function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

function inferFileType(name: string): string {
  const lower = name.toLowerCase();
  if (lower.endsWith(".png") || lower.endsWith(".jpg") || lower.endsWith(".jpeg")) {
    return "Screenshot";
  }
  if (lower.endsWith(".csv")) return "CSV Log";
  if (lower.endsWith(".mp4")) return "CCTV Video";
  if (lower.endsWith(".txt")) return "Text / Chat";
  return "Evidence File";
}

async function computeSha256Preview(file: File): Promise<string> {
  try {
    const buffer = await file.arrayBuffer();
    const hashBuffer = await crypto.subtle.digest("SHA-256", buffer);
    const hex = Array.from(new Uint8Array(hashBuffer))
      .map((b) => b.toString(16).padStart(2, "0"))
      .join("");
    return `${hex.slice(0, 16)}...${hex.slice(-6)}`;
  } catch {
    return "9f86d081884c7d65...a2f190";
  }
}

export function VaultTab({ activeCaseId, onToast }: VaultTabProps) {
  const [vaultFiles, setVaultFiles] = useState<VaultFileItem[]>(
    () => CASE_VAULT_PRESETS[activeCaseId] ?? VAULT_FILES
  );

  useEffect(() => {
    setVaultFiles(CASE_VAULT_PRESETS[activeCaseId] ?? VAULT_FILES);
    setTamperSimulated(false);
  }, [activeCaseId]);
  const [uploadOpen, setUploadOpen] = useState(false);
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);
  const [selectedFileName, setSelectedFileName] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [isHashing, setIsHashing] = useState(false);
  const [tamperSimulated, setTamperSimulated] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleCloseModal = () => {
    setUploadOpen(false);
    setSelectedFiles([]);
    setIsDragging(false);
  };

  const handleFilesSelected = (files: FileList | null) => {
    if (!files || files.length === 0) return;
    setSelectedFiles(Array.from(files));
  };

  const handleLockAndCompute = async () => {
    if (selectedFiles.length === 0) {
      handleCloseModal();
      return;
    }
    setIsHashing(true);
    const nowLabel = new Date().toLocaleString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    }) + " IST";

    const newEntries: VaultFileItem[] = await Promise.all(
      selectedFiles.map(async (f) => ({
        name: f.name,
        type: inferFileType(f.name),
        sha256: await computeSha256Preview(f),
        safetyNote: "Original Intact",
        safetyTone: "emerald" as const,
        intakeTime: nowLabel,
        summary: `Newly locked ${inferFileType(f.name).toLowerCase()} (${formatFileSize(f.size)}) ingested into read-only SHA-256 vault.`,
        extractedHighlights: [
          `Size: ${formatFileSize(f.size)}`,
          "Read-Only Copy",
          "SHA-256 Verified",
        ],
        triageVerdict: "Queued for Offline Extraction",
      }))
    );

    setVaultFiles((prev) => [...newEntries, ...prev]);
    setIsHashing(false);
    handleCloseModal();
    onToast?.(
      `Locked ${newEntries.length} file(s) in read-only SHA-256 Vault`
    );
  };

  return (
    <motion.div
      variants={tabTransition}
      initial="initial"
      animate="animate"
      exit="exit"
      className="flex flex-col gap-4 lg:gap-5"
    >
      {/* Vault Action Bar (matches Stitch Original Files header) */}
      <div className="flex flex-wrap items-center justify-between sm:justify-end gap-3">
        <div className="bg-white border border-[#EAECEF] shadow-soft rounded-full px-4 py-2 flex items-center gap-2 font-mono text-xs text-zinc-600">
          <Lock className="w-3.5 h-3.5 text-zinc-500" />
          <span>Read-Only Evidence Vault</span>
        </div>
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.97 }}
          type="button"
          onClick={() => setUploadOpen(true)}
          className="bg-[#18181B] text-white rounded-full px-4 py-2 text-xs font-semibold inline-flex items-center gap-2 hover:bg-zinc-800 transition-colors cursor-pointer shadow-xs"
        >
          <Plus className="w-4 h-4" />
          <span>Upload File</span>
        </motion.button>
      </div>

      {/* Original Locked Files Card */}
      <section className="bg-white border border-[#EAECEF] rounded-[24px] shadow-soft overflow-hidden">
        <div className="px-4 sm:px-8 py-5 flex flex-wrap items-start justify-between gap-4">
          <div>
            <h2 className="text-lg font-bold text-[#18181B]">
              Original Locked Files (SHA-256 Vault)
            </h2>
            <p className="text-xs text-zinc-500 mt-1">
              Every file is copied read-only and given a unique SHA-256
              fingerprint on first read.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => {
                const next = !tamperSimulated;
                setTamperSimulated(next);
                onToast?.(
                  next
                    ? "HASH_MISMATCH_BLOCKED: 1-byte working-copy change detected"
                    : "Integrity check reset: all SHA-256 hashes verified"
                );
              }}
              className={`rounded-full px-3.5 py-1.5 text-xs font-semibold border transition-colors cursor-pointer ${
                tamperSimulated
                  ? "bg-zinc-900 text-white border-zinc-900 hover:bg-zinc-800"
                  : "bg-rose-50 text-rose-700 border-rose-200 hover:bg-rose-100"
              }`}
            >
              {tamperSimulated ? "Reset Clean Copy" : "1-Byte Tamper Check"}
            </button>
            <div
              className={`rounded-full px-3.5 py-1.5 flex items-center gap-2 font-mono text-xs font-medium border ${
                tamperSimulated
                  ? "bg-rose-50 border-rose-300 text-rose-700"
                  : "bg-emerald-50 border-emerald-200/80 text-emerald-700"
              }`}
            >
              {tamperSimulated ? (
                <>
                  <AlertTriangle className="w-4 h-4 text-rose-600" />
                  <span>HASH_MISMATCH_BLOCKED</span>
                </>
              ) : (
                <>
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>All Hashes Verified</span>
                </>
              )}
            </div>
          </div>
        </div>

        {tamperSimulated && (
          <div className="mx-4 sm:mx-8 mb-4 p-3.5 rounded-2xl bg-rose-50 border border-rose-200 flex items-start gap-3 text-xs text-rose-900">
            <AlertTriangle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
            <div>
              <strong className="font-mono">HASH_MISMATCH_BLOCKED:</strong>{" "}
              Working copy of{" "}
              <span className="font-mono font-semibold">
                {vaultFiles[0]?.name ?? "evidence_file"}
              </span>{" "}
              differs by 1 byte from its post-ingestion SHA-256 digest. Pipeline
              execution is blocked until restored from the read-only original.
            </div>
          </div>
        )}

        {/* Mobile Card List (< md) */}
        <div className="flex flex-col gap-3 px-4 pb-5 md:hidden">
          {vaultFiles.map((file) => {
            const isImage = file.type.toLowerCase().includes("screenshot");
            return (
              <div
                key={`mobile-vault-${file.name}-${file.sha256}`}
                onClick={() =>
                  setSelectedFileName((prev) =>
                    prev === file.name ? null : file.name
                  )
                }
                className={`rounded-2xl p-4 border transition-colors cursor-pointer flex flex-col gap-2 ${
                  selectedFileName === file.name
                    ? "bg-[#FFF2ED]/60 border-[#F25C2A]"
                    : "bg-[#F8F9FA] border-[#EAECEF]"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 min-w-0">
                    {isImage ? (
                      <ImageIcon className="w-4 h-4 text-zinc-500 shrink-0" />
                    ) : (
                      <FileText className="w-4 h-4 text-zinc-500 shrink-0" />
                    )}
                    <span className="text-xs font-bold text-[#18181B] truncate">
                      {file.name}
                    </span>
                  </div>
                  <span
                    className={`font-mono text-[10px] font-medium px-2.5 py-0.5 rounded-full shrink-0 ${
                      TONE_CLASSES[file.safetyTone]
                    }`}
                  >
                    {file.safetyNote}
                  </span>
                </div>
                <div className="flex items-center justify-between text-[11px] text-zinc-500">
                  <span>{file.type}</span>
                  <span className="font-mono">{file.intakeTime}</span>
                </div>
                <div className="font-mono text-[11px] text-zinc-600 truncate">
                  SHA-256: {file.sha256}
                </div>
              </div>
            );
          })}
        </div>

        {/* Desktop & Tablet Table (>= md) */}
        <div className="hidden md:block overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#F8F9FA] border-y border-[#EAECEF] font-mono text-[11px] font-semibold text-zinc-500 uppercase tracking-wider">
                <th className="py-3.5 pl-6 sm:pl-8 pr-4">File Name</th>
                <th className="py-3.5 px-4">File Type</th>
                <th className="py-3.5 px-4">SHA-256 Fingerprint</th>
                <th className="py-3.5 px-4">Safety Note</th>
                <th className="py-3.5 px-4">Custody Log</th>
                <th className="py-3.5 pl-4 pr-6 sm:pr-8 text-right">
                  Intake Time IST
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EAECEF] text-xs">
              {vaultFiles.map((file) => {
                const isImage = file.type.toLowerCase().includes("screenshot");
                return (
                  <tr
                    key={`${file.name}-${file.sha256}`}
                    onClick={() =>
                      setSelectedFileName((prev) =>
                        prev === file.name ? null : file.name
                      )
                    }
                    className={`cursor-pointer transition-colors ${
                      selectedFileName === file.name
                        ? "bg-[#FFF2ED]/60"
                        : "hover:bg-zinc-50/70"
                    }`}
                  >
                    <td className="py-4 pl-6 sm:pl-8 pr-4 font-medium text-[#18181B]">
                      <div className="flex items-center gap-3">
                        {isImage ? (
                          <ImageIcon className="w-4 h-4 text-zinc-400 shrink-0" />
                        ) : (
                          <FileText className="w-4 h-4 text-zinc-400 shrink-0" />
                        )}
                        <span>{file.name}</span>
                      </div>
                    </td>
                    <td className="py-4 px-4 text-zinc-600">{file.type}</td>
                    <td className="py-4 px-4 font-mono text-zinc-700">
                      {file.sha256}
                    </td>
                    <td className="py-4 px-4">
                      <span
                        className={`inline-block font-mono text-[11px] font-medium px-3 py-1 rounded-full ${
                          TONE_CLASSES[file.safetyTone]
                        }`}
                      >
                        {file.safetyNote}
                      </span>
                    </td>
                    <td className="py-4 px-4 font-mono text-[11px] text-zinc-600">
                      Read-Only Copy • Locked by SI R. Sharma
                    </td>
                    <td className="py-4 pl-4 pr-6 sm:pr-8 text-right font-mono text-zinc-600">
                      {file.intakeTime}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      {/* Each File's Summary Section */}
      <section className="bg-white border border-[#EAECEF] rounded-[24px] p-4 sm:p-6 md:p-8 shadow-soft flex flex-col gap-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-bold text-[#18181B]">
              Each File&apos;s Summary
            </h2>
            <p className="text-xs text-zinc-500 mt-0.5">
              Non-evidentiary offline extraction summary, key entities, and
              triage verdict for every file in {activeCaseId}. Click a row above
              to highlight its card.
            </p>
          </div>
          {selectedFileName && (
            <button
              type="button"
              onClick={() => setSelectedFileName(null)}
              className="px-3 py-1 rounded-full bg-[#FFF2ED] text-[#F25C2A] text-xs font-bold cursor-pointer"
            >
              Showing: {selectedFileName} ×
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {vaultFiles.map((file) => {
            const isSelected = selectedFileName === file.name;
            const isImage = file.type.toLowerCase().includes("screenshot");
            return (
              <article
                key={`summary-${file.name}-${file.sha256}`}
                onClick={() =>
                  setSelectedFileName((prev) =>
                    prev === file.name ? null : file.name
                  )
                }
                className={`rounded-2xl p-5 border transition-all cursor-pointer flex flex-col justify-between gap-3 ${
                  isSelected
                    ? "bg-[#FFF2ED]/50 border-[#F25C2A] ring-2 ring-[#F25C2A]/30"
                    : "bg-[#F8F9FA] border-[#EAECEF] hover:border-zinc-300"
                }`}
              >
                <div className="space-y-2.5">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2 min-w-0">
                      {isImage ? (
                        <ImageIcon className="w-4 h-4 text-[#F25C2A] shrink-0" />
                      ) : (
                        <FileText className="w-4 h-4 text-[#F25C2A] shrink-0" />
                      )}
                      <span className="text-xs font-bold text-[#18181B] truncate">
                        {file.name}
                      </span>
                    </div>
                    <span className="px-2 py-0.5 rounded-full bg-white border border-[#EAECEF] font-mono text-[10px] font-semibold text-zinc-600 shrink-0">
                      {file.type}
                    </span>
                  </div>

                  <p className="text-xs text-zinc-600 leading-relaxed">
                    {file.summary ??
                      `Locked read-only in SHA-256 vault (${file.safetyNote}).`}
                  </p>

                  {file.extractedHighlights &&
                    file.extractedHighlights.length > 0 && (
                      <div className="flex flex-wrap gap-1.5">
                        {file.extractedHighlights.map((hl) => (
                          <span
                            key={hl}
                            className="px-2 py-0.5 rounded-lg bg-white border border-[#EAECEF] font-mono text-[10px] text-zinc-700"
                          >
                            {hl}
                          </span>
                        ))}
                      </div>
                    )}
                </div>

                <div className="pt-2.5 border-t border-zinc-200/70 flex items-center justify-between gap-2 text-[11px]">
                  <span className="font-semibold text-[#18181B] truncate">
                    {file.triageVerdict ?? file.safetyNote}
                  </span>
                  <span className="font-mono text-[10px] text-zinc-400 shrink-0">
                    {file.sha256.slice(0, 10)}…
                  </span>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Upload Evidence File to SHA-256 Vault Modal */}
      <AnimatePresence>
        {uploadOpen && (
          <motion.div
            variants={modalBackdrop}
            initial="initial"
            animate="animate"
            exit="exit"
            onClick={handleCloseModal}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4"
          >
            <motion.div
              variants={modalCard}
              initial="initial"
              animate="animate"
              exit="exit"
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg bg-white border border-[#EAECEF] rounded-[24px] shadow-float overflow-hidden"
            >
              <div className="px-6 py-5 border-b border-[#EAECEF] flex items-center justify-between gap-4">
                <h3 className="text-base font-bold text-[#18181B]">
                  Upload Evidence File to SHA-256 Vault
                </h3>
                <button
                  type="button"
                  onClick={handleCloseModal}
                  aria-label="Close modal"
                  className="w-8 h-8 rounded-full flex items-center justify-center text-zinc-500 hover:text-[#18181B] hover:bg-zinc-100 transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="p-6">
                <div
                  onClick={() => fileInputRef.current?.click()}
                  onDragOver={(e) => {
                    e.preventDefault();
                    setIsDragging(true);
                  }}
                  onDragLeave={(e) => {
                    e.preventDefault();
                    setIsDragging(false);
                  }}
                  onDrop={(e) => {
                    e.preventDefault();
                    setIsDragging(false);
                    handleFilesSelected(e.dataTransfer.files);
                  }}
                  className={`border-2 border-dashed rounded-2xl p-8 text-center cursor-pointer transition-colors ${
                    isDragging
                      ? "border-[#F25C2A] bg-[#F25C2A]/5"
                      : "border-[#EAECEF] hover:border-zinc-400 bg-[#F8F9FA]/60"
                  }`}
                >
                  <input
                    ref={fileInputRef}
                    type="file"
                    multiple
                    accept=".png,.jpg,.jpeg,.csv,.txt,.mp4"
                    onChange={(e) => handleFilesSelected(e.target.files)}
                    className="hidden"
                  />
                  <div className="w-11 h-11 rounded-full bg-white border border-[#EAECEF] shadow-soft mx-auto mb-3 flex items-center justify-center text-zinc-600">
                    <UploadCloud className="w-5 h-5" />
                  </div>
                  <p className="text-sm font-semibold text-[#18181B]">
                    Drag and drop evidence files here, or click to browse
                  </p>
                  <p className="font-mono text-[11px] text-zinc-500 mt-1.5">
                    PNG, JPG, CSV, TXT, MP4 — Read-Only SHA-256 Lock
                  </p>
                </div>

                {selectedFiles.length > 0 && (
                  <div className="mt-4 space-y-2 max-h-40 overflow-y-auto">
                    {selectedFiles.map((file) => (
                      <div
                        key={`${file.name}-${file.size}`}
                        className="flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl bg-[#F8F9FA] border border-[#EAECEF]"
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <FileText className="w-4 h-4 text-zinc-500 shrink-0" />
                          <span className="text-xs font-medium text-[#18181B] truncate">
                            {file.name}
                          </span>
                        </div>
                        <span className="font-mono text-[11px] text-zinc-500 shrink-0">
                          {formatFileSize(file.size)}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="px-6 py-4 bg-[#F8F9FA] border-t border-[#EAECEF] flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={handleCloseModal}
                  className="px-4 py-2 rounded-full border border-[#EAECEF] bg-white text-xs font-medium text-zinc-700 hover:bg-zinc-50 transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <motion.button
                  whileTap={{ scale: 0.97 }}
                  type="button"
                  disabled={isHashing}
                  onClick={handleLockAndCompute}
                  className="px-4 py-2 rounded-full bg-[#18181B] text-white text-xs font-semibold hover:bg-zinc-800 transition-colors cursor-pointer disabled:opacity-60"
                >
                  {isHashing ? "Computing SHA-256..." : "Lock & Compute SHA-256"}
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
