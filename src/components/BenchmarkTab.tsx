"use client";

import { motion } from "framer-motion";
import { tabTransition } from "@/lib/animations";

export function BenchmarkTab() {
  return (
    <motion.div
      variants={tabTransition}
      initial="initial"
      animate="animate"
      exit="exit"
      className="flex flex-col gap-5"
    >
      {/* Scene 1 & Scene 2 Visual Hook Row */}
      <section className="grid grid-cols-1 md:grid-cols-12 gap-4">
        {/* Scene 1: 0.23% Dark Hook Card */}
        <div className="md:col-span-5 bg-[#09090B] text-white rounded-[24px] p-6 shadow-soft flex flex-col justify-between gap-3 border border-white/10">
          <div className="flex items-center justify-between gap-2">
            <span className="px-2.5 py-0.5 rounded-full bg-white/10 text-zinc-300 font-mono text-[10px] font-semibold uppercase tracking-wider">
              Karnataka IT Act (2020–Jul 2025)
            </span>
            <span className="text-[11px] font-mono text-[#F25C2A] font-bold">
              204 / 85,000+
            </span>
          </div>
          <div className="my-1">
            <div className="text-5xl sm:text-6xl font-extrabold tracking-tight text-white">
              0.23%
            </div>
            <div className="text-xs text-zinc-400 mt-2 leading-relaxed">
              Only <strong className="text-white">204 convictions</strong> out
              of <strong className="text-white">85,000+ cases</strong> —
              digital evidence broke before it ever reached court.
            </div>
          </div>
        </div>

        {/* Scene 2: National Bottleneck (24.03 Lakh vs 35 Labs) */}
        <div className="md:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="bg-white rounded-[24px] p-6 shadow-soft border border-[#EAECEF] flex flex-col justify-between">
            <span className="text-[11px] font-mono font-semibold text-zinc-400 uppercase tracking-wider">
              Annual Financial Fraud
            </span>
            <div className="my-2">
              <div className="text-4xl font-extrabold tracking-tight text-[#18181B]">
                24.03 Lakh
              </div>
              <div className="text-xs font-semibold text-zinc-600 mt-1">
                Complaints per year across India
              </div>
            </div>
            <div className="text-[11px] text-zinc-500">
              First handled by station officers with separate chats,
              screenshots, bank CSVs &amp; telecom logs.
            </div>
          </div>

          <div className="bg-white rounded-[24px] p-6 shadow-soft border border-[#EAECEF] flex flex-col justify-between">
            <span className="text-[11px] font-mono font-semibold text-[#F25C2A] uppercase tracking-wider">
              National Capacity Gap
            </span>
            <div className="my-2">
              <div className="text-4xl font-extrabold tracking-tight text-[#F25C2A]">
                35 Labs
              </div>
              <div className="text-xs font-semibold text-zinc-600 mt-1">
                Core forensic labs nationwide
              </div>
            </div>
            <div className="text-[11px] text-zinc-500">
              Pramana runs offline on station PCs so evidence stays intact
              before lab or court submission.
            </div>
          </div>
        </div>
      </section>

      {/* Scene 1 & 2 Context Banner */}
      <section className="bg-[#18181B] text-white rounded-[24px] p-6 sm:p-7 shadow-soft flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <span className="px-3 py-1 rounded-full bg-[#F25C2A] text-white text-[11px] font-bold">
            Synthetic Test Results (Case PRM-2026-042)
          </span>
          <h2 className="text-xl sm:text-2xl font-bold mt-3">
            Why Existing Workflows Break Before Court
          </h2>
          <p className="text-xs text-zinc-300 mt-1.5 max-w-2xl leading-relaxed">
            Across 85,000+ IT Act cases in Karnataka, only 204 convictions
            (0.23%) were secured—while 24.03 lakh financial-fraud complaints
            overwhelm just 35 forensic labs. Manual triage and brittle
            automation fail before evidence ever reaches a magistrate.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-3 shrink-0">
          <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
            <div className="text-2xl font-extrabold text-[#F25C2A]">0 of 48</div>
            <div className="text-[11px] text-zinc-300 mt-1">
              Genuine Receipts Wrongly Accused
            </div>
          </div>
          <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
            <div className="text-2xl font-extrabold text-sky-400">
              12.8 → 1
            </div>
            <div className="text-[11px] text-zinc-300 mt-1">
              Subscribers After Adding Source Port
            </div>
          </div>
        </div>
      </section>

      {/* Scene 3: Three-Column Comparison */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white rounded-[24px] p-6 shadow-soft border border-[#EAECEF]">
          <span className="text-[11px] font-mono font-semibold text-zinc-500">
            1. Manual Officer
          </span>
          <h3 className="text-base font-bold text-zinc-900 mt-2">
            Zoom, Read 12 Digits, Ctrl+F
          </h3>
          <p className="text-xs text-zinc-600 mt-2 leading-relaxed">
            Cross-checking compressed WhatsApp screenshots against raw bank CSVs
            by eye. Fatigue sets in rapidly and breaks down completely at 60
            receipts vs. 240 ledger rows.
          </p>
        </div>

        <div className="bg-white rounded-[24px] p-6 shadow-soft border border-rose-200">
          <span className="text-[11px] font-mono font-semibold text-rose-600">
            2. Exact-Match OCR Tool
          </span>
          <h3 className="text-base font-bold text-zinc-900 mt-2">
            1-Character Misread = Forged
          </h3>
          <p className="text-xs text-zinc-600 mt-2 leading-relaxed">
            Rigid string matching treats compression artifacts as tampering. A
            single <span className="font-mono font-bold">8</span> misread as{" "}
            <span className="font-mono font-bold">B</span> wrongly accused 10 of
            48 genuine receipts.
          </p>
        </div>

        <div className="bg-white rounded-[24px] p-6 shadow-soft border border-amber-200">
          <span className="text-[11px] font-mono font-semibold text-[#F25C2A]">
            3. Cloud AI Chatbot
          </span>
          <h3 className="text-base font-bold text-zinc-900 mt-2">
            Unsafe Uploads &amp; Hallucinations
          </h3>
          <p className="text-xs text-zinc-600 mt-2 leading-relaxed">
            Uploading victim PII to external servers violates chain-of-custody,
            while ungrounded summaries risk immediate Supreme Court Sept 2026
            admissibility rejection.
          </p>
        </div>
      </section>

      {/* Scene 5: Synthetic Test Metrics Summary Table */}
      <section className="bg-white rounded-[24px] p-6 shadow-soft border border-[#EAECEF]">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
          <h3 className="text-sm font-bold text-zinc-900">
            Synthetic Test Benchmark Numbers (60 Receipts • 240 Ledger Rows)
          </h3>
          <span className="text-[11px] font-mono font-semibold text-zinc-400">
            Offline Deterministic Verification
          </span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
          <div className="p-4 rounded-2xl bg-[#F8F9FA] border border-[#EAECEF]">
            <div className="text-xl font-extrabold text-zinc-900">0 of 48</div>
            <div className="text-[11px] text-zinc-500 mt-1">
              False Accusations (vs 10/48 exact)
            </div>
          </div>
          <div className="p-4 rounded-2xl bg-[#F8F9FA] border border-[#EAECEF]">
            <div className="text-xl font-extrabold text-zinc-900">0 of 12</div>
            <div className="text-[11px] text-zinc-500 mt-1">
              Missed Tampering (100% caught)
            </div>
          </div>
          <div className="p-4 rounded-2xl bg-[#F8F9FA] border border-[#EAECEF]">
            <div className="text-xl font-extrabold text-zinc-900">23.3%</div>
            <div className="text-[11px] text-zinc-500 mt-1">
              Routed to Human Review
            </div>
          </div>
          <div className="p-4 rounded-2xl bg-[#F8F9FA] border border-[#EAECEF]">
            <div className="text-xl font-extrabold text-zinc-900">12.8 → 1</div>
            <div className="text-[11px] text-zinc-500 mt-1">
              CGNAT Narrowing
            </div>
          </div>
        </div>
      </section>

      {/* Scene 6: Public Forensic Datasets, Statutory Citations & Local Synthetic Bundle */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <div className="lg:col-span-7 bg-white rounded-[24px] p-6 shadow-soft border border-[#EAECEF]">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
            <h3 className="text-sm font-bold text-zinc-900">
              Public Forensic Datasets &amp; Official Citations
            </h3>
            <span className="text-[11px] font-mono font-semibold text-[#F25C2A]">
              Verified External References
            </span>
          </div>
          <div className="space-y-2.5 text-xs">
            <div className="p-3 rounded-2xl bg-[#F8F9FA] border border-[#EAECEF]">
              <div className="flex items-center justify-between gap-2 font-semibold text-zinc-900">
                <span>Zegkim/STFD (Screenshot Text Forgery Dataset)</span>
                <a
                  href="https://huggingface.co/datasets/Zegkim/STFD"
                  target="_blank"
                  rel="noreferrer"
                  className="text-[11px] font-mono text-[#F25C2A] hover:underline"
                >
                  Hugging Face ↗
                </a>
              </div>
              <p className="text-[11px] text-zinc-500 mt-1">
                Smartphone screenshot text-forgery test inputs for OCR and visual inspection (check HF card reuse terms).
              </p>
            </div>

            <div className="p-3 rounded-2xl bg-[#F8F9FA] border border-[#EAECEF]">
              <div className="flex items-center justify-between gap-2 font-semibold text-zinc-900">
                <span>Scam-AI/AIForge-Doc-v2 &amp; gpt4o-receipt</span>
                <a
                  href="https://huggingface.co/Scam-AI"
                  target="_blank"
                  rel="noreferrer"
                  className="text-[11px] font-mono text-[#F25C2A] hover:underline"
                >
                  Hugging Face ↗
                </a>
              </div>
              <p className="text-[11px] text-zinc-500 mt-1">
                3,066 paired GPT-Image-2 forgeries (GPT-4o scores 0.509 AUC on 1,624-image test split; DocTamper drops 0.98 → 0.563 AUC) — motivates bank-ledger cross-checks over standalone LLM guessing.
              </p>
            </div>

            <div className="p-3 rounded-2xl bg-[#F8F9FA] border border-[#EAECEF]">
              <div className="flex items-center justify-between gap-2 font-semibold text-zinc-900">
                <span>DocTamper (CVPR 2023 • 170k Images)</span>
                <a
                  href="https://zenodo.org/records/15095089"
                  target="_blank"
                  rel="noreferrer"
                  className="text-[11px] font-mono text-[#F25C2A] hover:underline"
                >
                  Zenodo ↗
                </a>
              </div>
              <p className="text-[11px] text-zinc-500 mt-1">
                Bilingual zh/en academic tampering benchmark (research-only context).
              </p>
            </div>

            <div className="p-3 rounded-2xl bg-[#F8F9FA] border border-[#EAECEF]">
              <div className="font-semibold text-zinc-900">
                NCRB 2024 &amp; BSA Sec. 63(4) Legal Basis
              </div>
              <p className="text-[11px] text-zinc-500 mt-1">
                NCRB 2024: 73,987 of 1,01,928 cybercrime FIRs (72.6%) had Fraud motive; NCRP 2025: 24,02,579 complaints (₹22,495 Cr). Hash nexus upheld in <em>Pune Bar Association v. Union of India</em> (W.P.(C) No. 599 of 2026).
              </p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 bg-white rounded-[24px] p-6 shadow-soft border border-[#EAECEF] flex flex-col justify-between gap-4">
          <div>
            <span className="px-2.5 py-0.5 rounded-full bg-zinc-100 text-zinc-700 font-mono text-[10px] font-semibold uppercase tracking-wider">
              Case PRM-2026-045 Bundle
            </span>
            <h3 className="text-sm font-bold text-zinc-900 mt-2.5">
              Synthetic Indian UPI Test Dataset
            </h3>
            <p className="text-[11px] text-zinc-500 mt-1 leading-relaxed">
              Ready-to-upload synthetic files wired into Case{" "}
              <span className="font-mono font-semibold text-zinc-800">
                PRM-2026-045
              </span>{" "}
              with separated bank/IPDR exports and RFC 5737 documentation IP{" "}
              <span className="font-mono">203.0.113.45</span>.
            </p>
            <div className="mt-3 space-y-2">
              <a
                href="/datasets/chat_tanglish.txt"
                download
                className="flex items-center justify-between px-3 py-2.5 rounded-xl bg-[#F8F9FA] hover:bg-zinc-100 border border-[#EAECEF] text-xs font-medium text-zinc-800 transition-colors"
              >
                <span className="font-mono">chat_tanglish.txt</span>
                <span className="text-[11px] text-[#F25C2A] font-semibold">
                  Download ↓
                </span>
              </a>
              <a
                href="/datasets/bank_ledger.csv"
                download
                className="flex items-center justify-between px-3 py-2.5 rounded-xl bg-[#F8F9FA] hover:bg-zinc-100 border border-[#EAECEF] text-xs font-medium text-zinc-800 transition-colors"
              >
                <span className="font-mono">bank_ledger.csv</span>
                <span className="text-[11px] text-[#F25C2A] font-semibold">
                  Download ↓
                </span>
              </a>
              <a
                href="/datasets/ipdr_syslog.csv"
                download
                className="flex items-center justify-between px-3 py-2.5 rounded-xl bg-[#F8F9FA] hover:bg-zinc-100 border border-[#EAECEF] text-xs font-medium text-zinc-800 transition-colors"
              >
                <span className="font-mono">ipdr_syslog.csv</span>
                <span className="text-[11px] text-[#F25C2A] font-semibold">
                  Download ↓
                </span>
              </a>
              <a
                href="/datasets/upi_spliced_stfd.jpg"
                download
                className="flex items-center justify-between px-3 py-2.5 rounded-xl bg-[#F8F9FA] hover:bg-zinc-100 border border-[#EAECEF] text-xs font-medium text-zinc-800 transition-colors"
              >
                <span className="font-mono">upi_spliced_stfd.jpg</span>
                <span className="text-[11px] text-[#F25C2A] font-semibold">
                  Download ↓
                </span>
              </a>
              <a
                href="/datasets/ai_inpainted_aiforge.png"
                download
                className="flex items-center justify-between px-3 py-2.5 rounded-xl bg-[#F8F9FA] hover:bg-zinc-100 border border-[#EAECEF] text-xs font-medium text-zinc-800 transition-colors"
              >
                <span className="font-mono">ai_inpainted_aiforge.png</span>
                <span className="text-[11px] text-[#F25C2A] font-semibold">
                  Download ↓
                </span>
              </a>
            </div>
          </div>
          <div className="text-[11px] text-zinc-500 bg-amber-50 border border-amber-200 rounded-xl p-3">
            Tip: Switch to Case <strong className="text-zinc-800">PRM-2026-045</strong> in the Case Directory or upload these files into{" "}
            <strong className="text-zinc-800">Original Files</strong> to test live SHA-256 locking.
          </div>
        </div>
      </section>
    </motion.div>
  );
}
