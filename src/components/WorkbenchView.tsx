"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  AlertTriangle,
  ArrowLeft,
  BarChart3,
  Bell,
  CalendarClock,
  Check,
  CheckCircle2,
  ChevronDown,
  Eye,
  FileCheck2,
  FolderOpen,
  HelpCircle,
  Landmark,
  Laptop,
  Layers,
  LayoutGrid,
  Lock,
  MessageSquareQuote,
  Plus,
  Radio,
  ScanLine,
  Search,
  Server,
  ShieldAlert,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
} from "lucide-react";
import {
  CaseDirectoryItem,
  ComputeMode,
  OverrideStats,
  QueueFilter,
  TriageItem,
  WorkbenchTab,
} from "@/types/pramana";
import { VELOCITY_DATA } from "@/data/mockCases";
import { PramanaLogo } from "./PramanaLogo";
import { BenchmarkTab } from "./BenchmarkTab";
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
  MEDIA_LEAD: "Audio / CCTV",
  CORROBORATED: "Confirmed",
  RECEIPT: "Screenshots",
  LEDGER: "Bank Files",
  IPDR: "IP / Audio",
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
  { id: "Contradictions", label: "Mismatches" },
  { id: "Evidence Vault", label: "Original Files" },
  { id: "Timeline", label: "Time Order" },
  { id: "Benchmark", label: "Why Pramana (Test)" },
  { id: "Read-Only Q&A", label: "Ask Questions" },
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
  const [computeMode, setComputeMode] = useState<ComputeMode>("laptop");
  const [currentFilter, setCurrentFilter] = useState<QueueFilter>("ALL");
  const [selectedBatch, setSelectedBatch] = useState<string | null>(null);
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
      setSelectedBatch(null);
    } else if (tab === "Overview") {
      setCurrentFilter("ALL");
      setSelectedBatch(null);
    }
  };

  const handleSelectBatch = (batch: string) => {
    if (selectedBatch === batch) {
      setSelectedBatch(null);
      onToast("Showing all batches");
    } else {
      setSelectedBatch(batch);
      onToast(`Filtered table to ${batch}`);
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

  const handleComputeMode = (mode: ComputeMode) => {
    setComputeMode(mode);
    if (mode === "station") {
      onToast("Switched to Station Wi-Fi Server (Voice, CCTV & Q&A active)");
    } else {
      onToast("Switched to Single Offline Laptop Mode");
    }
  };

  const handleFocusSearch = () => {
    handleSwitchTab("Overview");
    setTimeout(() => searchInputRef.current?.focus(), 60);
  };

  const rawLotCounts = VELOCITY_DATA.map((d) => {
    const itemsInLot = triageItems.filter((i) => i.batch === d.batch);
    const pendingInLot = itemsInLot.filter(
      (i) => i.status === "Needs Check" || i.status === "Stopped"
    ).length;
    const resolvedInLot = itemsInLot.filter(
      (i) => i.status === "Verified" || i.status === "Corrected"
    ).length;
    return {
      batch: d.batch,
      pendingInLot,
      resolvedInLot,
      totalInLot: itemsInLot.length,
    };
  });

  const maxLotTotal = Math.max(1, ...rawLotCounts.map((c) => c.totalInLot));
  const MAX_BAR_PX = 88;

  const batchStats = rawLotCounts.map((c) => ({
    ...c,
    flaggedHeight:
      c.pendingInLot > 0
        ? Math.max(18, Math.round((c.pendingInLot / maxLotTotal) * MAX_BAR_PX))
        : 0,
    verifiedHeight:
      c.resolvedInLot > 0
        ? Math.max(18, Math.round((c.resolvedInLot / maxLotTotal) * MAX_BAR_PX))
        : 0,
  }));

  const contradictedCount = triageItems.filter(
    (i) => i.state === "CONTRADICTED"
  ).length;
  const nearMatchCount = triageItems.filter(
    (i) => i.state === "NEAR_MATCH"
  ).length;
  const confirmedCount = triageItems.filter(
    (i) =>
      i.state === "CORROBORATED" ||
      i.status === "Verified" ||
      i.status === "Corrected"
  ).length;
  const cgnatBlockedCount = triageItems.filter(
    (i) => i.state === "CGNAT_BLOCKED"
  ).length;

  const screenshotItems = triageItems.filter(
    (i) => i.sourceType === "Screenshot"
  );
  const screenshotPending = screenshotItems.filter(
    (i) => i.status === "Needs Check" || i.status === "Stopped"
  ).length;

  const ledgerItems = triageItems.filter(
    (i) => i.state === "CORROBORATED" || i.state === "CONTRADICTED"
  );
  const ledgerPending = ledgerItems.filter(
    (i) => i.status === "Needs Check" || i.status === "Stopped"
  ).length;

  const ipMediaItems = triageItems.filter(
    (i) =>
      i.sourceType === "Mobile IP Log" ||
      i.mediaKind === "audio" ||
      i.mediaKind === "video"
  );
  const ipMediaPending = ipMediaItems.filter(
    (i) => i.status === "Needs Check" || i.status === "Stopped"
  ).length;

  const pendingIndices = triageItems
    .map((item, idx) =>
      item.status === "Needs Check" || item.status === "Stopped" ? idx : -1
    )
    .filter((idx) => idx !== -1);

  const nextPendingIndex = pendingIndices[0] ?? 0;
  const secondPendingIndex = pendingIndices[1] ?? (triageItems.length > 1 ? 1 : 0);
  const primaryInspectItem = triageItems[nextPendingIndex] ?? triageItems[0];
  const secondaryInspectItem = triageItems[secondPendingIndex] ?? primaryInspectItem;

  const filteredItems = triageItems.filter((item) => {
    const q = searchQuery.toLowerCase();
    const matchesQuery =
      item.id.toLowerCase().includes(q) ||
      item.source.toLowerCase().includes(q) ||
      item.claim.toLowerCase().includes(q);
    if (!matchesQuery) return false;
    if (selectedBatch && item.batch !== selectedBatch) return false;
    if (currentFilter === "ALL") return true;
    if (currentFilter === "RECEIPT") return item.sourceType === "Screenshot";
    if (currentFilter === "LEDGER")
      return item.state === "CORROBORATED" || item.state === "CONTRADICTED";
    if (currentFilter === "CORROBORATED")
      return (
        item.state === "CORROBORATED" ||
        item.status === "Verified" ||
        item.status === "Corrected"
      );
    if (currentFilter === "IPDR")
      return (
        item.sourceType === "Mobile IP Log" ||
        item.mediaKind === "audio" ||
        item.mediaKind === "video"
      );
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
      className="w-full min-h-screen bg-[#F4F5F7] p-3 sm:p-5 lg:px-7 lg:py-5 flex flex-col justify-between gap-4 lg:gap-5"
    >
      {/* TOP NAVIGATION BAR */}
      <header className="flex flex-wrap items-center justify-between gap-3 shrink-0">
        {/* Left: Brand Pill + Back to Cases Button */}
        <div className="flex items-center gap-2">
          <div
            onClick={onBackToCases}
            title="Back to Case List"
            className="flex items-center gap-2.5 bg-white px-3.5 py-2 rounded-full shadow-soft border border-[#EAECEF] cursor-pointer hover:border-zinc-400 transition-all"
          >
            <PramanaLogo size="sm" />
            <div className="flex items-baseline gap-1.5 pr-1">
              <span className="font-bold text-[17px] tracking-tight text-zinc-900">
                Pramana
              </span>
              <span className="hidden sm:inline-block text-[10px] font-semibold uppercase tracking-wider px-1.5 py-0.5 rounded-full bg-zinc-100 text-zinc-500">
                v2.6
              </span>
            </div>
          </div>

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            type="button"
            onClick={onBackToCases}
            className="px-3.5 py-2 rounded-full bg-white hover:bg-zinc-100 border border-[#EAECEF] shadow-soft text-xs font-bold text-zinc-800 flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
          >
            <ArrowLeft className="w-3.5 h-3.5 text-[#F25C2A]" />
            <span>All Cases</span>
          </motion.button>
        </div>

        {/* Center: Floating Pill Navigation Tabs */}
        <nav
          aria-label="Main Menu"
          className="bg-white p-1.5 rounded-full shadow-soft border border-[#EAECEF] flex items-center gap-1 overflow-x-auto max-w-full"
        >
          {NAV_TABS.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => handleSwitchTab(tab.id)}
                className={`relative px-4 py-2 rounded-full text-xs transition-colors whitespace-nowrap flex items-center gap-1.5 cursor-pointer ${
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
                {tab.id === "Contradictions" && (
                  <span className="relative z-10 px-1.5 py-0.2 rounded-full text-[10px] font-bold bg-[#FFF2ED] text-[#F25C2A]">
                    {pendingCount}
                  </span>
                )}
              </button>
            );
          })}
          <button
            type="button"
            onClick={onOpenExportModal}
            className="px-4 py-2 rounded-full text-xs font-medium text-zinc-600 hover:text-zinc-900 hover:bg-zinc-100 transition-all whitespace-nowrap cursor-pointer"
          >
            Court Checklist
          </button>
        </nav>

        {/* Right: Status & Officer Profile */}
        <div className="flex items-center gap-2.5">
          <div className="bg-white p-1.5 rounded-full shadow-soft border border-[#EAECEF] flex items-center gap-1">
            <button
              type="button"
              onClick={handleFocusSearch}
              title="Search numbers, names, or files"
              className="w-8 h-8 rounded-full hover:bg-zinc-100 flex items-center justify-center text-zinc-700 transition-colors cursor-pointer"
            >
              <Search className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => onOpenReviewModal(nextPendingIndex)}
              title="Items waiting for officer check"
              className="relative w-8 h-8 rounded-full hover:bg-zinc-100 flex items-center justify-center text-zinc-700 transition-colors cursor-pointer"
            >
              <Bell className="w-4 h-4" />
              {pendingCount > 0 && (
                <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-[#F25C2A]" />
              )}
            </button>
            <button
              type="button"
              onClick={() =>
                onToast(
                  "Offline Mode Active — No case data leaves this computer"
                )
              }
              title="Offline Safety Status"
              className="w-8 h-8 rounded-full hover:bg-zinc-100 flex items-center justify-center text-emerald-600 transition-colors cursor-pointer"
            >
              <ShieldCheck className="w-4 h-4" />
            </button>
          </div>

          <div
            onClick={onBackToCases}
            className="bg-white pl-2 pr-3.5 py-1.5 rounded-full shadow-soft border border-[#EAECEF] flex items-center gap-2.5 cursor-pointer hover:border-zinc-300 transition-colors"
          >
            <div className="w-8 h-8 rounded-full bg-zinc-900 text-white font-bold text-xs flex items-center justify-center">
              {officerInitials}
            </div>
            <div className="hidden sm:block leading-tight">
              <div className="text-xs font-bold text-zinc-900 flex items-center gap-1">
                {officerName}
                <ChevronDown className="w-3 h-3 text-zinc-400" />
              </div>
              <div className="text-[11px] text-zinc-500 font-medium">
                Offline PC • Safe
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* MAIN BODY: LEFT VERTICAL ICON RAIL + RIGHT BENTO CONTENT */}
      <div className="flex flex-1 gap-3 sm:gap-4 lg:gap-5 items-start">
        {/* LEFT VERTICAL ICON RAIL */}
        <aside
          aria-label="Quick Tools"
          className="flex flex-col justify-between items-center w-[52px] shrink-0 sticky top-4 gap-3"
        >
          {/* Top Capsule: Laptop vs Station Server Toggle */}
          <div className="bg-white p-1.5 rounded-full shadow-soft border border-[#EAECEF] flex flex-col items-center gap-1.5">
            <button
              type="button"
              onClick={() => handleComputeMode("laptop")}
              title="Single Offline Laptop Mode"
              className={`w-9 h-9 rounded-full flex items-center justify-center transition-all cursor-pointer ${
                computeMode === "laptop"
                  ? "bg-zinc-100 text-zinc-900"
                  : "text-zinc-400 hover:text-zinc-800 hover:bg-zinc-50"
              }`}
            >
              <Laptop className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => handleComputeMode("station")}
              title="Police Station Wi-Fi Server Mode (Audio, CCTV & Q&A)"
              className={`w-9 h-9 rounded-full flex items-center justify-center transition-all cursor-pointer ${
                computeMode === "station"
                  ? "bg-[#18181B] text-white"
                  : "text-zinc-400 hover:text-zinc-800 hover:bg-zinc-50"
              }`}
            >
              <Server className="w-4 h-4" />
            </button>
          </div>

          {/* Middle Capsule: Primary Views */}
          <div className="bg-white p-1.5 rounded-full shadow-soft border border-[#EAECEF] flex flex-col items-center gap-1.5">
            {(
              [
                {
                  tab: "Overview" as WorkbenchTab,
                  icon: LayoutGrid,
                  title: "Case Overview",
                },
                {
                  tab: "Timeline" as WorkbenchTab,
                  icon: CalendarClock,
                  title: "Time Order Check",
                },
              ] as const
            ).map(({ tab, icon: Icon, title }) => {
              const active =
                activeTab === tab ||
                (tab === "Overview" && activeTab === "Contradictions");
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => handleSwitchTab(tab)}
                  title={title}
                  className={`relative w-9 h-9 rounded-full flex items-center justify-center transition-colors cursor-pointer ${
                    active
                      ? "text-white"
                      : "text-zinc-400 hover:text-zinc-900 hover:bg-zinc-100"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="activeRailPill"
                      transition={{
                        type: "spring",
                        stiffness: 420,
                        damping: 32,
                      }}
                      className="absolute inset-0 rounded-full bg-[#18181B] shadow-xs"
                    />
                  )}
                  <Icon className="w-4 h-4 relative z-10" />
                </button>
              );
            })}

            <button
              type="button"
              onClick={() => onOpenReviewModal(nextPendingIndex)}
              title="Check Original File First"
              className="w-9 h-9 rounded-full text-zinc-400 hover:text-zinc-900 hover:bg-zinc-100 flex items-center justify-center transition-all cursor-pointer"
            >
              <Eye className="w-4 h-4" />
            </button>

            {(
              [
                {
                  tab: "Evidence Vault" as WorkbenchTab,
                  icon: FileCheck2,
                  title: "Original Locked Files",
                },
                {
                  tab: "Benchmark" as WorkbenchTab,
                  icon: BarChart3,
                  title: "Synthetic Test Comparison (Scene 3 & 5)",
                },
                {
                  tab: "Read-Only Q&A" as WorkbenchTab,
                  icon: MessageSquareQuote,
                  title: "Ask Questions About Verified Facts",
                },
              ] as const
            ).map(({ tab, icon: Icon, title }) => {
              const active = activeTab === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => handleSwitchTab(tab)}
                  title={title}
                  className={`relative w-9 h-9 rounded-full flex items-center justify-center transition-colors cursor-pointer ${
                    active
                      ? "text-white"
                      : "text-zinc-400 hover:text-zinc-900 hover:bg-zinc-100"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="activeRailPill"
                      transition={{
                        type: "spring",
                        stiffness: 420,
                        damping: 32,
                      }}
                      className="absolute inset-0 rounded-full bg-[#18181B] shadow-xs"
                    />
                  )}
                  <Icon className="w-4 h-4 relative z-10" />
                </button>
              );
            })}

            <button
              type="button"
              onClick={onOpenExportModal}
              title="Download Court Folder"
              className="w-9 h-9 rounded-full text-zinc-400 hover:text-zinc-900 hover:bg-zinc-100 flex items-center justify-center transition-all cursor-pointer"
            >
              <Layers className="w-4 h-4" />
            </button>
          </div>

          {/* Bottom Capsule: Help & Switch Case */}
          <div className="bg-white p-1.5 rounded-full shadow-soft border border-[#EAECEF] flex flex-col items-center gap-1.5">
            <button
              type="button"
              onClick={() =>
                onToast(
                  "All original files are safe and unchanged (SHA-256 verified)"
                )
              }
              title="Check File Safety"
              className="w-9 h-9 rounded-full text-zinc-400 hover:text-zinc-900 hover:bg-zinc-100 flex items-center justify-center transition-all cursor-pointer"
            >
              <HelpCircle className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={onBackToCases}
              title="Change Case"
              className="w-9 h-9 rounded-full text-zinc-400 hover:text-zinc-900 hover:bg-zinc-100 flex items-center justify-center transition-all cursor-pointer"
            >
              <FolderOpen className="w-4 h-4" />
            </button>
          </div>
        </aside>

        {/* RIGHT MAIN WORKSPACE */}
        <main className="flex-1 flex flex-col gap-4 lg:gap-5 min-w-0">
          {/* GREETING & ACTIVE CASE HEADER ROW */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-2 px-0.5">
            <div>
              <h1 className="text-xl sm:text-2xl lg:text-[26px] font-bold tracking-tight text-zinc-900 leading-tight">
                Good morning, {officerName}
              </h1>
              <p className="text-xs sm:text-[13px] text-zinc-500 mt-0.5">
                Case{" "}
                <span className="font-bold text-zinc-900">{activeCase.id}</span>{" "}
                (<span>{activeCase.title}</span>) — Check original files, verify
                mismatches, and prepare court files.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white border border-[#EAECEF] shadow-2xs text-xs font-semibold text-zinc-700 whitespace-nowrap">
                {computeMode === "station" ? (
                  <>
                    <span className="w-1.5 h-1.5 rounded-full bg-[#F25C2A] animate-pulse" />
                    Station Wi-Fi Server • LAN
                  </>
                ) : (
                  <>
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                    Airplane Mode • Safe
                  </>
                )}
              </span>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                type="button"
                onClick={onIngestExhibit}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white hover:bg-zinc-900 hover:text-white border border-[#EAECEF] shadow-2xs text-xs font-semibold text-zinc-800 transition-colors cursor-pointer whitespace-nowrap"
              >
                <Plus className="w-3.5 h-3.5" />
                Add New File
              </motion.button>
            </div>
          </div>

          {/* ANIMATED TAB CONTENT */}
          <AnimatePresence mode="wait">
            {isOverviewGroup && (
              <motion.div
                key="overview"
                variants={tabTransition}
                initial="initial"
                animate="animate"
                exit="exit"
                className="flex flex-col gap-4 lg:gap-5"
              >
                {/* TOP BENTO ROW (3 Equal Columns) */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-5 items-stretch">
                  {/* COLUMN 1: EXHIBIT VAULT & SOURCES */}
                  <section className="lg:col-span-4 bg-white rounded-[24px] p-5 shadow-soft border border-[#EAECEF] flex flex-col justify-between gap-4">
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-semibold text-zinc-500">
                          Synthetic Test Dataset
                        </span>
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#F4F5F7] text-[11px] font-bold text-zinc-800 whitespace-nowrap shrink-0">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                          SHA-256 Locked
                        </span>
                      </div>

                      <div className="mt-2 flex items-baseline gap-2.5 flex-wrap">
                        <span className="text-2xl xl:text-[26px] font-extrabold tracking-tight text-zinc-900 whitespace-nowrap">
                          {activeCase.id === "PRM-2026-042"
                            ? `${totalFiles} Receipts`
                            : `${totalFiles} Files`}
                        </span>
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-[11px] font-bold whitespace-nowrap">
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
                          className="py-2.5 px-3 rounded-full bg-[#18181B] hover:bg-zinc-800 text-white text-xs font-semibold flex items-center justify-center gap-1.5 shadow-xs transition-colors cursor-pointer whitespace-nowrap"
                        >
                          <Eye className="w-3.5 h-3.5" />
                          <span>Check File</span>
                        </motion.button>
                        <motion.button
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.97 }}
                          type="button"
                          onClick={onOpenExportModal}
                          className={`py-2.5 px-3 rounded-full text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap ${
                            pendingCount === 0
                              ? "bg-emerald-600 hover:bg-emerald-700 text-white"
                              : "bg-[#F4F5F7] hover:bg-zinc-200/80 text-zinc-800"
                          }`}
                        >
                          <Lock
                            className={`w-3.5 h-3.5 ${
                              pendingCount === 0
                                ? "text-white"
                                : "text-[#F25C2A]"
                            }`}
                          />
                          <span>
                            {pendingCount === 0
                              ? "Download Ready"
                              : `Download (${pendingCount} Left)`}
                          </span>
                        </motion.button>
                      </div>
                    </div>

                    {/* Sources Sub-cards */}
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs font-bold text-zinc-800">
                          Case Files{" "}
                          <span className="font-normal text-zinc-400">
                            | 100% Synthetic
                          </span>
                        </span>
                        <button
                          type="button"
                          onClick={() => handleSwitchTab("Evidence Vault")}
                          className="text-[11px] font-semibold text-[#F25C2A] hover:underline cursor-pointer"
                        >
                          Hash List →
                        </button>
                      </div>
                      <div className="grid grid-cols-3 gap-2">
                        <div
                          onClick={() => handleFilterQueue("RECEIPT")}
                          className={`p-2.5 rounded-2xl bg-[#F8F9FA] hover:bg-[#FFF2ED]/60 border cursor-pointer transition-all min-w-0 ${
                            currentFilter === "RECEIPT"
                              ? "border-[#F25C2A] ring-2 ring-[#F25C2A]/40"
                              : "border-[#EAECEF]"
                          }`}
                        >
                          <div className="flex items-center justify-between mb-1">
                            <span className="text-[10px] font-bold text-zinc-700 truncate">
                              Screenshots
                            </span>
                            <ScanLine className="w-3 h-3 text-zinc-400 shrink-0" />
                          </div>
                          <div className="text-xs font-extrabold text-zinc-900">
                            {screenshotItems.length} {screenshotItems.length === 1 ? "img" : "imgs"}
                          </div>
                          <div className="text-[10px] text-zinc-400 truncate">
                            {screenshotItems.length - screenshotPending} Done • {screenshotPending} Left
                          </div>
                          <div
                            className={`text-[10px] font-bold mt-1 ${
                              screenshotPending === 0 ? "text-emerald-600" : "text-[#F25C2A]"
                            }`}
                          >
                            {screenshotPending === 0 ? "All Checked" : `${screenshotPending} To Check`}
                          </div>
                        </div>

                        <div
                          onClick={() => handleFilterQueue("LEDGER")}
                          className={`p-2.5 rounded-2xl bg-[#F8F9FA] hover:bg-[#FFF2ED]/60 border cursor-pointer transition-all min-w-0 ${
                            currentFilter === "LEDGER"
                              ? "border-[#F25C2A] ring-2 ring-[#F25C2A]/40"
                              : "border-[#EAECEF]"
                          }`}
                        >
                          <div className="flex items-center justify-between mb-1">
                            <span className="text-[10px] font-bold text-zinc-700 truncate">
                              Bank CSV
                            </span>
                            <Landmark className="w-3 h-3 text-zinc-400 shrink-0" />
                          </div>
                          <div className="text-xs font-extrabold text-zinc-900">
                            {ledgerItems.length} {ledgerItems.length === 1 ? "link" : "links"}
                          </div>
                          <div className="text-[10px] text-zinc-400 truncate">
                            Mule Ledger
                          </div>
                          <div
                            className={`text-[10px] font-bold mt-1 ${
                              ledgerPending === 0 ? "text-emerald-600" : "text-[#F25C2A]"
                            }`}
                          >
                            {ledgerPending === 0 ? "Checked" : `${ledgerPending} Mismatch`}
                          </div>
                        </div>

                        <div
                          onClick={() => handleFilterQueue("IPDR")}
                          className={`p-2.5 rounded-2xl bg-[#F8F9FA] hover:bg-[#FFF2ED]/60 border cursor-pointer transition-all min-w-0 ${
                            currentFilter === "IPDR"
                              ? "border-[#F25C2A] ring-2 ring-[#F25C2A]/40"
                              : "border-[#EAECEF]"
                          }`}
                        >
                          <div className="flex items-center justify-between mb-1">
                            <span className="text-[10px] font-bold text-zinc-700 truncate">
                              IP / Media
                            </span>
                            <Radio className="w-3 h-3 text-zinc-400 shrink-0" />
                          </div>
                          <div className="text-xs font-extrabold text-zinc-900">
                            {ipMediaItems.length} {ipMediaItems.length === 1 ? "item" : "items"}
                          </div>
                          <div className="text-[10px] text-zinc-400 truncate">
                            {ipMediaItems.length - ipMediaPending} Done • {ipMediaPending} Left
                          </div>
                          <div
                            className={`text-[10px] font-bold mt-1 ${
                              ipMediaPending === 0 ? "text-emerald-600" : "text-[#F25C2A]"
                            }`}
                          >
                            {ipMediaPending === 0 ? "All Checked" : "CGNAT / Media"}
                          </div>
                        </div>
                      </div>
                    </div>
                  </section>

                  {/* COLUMN 2: 2x2 CASE SUMMARY MATRIX */}
                  <section className="lg:col-span-4 bg-white rounded-[24px] p-5 shadow-soft border border-[#EAECEF] grid grid-cols-2 gap-3">
                    {/* Card 1: Contradictions / Mismatches */}
                    <motion.div
                      whileHover={{ y: -2 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => handleFilterQueue("CONTRADICTED")}
                      className={`rounded-[20px] bg-[#F25C2A] text-white p-4 flex flex-col justify-between cursor-pointer hover:brightness-105 transition-all shadow-xs min-w-0 ${
                        currentFilter === "CONTRADICTED"
                          ? "ring-2 ring-zinc-900 ring-offset-2"
                          : ""
                      }`}
                    >
                      <div className="flex items-center justify-between gap-1">
                        <span className="text-xs font-semibold text-white/95 truncate">
                          Mismatches
                        </span>
                        <div className="w-7 h-7 rounded-full bg-white/20 flex items-center justify-center shrink-0">
                          <AlertTriangle className="w-3.5 h-3.5 text-white" />
                        </div>
                      </div>
                      <div className="my-1.5">
                        <div className="text-xl xl:text-2xl font-extrabold tracking-tight">
                          {contradictedCount}{" "}
                          <span className="text-sm font-semibold text-white/80">
                            {contradictedCount === 1 ? "item" : "items"}
                          </span>
                        </div>
                      </div>
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <span className="px-2 py-0.5 rounded-full bg-white/20 text-[10px] font-bold whitespace-nowrap">
                          Contradicted
                        </span>
                        <span className="text-[11px] text-white/90 truncate">
                          {activeCase.id === "PRM-2026-042"
                            ? "₹45k vs ₹5k"
                            : "Ledger mismatch"}
                        </span>
                      </div>
                    </motion.div>

                    {/* Card 2: Near Match / 1-Digit Typo */}
                    <motion.div
                      whileHover={{ y: -2 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => handleFilterQueue("NEAR_MATCH")}
                      className={`rounded-[20px] bg-[#F8F9FA] hover:bg-zinc-100/80 border p-4 flex flex-col justify-between cursor-pointer transition-colors min-w-0 ${
                        currentFilter === "NEAR_MATCH"
                          ? "border-amber-500 ring-2 ring-amber-400/60"
                          : "border-[#EAECEF]"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-1">
                        <span className="text-xs font-semibold text-zinc-600 truncate">
                          1-Digit / Claim
                        </span>
                        <div className="w-7 h-7 rounded-full bg-white border border-zinc-200/80 flex items-center justify-center text-zinc-700 shrink-0">
                          <Sparkles className="w-3.5 h-3.5" />
                        </div>
                      </div>
                      <div className="my-1.5">
                        <div className="text-xl xl:text-2xl font-extrabold tracking-tight text-zinc-900">
                          {nearMatchCount}{" "}
                          <span className="text-sm font-semibold text-zinc-500">
                            {nearMatchCount === 1 ? "item" : "items"}
                          </span>
                        </div>
                      </div>
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <span className="px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 text-[10px] font-bold whitespace-nowrap">
                          Not Forged
                        </span>
                        <span className="text-[11px] text-zinc-500 truncate">
                          {activeCase.id === "PRM-2026-042"
                            ? "8 vs B check"
                            : "Verify digit"}
                        </span>
                      </div>
                    </motion.div>

                    {/* Card 3: Confirmed / Verified */}
                    <motion.div
                      whileHover={{ y: -2 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => handleFilterQueue("CORROBORATED")}
                      className={`rounded-[20px] bg-[#F8F9FA] hover:bg-zinc-100/80 border p-4 flex flex-col justify-between cursor-pointer transition-colors min-w-0 ${
                        currentFilter === "CORROBORATED"
                          ? "border-emerald-600 ring-2 ring-emerald-500/50"
                          : "border-[#EAECEF]"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-1">
                        <span className="text-xs font-semibold text-zinc-600 truncate">
                          Confirmed
                        </span>
                        <div className="w-7 h-7 rounded-full bg-white border border-zinc-200/80 flex items-center justify-center text-zinc-700 shrink-0">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                        </div>
                      </div>
                      <div className="my-1.5">
                        <div className="text-xl xl:text-2xl font-extrabold tracking-tight text-zinc-900">
                          {confirmedCount} of {triageItems.length}
                        </div>
                      </div>
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-700 text-[10px] font-bold whitespace-nowrap">
                          Verified
                        </span>
                        <span className="text-[11px] text-zinc-500 truncate">
                          Officer checked
                        </span>
                      </div>
                    </motion.div>

                    {/* Card 4: Telecom CGNAT Blocked */}
                    <motion.div
                      whileHover={{ y: -2 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => handleFilterQueue("CGNAT_BLOCKED")}
                      className={`rounded-[20px] bg-[#F8F9FA] hover:bg-zinc-100/80 border p-4 flex flex-col justify-between cursor-pointer transition-colors min-w-0 ${
                        currentFilter === "CGNAT_BLOCKED"
                          ? "border-rose-500 ring-2 ring-rose-400/50"
                          : "border-[#EAECEF]"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-1">
                        <span className="text-xs font-semibold text-zinc-600 truncate">
                          CGNAT IP
                        </span>
                        <div className="w-7 h-7 rounded-full bg-white border border-zinc-200/80 flex items-center justify-center text-zinc-700 shrink-0">
                          <ShieldAlert className="w-3.5 h-3.5" />
                        </div>
                      </div>
                      <div className="my-1.5">
                        <div className="text-xl xl:text-2xl font-extrabold tracking-tight text-zinc-900">
                          {cgnatBlockedCount}{" "}
                          <span className="text-sm font-semibold text-zinc-500">
                            {cgnatBlockedCount === 1 ? "blocked" : "blocked"}
                          </span>
                        </div>
                      </div>
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <span className="px-2 py-0.5 rounded-full bg-rose-100 text-rose-700 text-[10px] font-bold whitespace-nowrap">
                          Port Gate
                        </span>
                        <span className="text-[11px] text-zinc-500 truncate">
                          {cgnatBlockedCount > 0 ? "12.8 → 1 w/ port" : "No blocks"}
                        </span>
                      </div>
                    </motion.div>
                  </section>

                  {/* COLUMN 3: FILE CHECKING PROGRESS BAR CHART */}
                  <section className="lg:col-span-4 bg-white rounded-[24px] p-5 shadow-soft border border-[#EAECEF] flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <h2 className="text-[15px] font-bold text-zinc-900 leading-snug">
                          File Checking Progress
                        </h2>
                        {selectedBatch && (
                          <button
                            type="button"
                            onClick={() => setSelectedBatch(null)}
                            className="px-2 py-0.5 rounded-full bg-[#FFF2ED] text-[#F25C2A] text-[10px] font-bold hover:brightness-95 cursor-pointer"
                          >
                            {selectedBatch} ×
                          </button>
                        )}
                      </div>
                      <p className="text-[11px] text-zinc-500 mt-0.5">
                        Click a batch bar to filter the table below
                      </p>

                      <div className="flex items-center justify-between mt-3">
                        <span className="text-[11px] font-semibold text-zinc-600">
                          Batch Summary
                        </span>
                        <div className="flex items-center gap-3 text-[11px] font-semibold text-zinc-700">
                          <span className="flex items-center gap-1.5">
                            <span className="w-2.5 h-2.5 rounded-xs bg-[#F25C2A] inline-block" />
                            Needs Check
                          </span>
                          <span className="flex items-center gap-1.5">
                            <span className="w-2.5 h-2.5 rounded-xs bg-[#18181B] inline-block" />
                            Verified
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="mt-3 pt-1">
                      <div className="grid grid-cols-8 gap-2 items-end h-[145px] px-1">
                        {batchStats.map((d, idx) => {
                          const isSelected = selectedBatch === d.batch;
                          const isDimmed = selectedBatch !== null && !isSelected;
                          const isEmpty = d.totalInLot === 0;
                          const isCompleted =
                            d.totalInLot > 0 &&
                            d.pendingInLot === 0 &&
                            d.resolvedInLot > 0;
                          return (
                            <button
                              key={d.batch}
                              type="button"
                              disabled={isEmpty}
                              onClick={() => handleSelectBatch(d.batch)}
                              className={`flex flex-col items-center gap-1 h-full justify-end transition-opacity focus:outline-none ${
                                isEmpty
                                  ? "opacity-40 cursor-default"
                                  : isDimmed
                                  ? "opacity-40 hover:opacity-80 cursor-pointer"
                                  : "opacity-100 cursor-pointer"
                              }`}
                              title={
                                isEmpty
                                  ? `${d.batch}: No items in this batch`
                                  : isCompleted
                                  ? `${d.batch}: Completed (${d.resolvedInLot} Verified)`
                                  : `${d.batch}: ${d.pendingInLot} Needs Check, ${d.resolvedInLot} Verified`
                              }
                            >
                              {isCompleted ? (
                                <motion.span
                                  initial={{ scale: 0 }}
                                  animate={{ scale: 1 }}
                                  transition={{
                                    type: "spring",
                                    stiffness: 420,
                                    damping: 24,
                                  }}
                                  className="w-4 h-4 rounded-full bg-emerald-600 text-white inline-flex items-center justify-center shadow-2xs"
                                >
                                  <Check className="w-2.5 h-2.5 stroke-[3]" />
                                </motion.span>
                              ) : (
                                d.totalInLot > 0 && (
                                  <span className="text-[10px] font-mono font-bold text-zinc-500">
                                    {d.totalInLot}
                                  </span>
                                )
                              )}
                              <div
                                className={`w-full max-w-[26px] flex flex-col gap-1 items-center p-0.5 rounded-lg transition-all ${
                                  isSelected
                                    ? "ring-2 ring-[#F25C2A] bg-[#FFF2ED]/60"
                                    : ""
                                }`}
                              >
                                {isEmpty ? (
                                  <div className="w-full h-1.5 rounded-full bg-zinc-200" />
                                ) : (
                                  <>
                                    {d.flaggedHeight > 0 && (
                                      <motion.div
                                        initial={{ height: 0 }}
                                        animate={{ height: d.flaggedHeight }}
                                        transition={{
                                          duration: 0.4,
                                          delay: idx * 0.03,
                                          ease: [0.22, 1, 0.36, 1],
                                        }}
                                        className="w-full rounded-md bg-striped-orange"
                                      />
                                    )}
                                    {d.verifiedHeight > 0 && (
                                      <motion.div
                                        initial={{ height: 0 }}
                                        animate={{ height: d.verifiedHeight }}
                                        transition={{
                                          duration: 0.4,
                                          delay: idx * 0.03 + 0.06,
                                          ease: [0.22, 1, 0.36, 1],
                                        }}
                                        className="w-full rounded-md bg-[#18181B]"
                                      />
                                    )}
                                  </>
                                )}
                              </div>
                              <span
                                className={`text-[10px] font-semibold ${
                                  isSelected
                                    ? "text-[#F25C2A] font-bold"
                                    : "text-zinc-400"
                                }`}
                              >
                                {d.batch}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </section>
                </div>

                {/* BOTTOM BENTO ROW */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-5 items-start">
                  {/* LEFT STACK (4 Cols): Officer Check Progress + Dual Inspection Cards */}
                  <div className="lg:col-span-4 flex flex-col gap-4 lg:gap-5">
                    {/* Officer Check Progress Card */}
                    <section className="bg-white rounded-[24px] p-5 shadow-soft border border-[#EAECEF]">
                      <div className="flex items-center justify-between mb-2">
                        <h2 className="text-sm font-bold text-zinc-900">
                          Officer Check Progress
                        </h2>
                        <span className="text-[11px] font-bold text-[#F25C2A] whitespace-nowrap">
                          {pendingCount === 0
                            ? "All Done"
                            : `${pendingCount} Left`}
                        </span>
                      </div>

                      <div className="w-full h-3 rounded-full bg-striped-track overflow-hidden p-0.5">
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

                      <div className="flex items-center justify-between mt-2.5 text-xs">
                        <span>
                          <strong className="font-extrabold text-zinc-900">
                            {verifiedCount}
                          </strong>{" "}
                          <span className="text-zinc-500">
                            items checked out of
                          </span>
                        </span>
                        <span className="font-bold text-zinc-900 whitespace-nowrap">
                          {totalClaims} Items
                        </span>
                      </div>

                      {/* Live Officer Decisions Count */}
                      <div className="mt-3 pt-2.5 border-t border-zinc-100 grid grid-cols-3 gap-2 text-center">
                        <div className="rounded-xl bg-[#F8F9FA] py-1.5 px-2">
                          <div className="text-xs font-extrabold text-emerald-700">
                            {overrideStats.verified}
                          </div>
                          <div className="text-[10px] text-zinc-500">
                            Confirmed
                          </div>
                        </div>
                        <div className="rounded-xl bg-[#F8F9FA] py-1.5 px-2">
                          <div className="text-xs font-extrabold text-amber-700">
                            {overrideStats.corrected}
                          </div>
                          <div className="text-[10px] text-zinc-500">
                            Fixed by Officer
                          </div>
                        </div>
                        <div className="rounded-xl bg-[#F8F9FA] py-1.5 px-2">
                          <div className="text-xs font-extrabold text-rose-700">
                            {overrideStats.rejected}
                          </div>
                          <div className="text-[10px] text-zinc-500">
                            Rejected
                          </div>
                        </div>
                      </div>
                    </section>

                    {/* Look First, AI Second Dual Inspection Cards */}
                    <section className="bg-white rounded-[24px] p-5 shadow-soft border border-[#EAECEF] flex flex-col gap-3">
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2 min-w-0">
                          <Eye className="w-4 h-4 text-zinc-800 shrink-0" />
                          <h2 className="text-sm font-bold text-zinc-900 truncate">
                            Look First, AI Second
                          </h2>
                        </div>
                        <button
                          type="button"
                          onClick={() => onOpenReviewModal(nextPendingIndex)}
                          className="px-3 py-1 rounded-full bg-[#F4F5F7] hover:bg-zinc-200 text-xs font-semibold text-zinc-800 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                        >
                          + Check Next
                        </button>
                      </div>

                      <p className="text-[11px] text-zinc-500 leading-relaxed">
                        Officer inspects the raw receipt first with zero
                        overlay, logs what they see, and only then unlocks the
                        AI box and ledger row.
                      </p>

                      {primaryInspectItem && (
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          <motion.div
                            whileHover={{ y: -3 }}
                            whileTap={{ scale: 0.98 }}
                            onClick={() => onOpenReviewModal(nextPendingIndex)}
                            className="rounded-[20px] bg-[#18181B] text-white p-3.5 flex flex-col justify-between min-h-[136px] cursor-pointer relative overflow-hidden"
                          >
                            <div className="flex items-center justify-between gap-1.5">
                              <span className="px-2.5 py-0.5 rounded-full bg-white text-zinc-900 text-[10px] font-extrabold whitespace-nowrap">
                                Step 1: Raw
                              </span>
                              <span className="text-[10px] font-mono text-zinc-400 whitespace-nowrap">
                                {pendingCount === 0 ? "ALL CHECKED" : "AI: HIDDEN"}
                              </span>
                            </div>
                            <div className="my-2">
                              <div className="text-[11px] text-zinc-400 truncate">
                                {primaryInspectItem.source}
                              </div>
                              <div className="font-mono text-xs font-bold tracking-wider mt-1 text-white truncate">
                                {primaryInspectItem.claim}
                              </div>
                            </div>
                            <div className="flex items-center justify-between text-[10px] text-zinc-400 border-t border-white/10 pt-2 gap-1">
                              <span className="font-mono whitespace-nowrap">
                                {primaryInspectItem.id}
                              </span>
                              <span className="text-emerald-400 font-bold whitespace-nowrap">
                                Look First →
                              </span>
                            </div>
                          </motion.div>

                          <motion.div
                            whileHover={{ y: -3 }}
                            whileTap={{ scale: 0.98 }}
                            onClick={() => onOpenReviewModal(secondPendingIndex)}
                            className="rounded-[20px] bg-gradient-to-br from-[#F25C2A] to-[#D9481A] text-white p-3.5 flex flex-col justify-between min-h-[136px] cursor-pointer relative overflow-hidden"
                          >
                            <div className="flex items-center justify-between gap-1.5">
                              <span className="px-2.5 py-0.5 rounded-full bg-white text-[#F25C2A] text-[10px] font-extrabold whitespace-nowrap truncate max-w-[110px]">
                                {secondaryInspectItem.id}
                              </span>
                              <span className="text-[10px] font-mono text-white/80 whitespace-nowrap">
                                {secondaryInspectItem.sourceType}
                              </span>
                            </div>
                            <div className="my-2">
                              <div className="text-[11px] text-white/85 truncate">
                                {secondaryInspectItem.source}
                              </div>
                              <div className="font-mono text-xs font-bold tracking-wider mt-1 truncate">
                                {secondaryInspectItem.stateLabel}
                              </div>
                            </div>
                            <div className="flex items-center justify-between text-[10px] text-white/90 border-t border-white/20 pt-2 gap-1">
                              <span className="whitespace-nowrap truncate">
                                {secondaryInspectItem.status}
                              </span>
                              <span className="font-bold underline whitespace-nowrap">
                                Inspect →
                              </span>
                            </div>
                          </motion.div>
                        </div>
                      )}
                    </section>
                  </div>

                  {/* RIGHT WIDE TABLE (8 Cols): Mismatches & Items to Check */}
                  <section className="lg:col-span-8 bg-white rounded-[24px] p-5 shadow-soft border border-[#EAECEF] flex flex-col justify-between min-w-0">
                    <div>
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
                        <div>
                          <h2 className="text-base font-bold text-zinc-900">
                            Mismatches &amp; Items to Check
                          </h2>
                          <p className="text-xs text-zinc-500">
                            Click any line below to see the original file first,
                            then compare it with bank or telecom records
                          </p>
                        </div>

                        <div className="flex items-center gap-2 flex-wrap">
                          {selectedBatch && (
                            <button
                              type="button"
                              onClick={() => setSelectedBatch(null)}
                              className="px-3 py-1.5 rounded-full bg-[#FFF2ED] border border-[#F25C2A]/30 text-xs font-bold text-[#F25C2A] cursor-pointer whitespace-nowrap"
                            >
                              {selectedBatch} ×
                            </button>
                          )}
                          <div className="relative flex-1 sm:w-52">
                            <Search className="w-3.5 h-3.5 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2" />
                            <input
                              ref={searchInputRef}
                              type="text"
                              value={searchQuery}
                              onChange={(e) => setSearchQuery(e.target.value)}
                              placeholder="Search RRN, IP, file..."
                              className="w-full pl-8 pr-3 py-1.5 rounded-full bg-[#F8F9FA] border border-[#EAECEF] text-xs text-zinc-800 placeholder:text-zinc-400 focus:outline-none focus:border-zinc-400 focus:bg-white transition-all"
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

                      {/* Clean Borderless Table */}
                      <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                          <thead>
                            <tr className="bg-[#F8F9FA] text-[11px] font-semibold text-zinc-500 border-b border-[#EAECEF]">
                              <th className="py-2.5 pl-3.5 pr-2 rounded-l-xl w-8">
                                <span className="w-3.5 h-3.5 rounded-xs border border-zinc-300 inline-block" />
                              </th>
                              <th className="py-2.5 px-3">Item No.</th>
                              <th className="py-2.5 px-3">
                                File &amp; Details Found
                              </th>
                              <th className="py-2.5 px-3">Check Result</th>
                              <th className="py-2.5 px-3">Officer Status</th>
                              <th className="py-2.5 px-3">Time (IST)</th>
                              <th className="py-2.5 pl-2 pr-3.5 rounded-r-xl text-right">
                                Action
                              </th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-zinc-100 text-xs">
                            <AnimatePresence initial={false}>
                              {filteredItems.map((item) => {
                                const realIdx = triageItems.findIndex(
                                  (x) => x.id === item.id
                                );
                                let badgeStyle = "bg-zinc-100 text-zinc-700";
                                if (item.state === "CONTRADICTED")
                                  badgeStyle = "bg-[#FFF2ED] text-[#F25C2A]";
                                if (item.state === "NEAR_MATCH")
                                  badgeStyle = "bg-amber-50 text-amber-700";
                                if (item.state === "CGNAT_BLOCKED")
                                  badgeStyle = "bg-rose-50 text-rose-700";
                                if (item.state === "MEDIA_LEAD")
                                  badgeStyle = "bg-indigo-50 text-indigo-700";
                                if (item.state === "CORROBORATED")
                                  badgeStyle = "bg-emerald-50 text-emerald-700";

                                let statusDot = "bg-[#F25C2A]";
                                let statusText = "text-zinc-800";
                                if (
                                  item.status === "Verified" ||
                                  item.status === "Corrected"
                                ) {
                                  statusDot = "bg-emerald-500";
                                  statusText =
                                    "text-emerald-700 font-semibold";
                                } else if (item.status === "Stopped") {
                                  statusDot = "bg-rose-500";
                                  statusText = "text-rose-700 font-semibold";
                                } else if (item.status === "Rejected") {
                                  statusDot = "bg-zinc-400";
                                  statusText = "text-zinc-500";
                                }

                                const isChecked =
                                  item.status === "Verified" ||
                                  item.status === "Corrected";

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
                                    <td className="py-3 pl-3.5 pr-2">
                                      <span
                                        className={`w-4 h-4 rounded-xs inline-flex items-center justify-center text-[10px] ${
                                          isChecked
                                            ? "bg-[#18181B] text-white"
                                            : "border border-zinc-300 bg-white"
                                        }`}
                                      >
                                        {isChecked ? "✓" : ""}
                                      </span>
                                    </td>
                                    <td className="py-3 px-3 font-mono font-semibold text-zinc-800 whitespace-nowrap">
                                      {item.id}
                                    </td>
                                    <td className="py-3 px-3">
                                      <div className="font-bold text-zinc-900 group-hover:text-[#F25C2A] transition-colors">
                                        {item.claim}
                                      </div>
                                      <div className="text-[11px] text-zinc-500">
                                        {item.source} • {item.detail}
                                      </div>
                                    </td>
                                    <td className="py-3 px-3 whitespace-nowrap">
                                      <span
                                        className={`px-2.5 py-1 rounded-full text-[11px] font-bold ${badgeStyle}`}
                                      >
                                        {item.stateLabel}
                                      </span>
                                    </td>
                                    <td className="py-3 px-3 whitespace-nowrap">
                                      <span
                                        className={`inline-flex items-center gap-1.5 ${statusText}`}
                                      >
                                        <span
                                          className={`w-1.5 h-1.5 rounded-full ${statusDot}`}
                                        />
                                        {item.status}
                                      </span>
                                    </td>
                                    <td className="py-3 px-3 text-zinc-500 whitespace-nowrap">
                                      {item.timestamp}
                                    </td>
                                    <td className="py-3 pl-2 pr-3.5 text-right whitespace-nowrap">
                                      <button
                                        type="button"
                                        onClick={(e) => {
                                          e.stopPropagation();
                                          onOpenReviewModal(realIdx);
                                        }}
                                        className="px-2.5 py-1 rounded-full bg-zinc-100 group-hover:bg-[#18181B] group-hover:text-white text-[11px] font-semibold text-zinc-700 transition-colors cursor-pointer"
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
                    </div>

                    {/* Footer Legend */}
                    <div className="mt-4 pt-3 border-t border-zinc-100 flex flex-wrap items-center justify-between gap-2 text-[11px] text-zinc-500">
                      <span>
                        Safe Rule: Newer UPI RRN numbers do not show dates, so
                        the system never guesses dates from them
                      </span>
                      <span className="font-semibold text-zinc-700">
                        Court download stays locked until officer checks all
                        flagged items
                      </span>
                    </div>
                  </section>
                </div>
              </motion.div>
            )}

            {activeTab === "Evidence Vault" && <VaultTab key="vault" />}
            {activeTab === "Timeline" && <TimelineTab key="timeline" />}
            {activeTab === "Benchmark" && <BenchmarkTab key="benchmark" />}
            {activeTab === "Read-Only Q&A" && (
              <QaTab key="qa" activeCaseId={activeCase.id} />
            )}
          </AnimatePresence>
        </main>
      </div>
    </motion.div>
  );
}
