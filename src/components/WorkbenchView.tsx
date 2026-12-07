"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Folder,
  Landmark,
  Lock,
  Plus,
  Radio,
  ScanLine,
  Search,
  SlidersHorizontal,
} from "lucide-react";
import {
  CaseDirectoryItem,
  OverrideStats,
  QueueFilter,
  TriageItem,
  WorkbenchTab,
} from "@/types/pramana";
import { BenchmarkTab } from "./BenchmarkTab";
import { ArchitectureTab } from "./ArchitectureTab";
import { VaultTab } from "./VaultTab";
import { TimelineTab } from "./TimelineTab";
import { QaTab } from "./QaTab";
import { pageTransition, tabTransition } from "@/lib/animations";

interface WorkbenchViewProps {
  officerName: string;
  officerInitials: string;
  activeCase: CaseDirectoryItem;
  triageItems: TriageItem[];
  totalFiles: number;
  verifiedCount: number;
  totalClaims: number;
  overrideStats: OverrideStats;
  onBackToCases: () => void;
  onOpenReviewModal: (index: number) => void;
  onOpenExportModal: () => void;
  onIngestExhibit: () => void;
  onToast: (msg: string) => void;
}

const FILTER_LABELS: Record<QueueFilter, string> = {
  ALL: "All",
  NEAR_MATCH: "1-Digit Typo",
  CONTRADICTED: "Mismatches",
  CGNAT_BLOCKED: "Shared IP",
  MEDIA_LEAD: "Audio / Video",
  CORROBORATED: "Confirmed",
  RECEIPT: "Images",
  LEDGER: "Text / CSV",
  IPDR: "Audio / Video",
};

const FILTER_CYCLE: QueueFilter[] = [
  "ALL",
  "NEAR_MATCH",
  "CONTRADICTED",
  "CGNAT_BLOCKED",
  "MEDIA_LEAD",
  "CORROBORATED",
];

const NAV_TABS: { id: WorkbenchTab; label: string }[] = [
  { id: "Overview", label: "Overview" },
  { id: "Evidence Vault", label: "Original Files" },
  { id: "Timeline", label: "Time Order" },
  { id: "Read-Only Q&A", label: "Ask Questions" },
];

const INFO_TABS: { id: WorkbenchTab; label: string }[] = [
  { id: "Benchmark", label: "Why Pramana (Test)" },
  { id: "Architecture", label: "Architecture" },
];

