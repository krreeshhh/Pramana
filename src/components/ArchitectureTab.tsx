"use client";

import { motion } from "framer-motion";
import {
  ArrowDown,
  ArrowRight,
  Clock,
  Cpu,
  Eye,
  FileSpreadsheet,
  FolderLock,
  FolderSearch,
  GitCompare,
  Laptop,
  Lock,
  MessageSquareQuote,
  Mic,
  ScanLine,
  Server,
  ShieldCheck,
  Video,
} from "lucide-react";
import { WorkbenchTab } from "@/types/pramana";
import { staggerContainer, staggerItem, tabTransition } from "@/lib/animations";

interface ArchitectureTabProps {
  onNavigateTab: (tab: WorkbenchTab) => void;
  onOpenInspector: () => void;
  onOpenExport: () => void;
}

const EXTRACTION_PIPELINES = [
  {
    source: "Screenshots",
    engine: "OCR Engine",
    output: "Text + Confidence + 4-Point Bounding Boxes",
    icon: ScanLine,
  },
  {
    source: "Hinglish Chat",
    engine: "Indian Regex + Local NER",
    output: "Entities + Character Spans",
    icon: MessageSquareQuote,
  },
  {
    source: "Bank / IPDR",
    engine: "Python CSV Normalizers",
    output: "Structured Rows + Row Locators",
    icon: FileSpreadsheet,
  },
  {
    source: "Voice / Call Audio",
    engine: "ffmpeg + Offline ASR",
    output: "Timestamped Transcript Segments",
    icon: Mic,
  },
  {
    source: "CCTV / Video Footage",
    engine: "ffmpeg/OpenCV + Person/Face & Frame OCR",
    output: "Video Timecodes + Frame Boxes",
    icon: Video,
  },
];

function StageConnector() {
  return (
    <div className="flex justify-center py-1">
      <div className="w-7 h-7 rounded-full bg-white border border-[#EAECEF] shadow-2xs flex items-center justify-center text-zinc-400">
        <ArrowDown className="w-3.5 h-3.5" />
      </div>
    </div>
  );
}

