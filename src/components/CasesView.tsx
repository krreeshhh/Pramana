"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  FileUp,
  FolderPlus,
  Lock,
  LogOut,
  UploadCloud,
} from "lucide-react";
import { CaseDirectoryItem } from "@/types/pramana";
import { PramanaLogo } from "./PramanaLogo";
import { pageTransition, staggerContainer, staggerItem } from "@/lib/animations";

interface CasesViewProps {
  officerName: string;
  officerInitials: string;
  cases: CaseDirectoryItem[];
  onLogout: () => void;
  onOpenCase: (caseId: string) => void;
  onCreateCase: (newCase: CaseDirectoryItem) => void;
  onToast: (msg: string) => void;
}

export function CasesView({
  officerName,
  officerInitials,
  cases,
  onLogout,
  onOpenCase,
  onCreateCase,
  onToast,
}: CasesViewProps) {
  const uploadSectionRef = useRef<HTMLElement>(null);
  const idInputRef = useRef<HTMLInputElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [newCaseId, setNewCaseId] = useState("SBIC-2026-0419");
  const [newCaseCategory, setNewCaseCategory] = useState(
    "Digital Arrest & UPI Money Fraud"
  );
  const [newCaseTitle, setNewCaseTitle] = useState(
    "₹45,000 UPI Fraud with Mule Account (PRM-2026-042)"
  );
  const [newCaseDevice, setNewCaseDevice] = useState(
    "e-Sakshya Sealed Pen Drive #04"
  );
  const [newCaseCustodian, setNewCaseCustodian] = useState(
    "HC A. Verma (Cyber Helpdesk)"
  );
  const [pickedFilesCount, setPickedFilesCount] = useState(0);
  const [pickedFilesLabel, setPickedFilesLabel] = useState(
    "Sample Files Ready: 6 Practice Evidence Files"
  );

  const handleToggleUploadBox = () => {
    uploadSectionRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "center",
    });
    setTimeout(() => idInputRef.current?.focus(), 300);
  };

  const handleFilesPicked = (files: FileList | null) => {
    if (!files || files.length === 0) return;
    setPickedFilesCount(files.length);
    const names = Array.from(files)
      .slice(0, 3)
      .map((f) => f.name)
      .join(", ");
    const extra = files.length > 3 ? ` +${files.length - 3} more` : "";
    setPickedFilesLabel(`Selected (${files.length}): ${names}${extra}`);
    onToast(`${files.length} file(s) ready to lock with SHA-256`);
  };

  const handleCreateAndOpen = () => {
    const id = newCaseId.trim() || "SBIC-2026-0419";
    const title = newCaseTitle.trim() || "New Cyber Fraud Case";
    const addedFiles = pickedFilesCount > 0 ? pickedFilesCount : 6;

    onCreateCase({
      id,
      title,
      category: newCaseCategory,
      files: addedFiles,
      verified: 0,
      contradictions: 2,
      status: "Newly Added",
      officerNotes: "New case files saved — waiting for officer check",
    });
  };

  return (
    <motion.div
      variants={pageTransition}
      initial="initial"
      animate="animate"
      exit="exit"
      className="w-full min-h-screen bg-[#F4F5F7] p-4 sm:p-6 lg:px-8 lg:py-6 flex flex-col gap-5"
    >
      {/* Top Header */}
      <header className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 bg-white px-4 py-2 rounded-full shadow-soft border border-[#EAECEF]">
          <PramanaLogo size="sm" />
          <span className="font-bold text-[17px] tracking-tight text-zinc-900">
            Pramana
          </span>
          <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-zinc-100 text-zinc-600">
            Case List
          </span>
        </div>

        <div className="flex items-center gap-2.5">
          <div className="bg-white pl-3 pr-3.5 py-1.5 rounded-full shadow-soft border border-[#EAECEF] flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-full bg-zinc-900 text-white font-bold text-[11px] flex items-center justify-center">
              {officerInitials}
            </div>
            <span className="text-xs font-bold text-zinc-900">
              {officerName}
            </span>
          </div>
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            type="button"
            onClick={onLogout}
            className="px-3.5 py-2 rounded-full bg-white hover:bg-zinc-100 border border-[#EAECEF] shadow-soft text-xs font-semibold text-zinc-700 flex items-center gap-1.5 cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Logout</span>
          </motion.button>
        </div>
      </header>

      {/* Title & New Case CTA */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-zinc-900">
            Your Investigation Cases
          </h1>
          <p className="text-xs text-zinc-500 mt-0.5">
            Click any case box below to check its evidence, or add a new case
            and upload files.
          </p>
        </div>
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.97 }}
          type="button"
          onClick={handleToggleUploadBox}
          className="px-5 py-2.5 rounded-full bg-[#F25C2A] hover:brightness-110 text-white text-xs font-bold flex items-center gap-2 shadow-sm transition-all self-start sm:self-auto cursor-pointer"
        >
          <FolderPlus className="w-4 h-4" />
          <span>+ Add New Case &amp; Files</span>
        </motion.button>
      </div>

      {/* EXISTING CASES GRID */}
      <motion.section
        variants={staggerContainer}
        initial="initial"
        animate="animate"
        className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 lg:gap-5"
      >
        {cases.map((c) => (
          <motion.div
            key={c.id}
            variants={staggerItem}
            whileHover={{ y: -4, transition: { duration: 0.18 } }}
            whileTap={{ scale: 0.99 }}
            onClick={() => onOpenCase(c.id)}
            className="bg-white rounded-[24px] p-5 shadow-soft border border-[#EAECEF] hover:border-zinc-900 hover:shadow-float transition-colors cursor-pointer flex flex-col justify-between gap-4 group"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-xs font-extrabold text-zinc-900 bg-[#F4F5F7] px-2.5 py-1 rounded-full">
                  {c.id}
                </span>
                <span
                  className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold ${
                    c.contradictions > 1
                      ? "bg-[#FFF2ED] text-[#F25C2A]"
                      : "bg-emerald-50 text-emerald-700"
                  }`}
                >
                  {c.status}
                </span>
              </div>
              <h3 className="text-sm font-bold text-zinc-900 mt-3 group-hover:text-[#F25C2A] transition-colors">
                {c.title}
              </h3>
              <p className="text-[11px] text-zinc-500 mt-1">{c.category}</p>
              {c.modalities && c.modalities.length > 0 && (
                <div className="flex flex-wrap items-center gap-1.5 mt-2.5">
                  {c.modalities.map((mod) => (
                    <span
                      key={mod}
                      className={`px-2 py-0.5 rounded-full font-mono text-[10px] font-bold ${
                        mod === "Video"
                          ? "bg-indigo-50 text-indigo-700"
                          : mod === "Audio"
                          ? "bg-amber-50 text-amber-800"
                          : mod === "Text"
                          ? "bg-emerald-50 text-emerald-700"
                          : "bg-zinc-100 text-zinc-800"
                      }`}
                    >
                      {mod}
                    </span>
                  ))}
                </div>
              )}
              <p className="text-[11px] text-zinc-600 mt-2 bg-[#F8F9FA] px-2.5 py-1.5 rounded-xl border border-zinc-100">
                {c.officerNotes}
              </p>
            </div>
            <div className="pt-3 border-t border-zinc-100 flex items-center justify-between text-[11px]">
              <span className="font-bold text-zinc-800">
                {c.files} Safe Files • {c.verified} Checked
              </span>
              <span className="px-3 py-1 rounded-full bg-zinc-900 group-hover:bg-[#F25C2A] text-white font-bold transition-colors">
                Open Case →
              </span>
            </div>
          </motion.div>
        ))}
      </motion.section>

      {/* DEDICATED CASE DETAILS & MULTI-MODAL UPLOAD SECTION */}
      <section
        ref={uploadSectionRef}
        className="bg-white rounded-[24px] p-5 sm:p-6 shadow-soft border border-[#EAECEF] space-y-5"
      >
        <div className="flex items-center justify-between border-b border-[#EAECEF] pb-3.5">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-full bg-[#F25C2A] flex items-center justify-center text-white">
              <UploadCloud className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-base font-bold text-zinc-900">
                Add New Case &amp; Upload Evidence Files
              </h2>
              <p className="text-[11px] text-zinc-500">
                Original files are saved safely with a digital lock (SHA-256) so
                nothing can be altered
              </p>
            </div>
          </div>
          <span className="px-2.5 py-1 rounded-full bg-zinc-100 text-zinc-600 text-[11px] font-semibold">
            Ready
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          {/* Left 6 Cols: Case Metadata Form */}
          <div className="lg:col-span-6 space-y-3.5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] font-bold text-zinc-700 mb-1">
                  FIR / 1930 Complaint Number
                </label>
                <input
                  ref={idInputRef}
                  type="text"
                  value={newCaseId}
                  onChange={(e) => setNewCaseId(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl bg-[#F8F9FA] border border-[#EAECEF] font-mono text-xs font-bold text-zinc-900 focus:outline-none focus:border-zinc-900 focus:bg-white transition-colors"
                />
              </div>
              <div>
                <label className="block text-[11px] font-bold text-zinc-700 mb-1">
                  Type of Crime
                </label>
                <select
                  value={newCaseCategory}
                  onChange={(e) => setNewCaseCategory(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl bg-[#F8F9FA] border border-[#EAECEF] text-xs font-semibold text-zinc-900 focus:outline-none focus:border-zinc-900 focus:bg-white transition-colors"
                >
                  <option value="Digital Arrest & UPI Money Fraud">
                    Digital Arrest &amp; UPI Money Fraud
                  </option>
                  <option value="Fake Trading App & Bank Receipt Fraud">
                    Fake Trading App &amp; Bank Receipt Fraud
                  </option>
                  <option value="SIM Card Fraud & Mobile IP Check">
                    SIM Card Fraud &amp; Mobile IP Check
                  </option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-bold text-zinc-700 mb-1">
                Case Title / Short Summary
              </label>
              <input
                type="text"
                value={newCaseTitle}
                onChange={(e) => setNewCaseTitle(e.target.value)}
                className="w-full px-3.5 py-2 rounded-xl bg-[#F8F9FA] border border-[#EAECEF] text-xs font-medium text-zinc-900 focus:outline-none focus:border-zinc-900 focus:bg-white transition-colors"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] font-bold text-zinc-700 mb-1">
                  Where Files Came From (Seized Item)
                </label>
                <input
                  type="text"
                  value={newCaseDevice}
                  onChange={(e) => setNewCaseDevice(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl bg-[#F8F9FA] border border-[#EAECEF] text-xs font-medium text-zinc-900 focus:outline-none focus:border-zinc-900 focus:bg-white transition-colors"
                />
              </div>
              <div>
                <label className="block text-[11px] font-bold text-zinc-700 mb-1">
                  Officer Keeping Original Files (Malkhana / Desk)
                </label>
                <input
                  type="text"
                  value={newCaseCustodian}
                  onChange={(e) => setNewCaseCustodian(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl bg-[#F8F9FA] border border-[#EAECEF] text-xs font-medium text-zinc-900 focus:outline-none focus:border-zinc-900 focus:bg-white transition-colors"
                />
              </div>
            </div>
          </div>

          {/* Right 6 Cols: Multi-Modal File Dropzone & Launch */}
          <div className="lg:col-span-6 flex flex-col justify-between gap-3">
            <div
              onClick={() => fileInputRef.current?.click()}
              className="flex-1 rounded-2xl border-2 border-dashed border-zinc-300 hover:border-[#F25C2A] bg-[#F8F9FA] hover:bg-[#FFF2ED]/40 p-5 flex flex-col items-center justify-center text-center cursor-pointer transition-all"
            >
              <input
                ref={fileInputRef}
                type="file"
                multiple
                onChange={(e) => handleFilesPicked(e.target.files)}
                className="hidden"
              />
              <div className="w-10 h-10 rounded-full bg-white shadow-xs border border-[#EAECEF] flex items-center justify-center text-[#F25C2A] mb-2">
                <FileUp className="w-5 h-5" />
              </div>
              <div className="text-xs font-bold text-zinc-900">
                Click here to choose case files from your PC
              </div>
              <div className="text-[11px] text-zinc-500 mt-1">
                Payment Screenshots (.png/.jpg), Bank Statements (.csv), Mobile
                IP Logs (.csv), WhatsApp Chats (.txt), Call Recordings
                (.wav/.mp3), CCTV Videos (.mp4)
              </div>
              <div className="mt-2.5 px-3 py-1 rounded-full bg-white border border-[#EAECEF] text-[11px] font-semibold text-zinc-700">
                {pickedFilesLabel}
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-[11px] text-zinc-500 flex items-center gap-1.5">
                <Lock className="w-3.5 h-3.5 text-emerald-600" />
                Automatic File Lock (SHA-256) &amp; Time Log
              </span>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                type="button"
                onClick={handleCreateAndOpen}
                className="px-5 py-2.5 rounded-full bg-[#18181B] hover:bg-zinc-800 text-white text-xs font-bold flex items-center gap-2 shadow-sm cursor-pointer"
              >
                <span>Save Files &amp; Open Case</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </motion.button>
            </div>
          </div>
        </div>
      </section>
    </motion.div>
  );
}