export function WorkbenchView({
  officerName,
  officerInitials,
  activeCase,
  triageItems,
  totalFiles,
  verifiedCount,
  totalClaims,
  overrideStats,
  onBackToCases,
  onOpenReviewModal,
  onOpenExportModal,
  onIngestExhibit,
  onToast,
}: WorkbenchViewProps) {
  const [activeTab, setActiveTab] = useState<WorkbenchTab>("Overview");
  const [currentFilter, setCurrentFilter] = useState<QueueFilter>("ALL");
  const [searchQuery, setSearchQuery] = useState("");
  const searchInputRef = useRef<HTMLInputElement>(null);

  const pendingCount = triageItems.filter(
    (i) => i.status === "Needs Check" || i.status === "Stopped"
  ).length;
  const progressPct =
    totalClaims > 0
      ? Math.min(100, Math.round((verifiedCount / totalClaims) * 100))
      : 0;

  const handleSwitchTab = (tab: WorkbenchTab) => {
    setActiveTab(tab);
    if (tab === "Contradictions") {
      setCurrentFilter("CONTRADICTED");
    } else if (tab === "Overview") {
      setCurrentFilter("ALL");
    }
  };

  const handleFilterQueue = (state: QueueFilter) => {
    const next = currentFilter === state && state !== "ALL" ? "ALL" : state;
    setCurrentFilter(next);
    onToast(`Showing: ${FILTER_LABELS[next]}`);
  };

  const handleCycleFilter = () => {
    const idx = FILTER_CYCLE.indexOf(currentFilter);
    const next = FILTER_CYCLE[(idx + 1) % FILTER_CYCLE.length];
    handleFilterQueue(next);
  };

  const screenshotItems = triageItems.filter(
    (i) => i.sourceType === "Screenshot"
  );
  const textItems = triageItems.filter(
    (i) =>
      i.mediaKind === "chat" ||
      i.mediaKind === "ipdr" ||
      i.sourceType === "Text / CSV" ||
      i.sourceType === "Hinglish Chat" ||
      i.sourceType === "Mobile IP Log"
  );
  const mediaItems = triageItems.filter(
    (i) => i.mediaKind === "audio" || i.mediaKind === "video"
  );

  const pendingIndices = triageItems
    .map((item, idx) =>
      item.status === "Needs Check" || item.status === "Stopped" ? idx : -1
    )
    .filter((idx) => idx !== -1);

  const nextPendingIndex = pendingIndices[0] ?? 0;
  const secondPendingIndex =
    pendingIndices[1] ?? (triageItems.length > 1 ? 1 : 0);
  const primaryInspectItem = triageItems[nextPendingIndex] ?? triageItems[0];
  const secondaryInspectItem =
    triageItems[secondPendingIndex] ?? primaryInspectItem;

  const filteredItems = triageItems.filter((item) => {
    const q = searchQuery.toLowerCase();
    const matchesQuery =
      item.id.toLowerCase().includes(q) ||
      item.source.toLowerCase().includes(q) ||
      item.claim.toLowerCase().includes(q) ||
      item.detail.toLowerCase().includes(q);
    if (!matchesQuery) return false;
    if (currentFilter === "ALL") return true;
    if (currentFilter === "RECEIPT") return item.sourceType === "Screenshot";
    if (currentFilter === "LEDGER")
      return (
        item.mediaKind === "chat" ||
        item.mediaKind === "ipdr" ||
        item.sourceType === "Text / CSV" ||
        item.sourceType === "Hinglish Chat" ||
        item.sourceType === "Mobile IP Log"
      );
    if (currentFilter === "CORROBORATED")
      return (
        item.state === "CORROBORATED" ||
        item.status === "Verified" ||
        item.status === "Corrected"
      );
    if (currentFilter === "IPDR")
      return item.mediaKind === "audio" || item.mediaKind === "video";
    return item.state === currentFilter;
  });

  const isOverviewGroup =
    activeTab === "Overview" || activeTab === "Contradictions";

  return (
    <motion.div
      variants={pageTransition}
      initial="initial"
      animate="animate"
      exit="exit"
      className="w-full min-h-[calc(100vh-36px)] bg-[#F4F5F7] px-4 sm:px-6 lg:px-8 py-5 flex flex-col gap-5"
    >
      {/* TOP NAVIGATION BAR (Matches Stitch Screenshots) */}
      <header className="flex flex-wrap items-center justify-between gap-3 shrink-0">
        {/* Left: Brand Pill + Back to Cases Button */}
        <div className="order-1 flex items-center gap-2">
          <button
            type="button"
            onClick={onBackToCases}
            title="Back to Case List"
            className="flex items-center gap-2 bg-white px-3.5 sm:px-4 py-2 rounded-full shadow-soft border border-[#EAECEF] cursor-pointer hover:border-zinc-300 transition-all"
          >
            <span className="w-2 h-2 rounded-full bg-[#F25C2A]" />
            <span className="font-bold text-xs tracking-tight text-zinc-900">
              Pramana
            </span>
            <span className="text-[11px] font-mono text-zinc-400">v0.1</span>
          </button>

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            type="button"
            onClick={onBackToCases}
            className="px-3 sm:px-3.5 py-2 rounded-full bg-white hover:bg-zinc-50 border border-[#EAECEF] shadow-soft text-xs font-medium text-zinc-800 flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
          >
            <ArrowLeft className="w-3.5 h-3.5 text-zinc-500" />
            <span>All Cases</span>
          </motion.button>
        </div>

        {/* Center: Floating White Pill Navigation Tabs (Full width row on mobile & tablet) */}
        <nav
          aria-label="Main Menu"
          className="order-3 xl:order-2 w-full xl:w-auto bg-white p-1.5 rounded-full shadow-soft border border-[#EAECEF] flex items-center gap-1 overflow-x-auto no-scrollbar"
        >
          {NAV_TABS.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => handleSwitchTab(tab.id)}
                className={`relative px-4 py-1.5 rounded-full text-xs transition-colors whitespace-nowrap flex items-center gap-1.5 cursor-pointer ${
                  isActive
                    ? "font-semibold text-white"
                    : "font-medium text-zinc-600 hover:text-zinc-900 hover:bg-zinc-100"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeNavPill"
                    transition={{ type: "spring", stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-[#18181B]"
                  />
                )}
                <span className="relative z-10">{tab.label}</span>
              </button>
            );
          })}
          <button
            type="button"
            onClick={onOpenExportModal}
            className="px-4 py-1.5 rounded-full text-xs font-medium text-zinc-600 hover:text-zinc-900 hover:bg-zinc-100 transition-all whitespace-nowrap cursor-pointer"
          >
            Court Checklist
          </button>
          {INFO_TABS.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => handleSwitchTab(tab.id)}
                className={`relative px-4 py-1.5 rounded-full text-xs transition-colors whitespace-nowrap flex items-center gap-1.5 cursor-pointer ${
                  isActive
                    ? "font-semibold text-white"
                    : "font-medium text-zinc-600 hover:text-zinc-900 hover:bg-zinc-100"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeNavPill"
                    transition={{ type: "spring", stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-[#18181B]"
                  />
                )}
                <span className="relative z-10">{tab.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Right: Officer Profile Pill */}
        <div
          onClick={onBackToCases}
          className="order-2 xl:order-3 bg-white pl-2 pr-3 sm:pr-4 py-1.5 rounded-full shadow-soft border border-[#EAECEF] flex items-center gap-2 sm:gap-2.5 cursor-pointer hover:border-zinc-300 transition-colors"
        >
          <div className="w-7 h-7 rounded-full bg-[#18181B] text-white font-bold text-[11px] flex items-center justify-center">
            {officerInitials}
          </div>
          <div className="hidden sm:block leading-tight">
            <div className="text-xs font-semibold text-zinc-900">
              {officerName}
            </div>
            <div className="text-[10px] font-mono text-zinc-400">
              Offline PC • Safe
            </div>
          </div>
        </div>
      </header>

      {/* MAIN CONTENT */}
      <main className="flex-1 flex flex-col gap-6 min-w-0">
        {/* GREETING & CONTEXT HEADER */}
        {activeTab === "Evidence Vault" ? (
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-medium text-zinc-500 mb-1">
                Good morning, {officerName}
              </p>
              <h1 className="text-2xl sm:text-3xl font-bold text-[#18181B] tracking-tight">
                Case {activeCase.id}
              </h1>
            </div>
          </div>
        ) : activeTab === "Timeline" ? (
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h1 className="text-2xl sm:text-[26px] font-bold tracking-tight text-zinc-900">
                Good morning, {officerName}
              </h1>
              <p className="text-xs text-zinc-500 mt-1">
                Reviewing chronological evidence intervals and clock drift
                boundaries.
              </p>
            </div>
            <div className="bg-white border border-[#EAECEF] rounded-full px-4 py-1.5 shadow-soft flex items-center gap-2">
              <span className="text-[11px] font-mono text-zinc-400">
                CASE ID
              </span>
              <span className="text-xs font-mono font-bold text-zinc-900">
                {activeCase.id}
              </span>
            </div>
          </div>
        ) : activeTab === "Read-Only Q&A" ? (
          <div className="max-w-4xl mx-auto w-full flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-[11px] font-mono uppercase tracking-wider text-zinc-500 mb-1">
                Read-Only Verified Q&amp;A
              </p>
              <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-900">
                Good morning, {officerName}
              </h1>
            </div>
            <div className="bg-white border border-[#EAECEF] rounded-full px-4 py-1.5 shadow-soft flex items-center gap-2">
              <Folder className="w-3.5 h-3.5 text-zinc-400" />
              <span className="text-xs font-mono font-semibold text-zinc-900">
                Case {activeCase.id}
              </span>
            </div>
          </div>
        ) : (
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-3">
            <div>
              <h1 className="text-2xl sm:text-[28px] font-bold tracking-tight text-zinc-900 leading-tight">
                Good morning, {officerName}
              </h1>
              <p className="text-xs text-zinc-500 mt-1">
                Case{" "}
                <span className="font-mono font-bold text-zinc-900">
                  {activeCase.id}
                </span>{" "}
                ({activeCase.title})
              </p>
            </div>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              type="button"
              onClick={onIngestExhibit}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#18181B] hover:bg-zinc-800 text-white shadow-xs text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap self-start md:self-auto"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add New File</span>
            </motion.button>
          </div>
        )}

        {/* ANIMATED TAB CONTENT */}
        <AnimatePresence mode="wait">
          {isOverviewGroup && (
            <motion.div
              key="overview"
              variants={tabTransition}
              initial="initial"
              animate="animate"
              exit="exit"
              className="flex-1 flex flex-col gap-6"
            >
              {/* TOP ROW: 3 EQUAL COLUMNS on XL, 2+1 on Tablet, 1-col on Mobile */}
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-6 items-stretch">
                {/* COLUMN 1: EXHIBIT VAULT */}
                <section className="bg-white rounded-[24px] p-6 shadow-soft border border-[#EAECEF] flex flex-col justify-between gap-5">
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h2 className="text-base font-bold text-zinc-900">
                          Exhibit Vault
                        </h2>
                        <p className="text-xs text-zinc-500 mt-0.5">
                          {activeCase.modalitySummary ?? "Synthetic Test Dataset"}
                        </p>
                      </div>
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#F8F9FA] border border-[#EAECEF] font-mono text-[11px] font-semibold text-zinc-700 whitespace-nowrap shrink-0">
                        <Lock className="w-3 h-3 text-zinc-500" />
                        SHA-256 Locked
                      </span>
                    </div>

                    <div className="mt-4 flex items-center gap-2.5 flex-wrap">
                      <span className="text-2xl font-extrabold tracking-tight text-zinc-900 whitespace-nowrap">
                        {activeCase.id === "PRM-2026-042"
                          ? `${totalFiles} Receipts`
                          : `${totalFiles} Files`}
                      </span>
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-sky-100 text-sky-800 text-[11px] font-bold whitespace-nowrap">
                        {triageItems.length} Queue Items
                      </span>
                    </div>

                    {/* Two Pill Action Buttons */}
                    <div className="grid grid-cols-2 gap-2.5 mt-4">
                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.97 }}
                        type="button"
                        onClick={() => onOpenReviewModal(nextPendingIndex)}
                        className="py-2.5 px-4 rounded-full bg-[#18181B] hover:bg-zinc-800 text-white text-xs font-semibold flex items-center justify-center shadow-xs transition-colors cursor-pointer whitespace-nowrap"
                      >
                        Check File
                      </motion.button>
                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.97 }}
                        type="button"
                        onClick={onOpenExportModal}
                        className={`py-2.5 px-4 rounded-full text-xs font-semibold flex items-center justify-center transition-colors cursor-pointer whitespace-nowrap ${
                          pendingCount === 0
                            ? "bg-emerald-600 hover:bg-emerald-700 text-white"
                            : "bg-[#F4F5F7] hover:bg-zinc-200/80 text-zinc-800 border border-[#EAECEF]"
                        }`}
                      >
                        {pendingCount === 0
                          ? "Download Ready"
                          : `Download (${pendingCount} Left)`}
                      </motion.button>
                    </div>
                  </div>

                  {/* 3 Source Sub-cards */}
                  <div className="grid grid-cols-3 gap-2.5">
                    <div
                      onClick={() => handleFilterQueue("RECEIPT")}
                      className={`p-3 rounded-2xl bg-[#F8F9FA] hover:bg-[#FFF2ED]/60 border cursor-pointer transition-all min-w-0 ${
                        currentFilter === "RECEIPT"
                          ? "border-[#F25C2A] ring-2 ring-[#F25C2A]/30"
                          : "border-[#EAECEF]"
                      }`}
                    >
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-[10px] font-medium text-zinc-500 truncate">
                          Images
                        </span>
                        <ScanLine className="w-3 h-3 text-zinc-400 shrink-0" />
                      </div>
                      <div className="text-sm font-extrabold text-zinc-900">
                        {screenshotItems.length}{" "}
                        {screenshotItems.length === 1 ? "img" : "imgs"}
                      </div>
                    </div>

                    <div
                      onClick={() => handleFilterQueue("LEDGER")}
                      className={`p-3 rounded-2xl bg-[#F8F9FA] hover:bg-[#FFF2ED]/60 border cursor-pointer transition-all min-w-0 ${
                        currentFilter === "LEDGER"
                          ? "border-[#F25C2A] ring-2 ring-[#F25C2A]/30"
                          : "border-[#EAECEF]"
                      }`}
                    >
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-[10px] font-medium text-zinc-500 truncate">
                          Text / CSV
                        </span>
                        <Landmark className="w-3 h-3 text-zinc-400 shrink-0" />
                      </div>
                      <div className="text-sm font-extrabold text-zinc-900">
                        {textItems.length}{" "}
                        {textItems.length === 1 ? "file" : "files"}
                      </div>
                    </div>

                    <div
                      onClick={() => handleFilterQueue("IPDR")}
                      className={`p-3 rounded-2xl bg-[#F8F9FA] hover:bg-[#FFF2ED]/60 border cursor-pointer transition-all min-w-0 ${
                        currentFilter === "IPDR"
                          ? "border-[#F25C2A] ring-2 ring-[#F25C2A]/30"
                          : "border-[#EAECEF]"
                      }`}
                    >
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-[10px] font-medium text-zinc-500 truncate">
                          Audio / Video
                        </span>
                        <Radio className="w-3 h-3 text-zinc-400 shrink-0" />
                      </div>
                      <div className="text-sm font-extrabold text-zinc-900">
                        {mediaItems.length}{" "}
                        {mediaItems.length === 1 ? "clip" : "clips"}
                      </div>
                    </div>
                  </div>
                </section>

                {/* COLUMN 2: OFFICER CHECK PROGRESS */}
                <section className="bg-white rounded-[24px] p-6 shadow-soft border border-[#EAECEF] flex flex-col justify-between gap-4">
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <h2 className="text-base font-bold text-zinc-900">
                        Officer Check Progress
                      </h2>
                      <span className="text-xs font-mono font-bold text-[#F25C2A] whitespace-nowrap">
                        {progressPct}%
                      </span>
                    </div>

                    <div className="w-full h-3.5 rounded-full bg-striped-track overflow-hidden p-0.5">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${progressPct}%` }}
                        transition={{
                          duration: 0.5,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        className="h-full rounded-full bg-striped-orange"
                      />
                    </div>

                    <p className="mt-3 text-xs text-zinc-500">
                      <strong className="font-extrabold text-zinc-900">
                        {verifiedCount}
                      </strong>{" "}
                      items checked out of{" "}
                      <strong className="font-bold text-zinc-900">
                        {totalClaims} Items
                      </strong>
                    </p>
                  </div>

                  {/* 3 Decision Stat Boxes */}
                  <div className="grid grid-cols-3 gap-2.5 text-center">
                    <div className="rounded-2xl bg-[#F8F9FA] border border-[#EAECEF] py-3 px-2">
                      <div className="text-lg font-extrabold text-zinc-900">
                        {overrideStats.verified}
                      </div>
                      <div className="text-[11px] text-zinc-500 mt-0.5">
                        Confirmed
                      </div>
                    </div>
                    <div className="rounded-2xl bg-[#F8F9FA] border border-[#EAECEF] py-3 px-2">
                      <div className="text-lg font-extrabold text-zinc-900">
                        {overrideStats.corrected}
                      </div>
                      <div className="text-[11px] text-zinc-500 mt-0.5">
                        Fixed by Officer
                      </div>
                    </div>
                    <div className="rounded-2xl bg-[#F8F9FA] border border-[#EAECEF] py-3 px-2">
                      <div className="text-lg font-extrabold text-zinc-900">
                        {overrideStats.rejected}
                      </div>
                      <div className="text-[11px] text-zinc-500 mt-0.5">
                        Rejected
                      </div>
                    </div>
                  </div>
                </section>

                {/* COLUMN 3: LOOK FIRST, AI SECOND (2 Stacked Full-Width Cards) */}
                <section className="md:col-span-2 xl:col-span-1 bg-white rounded-[24px] p-5 sm:p-6 shadow-soft border border-[#EAECEF] flex flex-col justify-between gap-4">
                  <div className="flex items-center justify-between gap-2">
                    <h2 className="text-base font-bold text-zinc-900 truncate">
                      Look First, AI Second
                    </h2>
                    <button
                      type="button"
                      onClick={() => onOpenReviewModal(nextPendingIndex)}
                      className="px-3 py-1 rounded-full bg-[#F8F9FA] hover:bg-zinc-200 border border-[#EAECEF] text-[11px] font-semibold text-zinc-800 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                    >
                      + Check Next
                    </button>
                  </div>

                  {primaryInspectItem && (
                    <div className="flex flex-col gap-3">
                      <motion.div
                        whileHover={{ y: -2 }}
                        whileTap={{ scale: 0.985 }}
                        onClick={() => onOpenReviewModal(nextPendingIndex)}
                        className="rounded-2xl bg-[#18181B] text-white px-4 py-3.5 flex items-center justify-between gap-3 cursor-pointer"
                      >
                        <div className="min-w-0">
                          <div className="text-[10px] font-mono text-zinc-400">
                            {pendingCount === 0
                              ? "All Checked"
                              : "Step 1: Raw"}
                          </div>
                          <div className="text-sm font-bold text-white truncate mt-0.5">
                            {primaryInspectItem.source}
                          </div>
                          <div className="text-[11px] font-mono text-zinc-400 truncate mt-0.5">
                            {primaryInspectItem.claim}
                          </div>
                        </div>
                        <ArrowRight className="w-4 h-4 text-zinc-300 shrink-0" />
                      </motion.div>

                      <motion.div
                        whileHover={{ y: -2 }}
                        whileTap={{ scale: 0.985 }}
                        onClick={() => onOpenReviewModal(secondPendingIndex)}
                        className="rounded-2xl bg-[#F25C2A] text-white px-4 py-3.5 flex items-center justify-between gap-3 cursor-pointer"
                      >
                        <div className="min-w-0">
                          <div className="text-[10px] font-mono text-white/80">
                            {secondaryInspectItem.id}
                          </div>
                          <div className="text-sm font-bold text-white truncate mt-0.5">
                            {secondaryInspectItem.source}
                          </div>
                          <div className="text-[11px] text-white/90 truncate mt-0.5">
                            {secondaryInspectItem.stateLabel}
                          </div>
                        </div>
                        <ArrowRight className="w-4 h-4 text-white shrink-0" />
                      </motion.div>
                    </div>
                  )}
                </section>
              </div>

              {/* BOTTOM ROW: FULL-WIDTH MISMATCHES & ITEMS TO CHECK */}
              <section className="flex-1 bg-white rounded-[24px] p-4 sm:p-6 shadow-soft border border-[#EAECEF] flex flex-col gap-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <h2 className="text-base font-bold text-zinc-900">
                    Mismatches &amp; Items to Check
                  </h2>

                  <div className="flex flex-wrap items-center gap-2">
                    <div className="relative flex-1 min-w-[160px] sm:w-56">
                      <Search className="w-3.5 h-3.5 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <input
                        ref={searchInputRef}
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Search exhibits..."
                        className="w-full pl-9 pr-3 py-1.5 rounded-full bg-[#F8F9FA] border border-[#EAECEF] text-xs text-zinc-800 placeholder:text-zinc-400 focus:outline-none focus:border-zinc-400 focus:bg-white transition-all"
                      />
                    </div>
                    <button
                      type="button"
                      onClick={handleCycleFilter}
                      className="px-3.5 py-1.5 rounded-full bg-[#F8F9FA] hover:bg-zinc-100 border border-[#EAECEF] text-xs font-semibold text-zinc-700 flex items-center gap-1.5 shrink-0 cursor-pointer whitespace-nowrap"
                    >
                      <span>Show: {FILTER_LABELS[currentFilter]}</span>
                      <SlidersHorizontal className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {/* Mobile Card List (< md) */}
                <div className="flex flex-col gap-3 md:hidden">
                  {filteredItems.map((item) => {
                    const realIdx = triageItems.findIndex(
                      (x) => x.id === item.id
                    );
                    const isPending =
                      item.status === "Needs Check" ||
                      item.status === "Stopped";

                    let statusDot = "bg-[#F25C2A]";
                    let statusText = "text-[#F25C2A] font-semibold";
                    if (
                      item.status === "Verified" ||
                      item.status === "Corrected"
                    ) {
                      statusDot = "bg-sky-500";
                      statusText = "text-sky-700 font-semibold";
                    } else if (item.status === "Stopped") {
                      statusDot = "bg-zinc-400";
                      statusText = "text-zinc-600 font-semibold";
                    } else if (item.status === "Rejected") {
                      statusDot = "bg-rose-500";
                      statusText = "text-rose-700 font-semibold";
                    }

                    return (
                      <div
                        key={`mobile-${item.id}`}
                        onClick={() => onOpenReviewModal(realIdx)}
                        className="rounded-2xl bg-[#F8F9FA] border border-[#EAECEF] p-4 flex flex-col gap-2.5 cursor-pointer active:scale-[0.99] transition-transform"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex items-center gap-2">
                            <span className="font-mono text-xs font-bold text-zinc-800">
                              {item.id}
                            </span>
                            <span className="px-2 py-0.5 rounded-full bg-white border border-[#EAECEF] text-[10px] font-semibold text-zinc-600">
                              {item.sourceType}
                            </span>
                          </div>
                          <span
                            className={`inline-flex items-center gap-1.5 text-[11px] ${statusText}`}
                          >
                            <span
                              className={`w-1.5 h-1.5 rounded-full ${statusDot}`}
                            />
                            {item.status}
                          </span>
                        </div>

                        <div className="font-mono text-xs font-bold text-zinc-900 truncate">
                          {item.source}
                        </div>

                        <p className="text-xs text-zinc-600 leading-snug">
                          {item.stateLabel} — {item.detail}
                        </p>

                        <div className="pt-1 flex justify-end">
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              onOpenReviewModal(realIdx);
                            }}
                            className={`px-4 py-1.5 rounded-full text-[11px] font-semibold cursor-pointer ${
                              isPending
                                ? "bg-[#18181B] text-white"
                                : "bg-white border border-[#EAECEF] text-zinc-700"
                            }`}
                          >
                            Check
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Desktop & Tablet Table (>= md) */}
                <div className="hidden md:block overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-[#EAECEF] text-[11px] font-mono font-semibold text-zinc-400 uppercase tracking-wider">
                        <th className="py-3 pr-4">ID</th>
                        <th className="py-3 px-4">Exhibit / File</th>
                        <th className="py-3 px-4">Triage Finding</th>
                        <th className="py-3 px-4">Status</th>
                        <th className="py-3 pl-4 text-right">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-zinc-100 text-xs">
                      <AnimatePresence initial={false}>
                        {filteredItems.map((item) => {
                          const realIdx = triageItems.findIndex(
                            (x) => x.id === item.id
                          );
                          const isPending =
                            item.status === "Needs Check" ||
                            item.status === "Stopped";

                          let statusDot = "bg-[#F25C2A]";
                          let statusText = "text-[#F25C2A] font-semibold";
                          if (
                            item.status === "Verified" ||
                            item.status === "Corrected"
                          ) {
                            statusDot = "bg-sky-500";
                            statusText = "text-sky-700 font-semibold";
                          } else if (item.status === "Stopped") {
                            statusDot = "bg-zinc-400";
                            statusText = "text-zinc-600 font-semibold";
                          } else if (item.status === "Rejected") {
                            statusDot = "bg-rose-500";
                            statusText = "text-rose-700 font-semibold";
                          }

                          return (
                            <motion.tr
                              key={item.id}
                              layout
                              initial={{ opacity: 0, y: 6 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0 }}
                              transition={{ duration: 0.18 }}
                              onClick={() => onOpenReviewModal(realIdx)}
                              className="hover:bg-[#F8F9FA] transition-colors cursor-pointer group"
                            >
                              <td className="py-4 pr-4 font-mono font-semibold text-zinc-700 whitespace-nowrap">
                                {item.id}
                              </td>
                              <td className="py-4 px-4 whitespace-nowrap">
                                <div className="font-mono text-zinc-800">
                                  {item.source}
                                </div>
                                <span className="inline-block mt-0.5 px-2 py-0.2 rounded-full bg-zinc-100 text-[10px] font-semibold text-zinc-600">
                                  {item.sourceType}
                                </span>
                              </td>
                              <td className="py-4 px-4 text-zinc-600">
                                {item.stateLabel} — {item.detail}
                              </td>
                              <td className="py-4 px-4 whitespace-nowrap">
                                <span
                                  className={`inline-flex items-center gap-1.5 ${statusText}`}
                                >
                                  <span
                                    className={`w-1.5 h-1.5 rounded-full ${statusDot}`}
                                  />
                                  {item.status}
                                </span>
                              </td>
                              <td className="py-4 pl-4 text-right whitespace-nowrap">
                                <button
                                  type="button"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    onOpenReviewModal(realIdx);
                                  }}
                                  className={`px-4 py-1.5 rounded-full text-[11px] font-semibold transition-colors cursor-pointer ${
                                    isPending
                                      ? "bg-[#18181B] text-white hover:bg-zinc-800"
                                      : "bg-[#F4F5F7] text-zinc-700 hover:bg-[#18181B] hover:text-white"
                                  }`}
                                >
                                  Check
                                </button>
                              </td>
                            </motion.tr>
                          );
                        })}
                      </AnimatePresence>
                    </tbody>
                  </table>
                </div>
              </section>
            </motion.div>
          )}

          {activeTab === "Evidence Vault" && (
            <VaultTab
              key="vault"
              activeCaseId={activeCase.id}
              onToast={onToast}
            />
          )}
          {activeTab === "Timeline" && (
            <TimelineTab key="timeline" activeCaseId={activeCase.id} />
          )}
          {activeTab === "Benchmark" && <BenchmarkTab key="benchmark" />}
          {activeTab === "Architecture" && (
            <ArchitectureTab
              key="architecture"
              onNavigateTab={handleSwitchTab}
              onOpenInspector={() => onOpenReviewModal(nextPendingIndex)}
              onOpenExport={onOpenExportModal}
            />
          )}
          {activeTab === "Read-Only Q&A" && (
            <QaTab key="qa" activeCaseId={activeCase.id} />
          )}
        </AnimatePresence>
      </main>
    </motion.div>
  );
}