export function ArchitectureTab({
  onNavigateTab,
  onOpenInspector,
  onOpenExport,
}: ArchitectureTabProps) {
  return (
    <motion.div
      variants={tabTransition}
      initial="initial"
      animate="animate"
      exit="exit"
      className="flex flex-col gap-5 pb-6"
    >
      {/* Hero Banner */}
      <section className="bg-[#18181B] text-white rounded-[24px] p-6 sm:p-7 shadow-soft flex flex-col lg:flex-row lg:items-center justify-between gap-5">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-3 py-1 rounded-full bg-[#F25C2A] text-white text-[11px] font-bold">
              6-Stage Offline Architecture
            </span>
            <span className="px-3 py-1 rounded-full bg-white/10 text-zinc-200 font-mono text-[11px] font-semibold">
              Zero Cloud Calls
            </span>
          </div>
          <h2 className="text-xl sm:text-2xl font-bold mt-3 tracking-tight">
            From Raw Seized Exhibits to Court-Ready BSA Sec. 63 Handoff
          </h2>
          <p className="text-xs text-zinc-300 mt-1.5 max-w-3xl leading-relaxed">
            Every stage runs deterministically on a single offline laptop or
            station LAN server. Models load sequentially (Load → Run → Unload),
            raw evidence never leaves read-only storage, and export stays
            blocked until an officer inspects and resolves flagged items.
          </p>
        </div>
        <div className="flex flex-wrap gap-2 shrink-0">
          <span className="px-3.5 py-2 rounded-2xl bg-white/5 border border-white/10 text-xs font-mono text-emerald-300 flex items-center gap-2">
            <ShieldCheck className="w-4 h-4" />
            100% Air-Gapped
          </span>
          <span className="px-3.5 py-2 rounded-2xl bg-white/5 border border-white/10 text-xs font-mono text-zinc-200 flex items-center gap-2">
            <Lock className="w-4 h-4 text-[#F25C2A]" />
            Post-Ingestion SHA-256
          </span>
        </div>
      </section>

      {/* 6-Stage Pipeline Flow */}
      <motion.div
        variants={staggerContainer}
        initial="initial"
        animate="animate"
        className="flex flex-col gap-1.5"
      >
        {/* STAGE 1 */}
        <motion.section
          variants={staggerItem}
          className="bg-white rounded-[24px] p-5 sm:p-6 shadow-soft border border-[#EAECEF] flex flex-col sm:flex-row sm:items-center justify-between gap-4"
        >
          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-2xl bg-[#18181B] text-white font-mono text-sm font-bold flex items-center justify-center shrink-0">
              01
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <h3 className="text-base font-bold text-[#18181B]">
                  Read-Only Intake &amp; SHA-256 Vault
                </h3>
                <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 font-mono text-[11px] font-semibold">
                  Read-Only Working Copy
                </span>
              </div>
              <p className="text-xs text-zinc-500 mt-1">
                Every incoming screenshot, bank CSV, IPDR log, chat export,
                audio clip, or CCTV video is hashed with SHA-256 on first read
                and locked read-only.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => onNavigateTab("Evidence Vault")}
            className="px-4 py-2 rounded-full bg-[#F8F9FA] hover:bg-[#18181B] hover:text-white border border-[#EAECEF] text-xs font-semibold text-zinc-800 transition-colors cursor-pointer inline-flex items-center gap-1.5 shrink-0 self-start sm:self-auto"
          >
            <span>Open Vault</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </motion.section>

        <StageConnector />

        {/* STAGE 2 */}
        <motion.section
          variants={staggerItem}
          className="bg-white rounded-[24px] p-5 sm:p-6 shadow-soft border border-[#EAECEF] flex flex-col gap-4"
        >
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-2xl bg-[#F25C2A] text-white font-mono text-sm font-bold flex items-center justify-center shrink-0">
                02
              </div>
              <div>
                <div className="flex items-center gap-2 flex-wrap">
                  <h3 className="text-base font-bold text-[#18181B]">
                    Sequential Offline AI, Media &amp; Table Extraction
                  </h3>
                  <span className="px-2.5 py-0.5 rounded-full bg-[#FFF2ED] text-[#F25C2A] font-mono text-[11px] font-bold">
                    Load → Run → Unload • Zero Cloud Calls
                  </span>
                </div>
                <p className="text-xs text-zinc-500 mt-1">
                  Each modality runs in an isolated local pass so modest station
                  laptops never run out of RAM/VRAM.
                </p>
              </div>
            </div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F8F9FA] border border-[#EAECEF] font-mono text-[11px] text-zinc-600">
              <Cpu className="w-3.5 h-3.5 text-zinc-500" />
              5 Local Extractors
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-3">
            {EXTRACTION_PIPELINES.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.source}
                  className="rounded-2xl bg-[#F8F9FA] border border-[#EAECEF] p-4 flex flex-col justify-between gap-3"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-bold text-[#18181B]">
                        {item.source}
                      </span>
                      <Icon className="w-4 h-4 text-[#F25C2A] shrink-0" />
                    </div>
                    <div className="mt-2 px-2.5 py-1 rounded-lg bg-white border border-[#EAECEF] font-mono text-[11px] font-semibold text-zinc-700">
                      {item.engine}
                    </div>
                  </div>
                  <div className="text-[11px] text-zinc-600 leading-snug border-t border-zinc-200/70 pt-2">
                    <span className="font-mono text-[10px] uppercase text-zinc-400 block mb-0.5">
                      Outputs
                    </span>
                    {item.output}
                  </div>
                </div>
              );
            })}
          </div>
        </motion.section>

        <StageConnector />

        {/* STAGE 3 */}
        <motion.section
          variants={staggerItem}
          className="bg-white rounded-[24px] p-5 sm:p-6 shadow-soft border border-[#EAECEF] flex flex-col gap-4"
        >
          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-2xl bg-[#18181B] text-white font-mono text-sm font-bold flex items-center justify-center shrink-0">
              03
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <h3 className="text-base font-bold text-[#18181B]">
                  Claim-vs-Corroborated Cross-Modal Contradiction Engine
                </h3>
                <span className="px-2.5 py-0.5 rounded-full bg-zinc-100 text-zinc-700 font-mono text-[11px] font-semibold">
                  Zero False Forgery Flags
                </span>
              </div>
              <p className="text-xs text-zinc-500 mt-1">
                Separates unverified claims from corroborated bank/telecom
                records and applies deterministic guardrails.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <div className="rounded-2xl bg-[#F8F9FA] border border-[#EAECEF] p-4">
              <div className="flex items-center gap-2 text-xs font-bold text-[#18181B]">
                <GitCompare className="w-4 h-4 text-[#F25C2A]" />
                UTR/RRN vs. Bank CSV Reconciliation
              </div>
              <p className="text-xs text-zinc-600 mt-1.5 leading-relaxed">
                Exact + fuzzy OCR-confidence matching distinguishes a 1-digit
                misread (<span className="font-mono font-bold">8 vs B</span>)
                from a real amount mismatch (
                <span className="font-mono font-bold">₹45k vs ₹5k</span>).
              </p>
            </div>

            <div className="rounded-2xl bg-[#F8F9FA] border border-[#EAECEF] p-4">
              <div className="flex items-center gap-2 text-xs font-bold text-[#18181B]">
                <ShieldCheck className="w-4 h-4 text-rose-600" />
                CGNAT Source-Port Gate
              </div>
              <p className="text-xs text-zinc-600 mt-1.5 leading-relaxed">
                Blocks subscriber attribution whenever translated source port is
                missing (12.8 shared subscribers → 1 only with verified port).
              </p>
            </div>

            <div className="rounded-2xl bg-[#F8F9FA] border border-[#EAECEF] p-4">
              <div className="flex items-center gap-2 text-xs font-bold text-[#18181B]">
                <Eye className="w-4 h-4 text-indigo-600" />
                Tentative Media Lead Linking
              </div>
              <p className="text-xs text-zinc-600 mt-1.5 leading-relaxed">
                Audio clips and CCTV face/person boxes are linked strictly as
                investigative leads —{" "}
                <strong>never automated identity proof</strong>.
              </p>
            </div>
          </div>
        </motion.section>

        <StageConnector />

        {/* STAGE 4 & STAGE 5 SIDE BY SIDE */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <motion.section
            variants={staggerItem}
            className="bg-white rounded-[24px] p-5 sm:p-6 shadow-soft border border-[#EAECEF] flex flex-col justify-between gap-4"
          >
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-2xl bg-[#18181B] text-white font-mono text-sm font-bold flex items-center justify-center shrink-0">
                04
              </div>
              <div>
                <h3 className="text-base font-bold text-[#18181B]">
                  Uncertainty-Aware Interval Timeline
                </h3>
                <p className="text-xs text-zinc-500 mt-1 leading-relaxed">
                  Applies Gladyshev causal bounding &amp; DVR clock-drift
                  intervals (±4 min) so overlapping windows are flagged rather
                  than forced into a false linear order.
                </p>
              </div>
            </div>
            <div className="flex items-center justify-between pt-2 border-t border-zinc-100">
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-zinc-500">
                <Clock className="w-3.5 h-3.5 text-[#F25C2A]" />
                Interval Bounds Preserved
              </span>
              <button
                type="button"
                onClick={() => onNavigateTab("Timeline")}
                className="px-4 py-1.5 rounded-full bg-[#F8F9FA] hover:bg-[#18181B] hover:text-white border border-[#EAECEF] text-xs font-semibold text-zinc-800 transition-colors cursor-pointer inline-flex items-center gap-1.5"
              >
                <span>View Time Order</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </motion.section>

          <motion.section
            variants={staggerItem}
            className="bg-[#FFF2ED]/60 rounded-[24px] p-5 sm:p-6 shadow-soft border border-[#F25C2A]/30 flex flex-col justify-between gap-4"
          >
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-2xl bg-[#F25C2A] text-white font-mono text-sm font-bold flex items-center justify-center shrink-0">
                05
              </div>
              <div>
                <div className="flex items-center gap-2 flex-wrap">
                  <h3 className="text-base font-bold text-[#18181B]">
                    Selective &ldquo;Look First, AI Second&rdquo; Queue
                  </h3>
                  <span className="px-2.5 py-0.5 rounded-full bg-[#F25C2A] text-white text-[10px] font-bold">
                    Blocks Export Until Resolved
                  </span>
                </div>
                <p className="text-xs text-zinc-700 mt-1 leading-relaxed">
                  Officer inspects the raw exhibit with AI overlays hidden, logs
                  their observation, and only then unlocks AI &amp; ledger
                  comparison.
                </p>
              </div>
            </div>
            <div className="flex items-center justify-between pt-2 border-t border-[#F25C2A]/20">
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#9A3412]">
                <Eye className="w-3.5 h-3.5" />
                Anti-Automation-Bias Gate
              </span>
              <button
                type="button"
                onClick={onOpenInspector}
                className="px-4 py-1.5 rounded-full bg-[#F25C2A] hover:brightness-110 text-white text-xs font-bold transition-all cursor-pointer inline-flex items-center gap-1.5"
              >
                <span>Try Inspector</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </motion.section>
        </div>

        <StageConnector />

        {/* STAGE 6 */}
        <motion.section
          variants={staggerItem}
          className="bg-white rounded-[24px] p-5 sm:p-6 shadow-soft border border-[#EAECEF] flex flex-col gap-4"
        >
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-2xl bg-[#18181B] text-white font-mono text-sm font-bold flex items-center justify-center shrink-0">
                06
              </div>
              <div>
                <h3 className="text-base font-bold text-[#18181B]">
                  Split Court-Handoff Export, Optional Read-Only Q&amp;A &amp;
                  Audit Verification
                </h3>
                <p className="text-xs text-zinc-500 mt-1">
                  Separates read-only working copies from AI triage notes so
                  draft submissions remain strictly compliant.
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={onOpenExport}
              className="px-4 py-2 rounded-full bg-[#18181B] hover:bg-zinc-800 text-white text-xs font-semibold transition-colors cursor-pointer inline-flex items-center gap-1.5 shrink-0"
            >
              <span>Open Court Checklist</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <div className="rounded-2xl bg-[#F8F9FA] border border-[#EAECEF] p-4">
              <div className="flex items-center gap-2 font-mono text-xs font-bold text-emerald-700">
                <FolderLock className="w-4 h-4 shrink-0" />
                <span className="truncate">
                  /01_ReadOnly_Working_Copy_And_BSA63_Checklist/
                </span>
              </div>
              <p className="text-xs text-zinc-600 mt-2">
                Working Copies + SHA-256 Hashes + Unsigned BSA Sec. 63(4) Part
                A/B Checklist.
              </p>
            </div>

            <div className="rounded-2xl bg-[#F8F9FA] border border-[#EAECEF] p-4">
              <div className="flex items-center gap-2 font-mono text-xs font-bold text-[#F25C2A]">
                <FolderSearch className="w-4 h-4 shrink-0" />
                <span className="truncate">
                  /02_AI_Triage_And_Review_Audit/
                </span>
              </div>
              <p className="text-xs text-zinc-600 mt-2">
                Non-Evidentiary AI Brief + Provenance + Complete Officer Review
                Log.
              </p>
            </div>

            <div
              onClick={() => onNavigateTab("Read-Only Q&A")}
              className="rounded-2xl bg-[#F8F9FA] hover:bg-[#FFF2ED]/50 border border-[#EAECEF] p-4 cursor-pointer transition-colors"
            >
              <div className="flex items-center justify-between gap-2 text-xs font-bold text-[#18181B]">
                <span className="flex items-center gap-2">
                  <MessageSquareQuote className="w-4 h-4 text-zinc-700 shrink-0" />
                  Optional Read-Only Q&amp;A
                </span>
                <ArrowRight className="w-3.5 h-3.5 text-zinc-400" />
              </div>
              <p className="text-xs text-zinc-600 mt-2">
                Station/Server Tier — Answers strictly over verified case
                records.
              </p>
            </div>
          </div>
        </motion.section>

        {/* SCENE 6: ON-PREMISE STATION SERVER SCALING & TEAM PRAMANA */}
        <motion.section
          variants={staggerItem}
          className="mt-4 bg-[#18181B] text-white rounded-[24px] p-6 sm:p-7 shadow-soft border border-white/10 flex flex-col lg:flex-row lg:items-center justify-between gap-6"
        >
          <div className="space-y-3 max-w-2xl">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-3 py-1 rounded-full bg-[#F25C2A] text-white text-[11px] font-bold">
                Station-Scale Deployment
              </span>
              <span className="px-3 py-1 rounded-full bg-white/10 text-zinc-200 font-mono text-[11px]">
                No Public Cloud • No Per-Seat Licence
              </span>
            </div>
            <h3 className="text-lg sm:text-xl font-bold">
              Same Offline Core Scales to 1 On-Premise Server Per Station
            </h3>
            <p className="text-xs text-zinc-300 leading-relaxed">
              Pramana does not decide guilt or sign certificates. It makes sure
              no victim is called a liar by a machine, and no stranger is named
              from a shared IP.
            </p>
            <div className="pt-1 flex items-center gap-2 text-xs font-semibold text-white">
              <span className="w-2 h-2 rounded-full bg-emerald-400" />
              <span>Team Pramana — Offline Digital Evidence Triage</span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 shrink-0 text-xs">
            <div className="rounded-2xl bg-white/5 border border-white/10 p-4 flex flex-col gap-2">
              <Laptop className="w-4 h-4 text-emerald-400" />
              <div className="font-bold">Officer Laptop</div>
              <div className="text-[11px] text-zinc-400">
                100% air-gapped intake, OCR &amp; SHA-256 vault
              </div>
            </div>
            <div className="rounded-2xl bg-white/5 border border-white/10 p-4 flex flex-col gap-2">
              <Server className="w-4 h-4 text-[#F25C2A]" />
              <div className="font-bold">Station LAN Server</div>
              <div className="text-[11px] text-zinc-400">
                Audio ASR, CCTV frames &amp; verified Q&amp;A over local Wi-Fi
              </div>
            </div>
            <div className="rounded-2xl bg-white/5 border border-white/10 p-4 flex flex-col gap-2">
              <ShieldCheck className="w-4 h-4 text-sky-400" />
              <div className="font-bold">Court Handoff</div>
              <div className="text-[11px] text-zinc-400">
                Split raw Sec. 63 pack + non-evidentiary AI audit
              </div>
            </div>
          </div>
        </motion.section>
      </motion.div>
    </motion.div>
  );
}
