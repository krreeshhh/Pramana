"use client";

import { motion } from "framer-motion";
import { AlertTriangle, Clock, Flag, Mic, Video } from "lucide-react";
import { tabTransition } from "@/lib/animations";

interface TimelineTabProps {
  activeCaseId: string;
}

interface TimelineEntry {
  id: string;
  istWindow: string;
  mediaTimestamp?: string;
  mediaKind?: "audio" | "video";
  title: string;
  description?: string;
  badgeLabel: string;
  tone: "blue" | "orange" | "amber" | "indigo";
}

const TIMELINE_BY_CASE: Record<string, TimelineEntry[]> = {
  "PRM-2026-042": [
    {
      id: "t1",
      istWindow: "09:40:00 – 09:40:30 IST",
      title: "1. Scammer sends UPI ID in Hinglish chat (chat_export_01.txt)",
      badgeLabel: "Exact Phone Time",
      tone: "blue",
    },
    {
      id: "t2",
      istWindow: "09:42:00 – 09:51:30 IST (Overlapping Window)",
      title: "2. UPI Transfer Screenshots & Telecom IP Session Overlap",
      description:
        "upi_receipt_01.png, upi_receipt_02.png, and ipdr_session_04.csv overlap — flagged for officer check rather than forced linear order.",
      badgeLabel: "Needs Officer Check",
      tone: "orange",
    },
    {
      id: "t3",
      istWindow: "09:44:00 – 09:44:15 IST",
      title: "3. Beneficiary Handle Confirmed (whatsapp_threat_02.txt)",
      description:
        "UPI handle mule@okaxis matched against mule_account_ledger_03.csv.",
      badgeLabel: "Text Corroborated",
      tone: "blue",
    },
  ],
  "CYB-2026-0389": [
    {
      id: "t1",
      istWindow: "14:20:00 – 14:20:45 IST",
      title: "1. HDFC NEFT Advice Screenshot (neft_advice_hdfc.png)",
      description:
        "UTR HDFCN26340981234 (1-digit typo vs Bank Row #18) — awaiting digit check.",
      badgeLabel: "Needs Officer Check",
      tone: "orange",
    },
    {
      id: "t2",
      istWindow: "14:35:00 – 14:35:30 IST",
      title: "2. Fake Trading Wallet Screenshot (trading_app_wallet_02.png)",
      description: "App shows ₹4,80,000 profit vs ₹0 bank settlement.",
      badgeLabel: "App Mismatch",
      tone: "amber",
    },
    {
      id: "t3",
      istWindow: "15:04:00 – 15:04:18 IST",
      mediaTimestamp: "Audio 00:12 – 00:18",
      mediaKind: "audio",
      title: "3. Scammer Call Recording (scammer_call_rec_01.wav)",
      description:
        'Offline Whisper ASR segment [00:12–00:18]: "...transfer 45k to mule UPI now..." — officer must listen.',
      badgeLabel: "Audio Timecode",
      tone: "indigo",
    },
    {
      id: "t4",
      istWindow: "15:18:00 – 15:18:19 IST",
      mediaTimestamp: "Audio 00:04 – 00:19",
      mediaKind: "audio",
      title: "4. WhatsApp Voice Note (whatsapp_voice_note_02.mp3)",
      description:
        'Offline ASR segment [00:04–00:19]: "...pay ₹1.2L margin fee before 5 PM..." — verified by officer.',
      badgeLabel: "Audio Verified",
      tone: "blue",
    },
  ],
  "CYB-2026-0401": [
    {
      id: "t1",
      istWindow: "10:02:00 – 10:02:39 IST",
      mediaTimestamp: "Audio 00:24 – 00:39",
      mediaKind: "audio",
      title: "1. Telecom IVR Call Recording (telecom_ivr_call_03.wav)",
      description:
        'Offline ASR segment [00:24–00:39]: "...confirming eSIM activation request..." — audio clue only.',
      badgeLabel: "Audio Timecode",
      tone: "indigo",
    },
    {
      id: "t2",
      istWindow: "10:11:00 – 10:19:00 IST (DVR Clock Drift ±4 min)",
      mediaTimestamp: "Video 01:14 • Frame #1850",
      mediaKind: "video",
      title: "2. ATM Booth CCTV Clip (atm_booth_cctv_06.mp4)",
      description:
        "OpenCV person/face detection at 01:14 (Frame #1850); DVR clock uncalibrated (±4 min uncertainty interval applied).",
      badgeLabel: "DVR Clock Drift",
      tone: "amber",
    },
    {
      id: "t3",
      istWindow: "10:12:00 – 10:12:30 IST (Overlapping Window)",
      title: "3. SIM Swap UPI Screenshot (sim_swap_upi_04.png)",
      description:
        "Overlaps with CCTV DVR drift window — flagged for officer check.",
      badgeLabel: "Needs Officer Check",
      tone: "orange",
    },
    {
      id: "t4",
      istWindow: "10:28:00 – 10:28:25 IST",
      mediaTimestamp: "Video 00:20 – 00:25 • Frame #412",
      mediaKind: "video",
      title: "4. KYC Screen Capture Video (kyc_screen_capture_02.mp4)",
      description:
        "Frame OCR captured eSIM activation OTP prompt at 00:20–00:25 (Frame #412).",
      badgeLabel: "Video Timecode",
      tone: "indigo",
    },
  ],
  "PRM-2026-045": [
    {
      id: "t1",
      istWindow: "14 Nov 2026 • 18:41:55 IST",
      title: "1. Bank Ledger Credit (bank_ledger.csv)",
      description:
        "Authoritative BANK_TXN row records ₹15,000 credited under UTR 420199990001 (alias Ramesh_B_Axis).",
      badgeLabel: "Ledger Anchor",
      tone: "blue",
    },
    {
      id: "t2",
      istWindow: "14 Nov 2026 • 18:42:08 IST",
      title: "2. Telecom IPDR Log (ipdr_syslog.csv)",
      description:
        "RFC 5737 IP 203.0.113.45 logged without source_port — CGNAT attribution blocked until port log arrives.",
      badgeLabel: "Needs Officer Check",
      tone: "orange",
    },
    {
      id: "t3",
      istWindow: "14 Nov 2026 • 18:42:10 – 18:43:05 IST",
      title: "3. Tanglish WhatsApp Chat & Spliced Receipt",
      description:
        "Ramesh_Broker claims 'naan 45000 anupitten' with upi_spliced_stfd.jpg; Victim_Store reports ₹15,000 in bank statement.",
      badgeLabel: "Needs Officer Check",
      tone: "orange",
    },
  ],
};

export function TimelineTab({ activeCaseId }: TimelineTabProps) {
  const entries =
    TIMELINE_BY_CASE[activeCaseId] ?? TIMELINE_BY_CASE["PRM-2026-042"];
  const flaggedCount = entries.filter((e) => e.tone === "orange").length;

  return (
    <motion.div
      variants={tabTransition}
      initial="initial"
      animate="animate"
      exit="exit"
      className="flex flex-col gap-5"
    >
      <section className="bg-white rounded-[24px] p-6 md:p-8 shadow-soft border border-[#EAECEF] flex flex-col gap-6">
        {/* Card Header */}
        <div className="flex flex-wrap items-start justify-between gap-4 pb-4 border-b border-[#EAECEF]">
          <div className="max-w-2xl">
            <h2 className="text-lg font-bold text-[#18181B]">
              Event Time Order (With Clock Uncertainty &amp; Media Timecodes)
            </h2>
            <p className="text-xs text-zinc-500 mt-1">
              Shows IST clock uncertainty windows alongside exact audio
              segments and video frame timecodes.
            </p>
          </div>
          <span className="px-3.5 py-1.5 rounded-full bg-[#FFF2ED] text-[#F25C2A] text-xs font-semibold inline-flex items-center gap-1.5 shrink-0">
            <AlertTriangle className="w-3.5 h-3.5" />
            {flaggedCount > 0
              ? `${flaggedCount} Overlapping Window Flagged`
              : "Chronology Verified"}
          </span>
        </div>

        {/* Stacked Timeline Interval Cards */}
        <div className="flex flex-col gap-4">
          {entries.map((entry) => {
            const isHighlighted = entry.tone === "orange";
            return (
              <article
                key={entry.id}
                className={`rounded-2xl p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 border ${
                  isHighlighted
                    ? "bg-[#FFF2ED]/65 border-[#F25C2A]/35 shadow-2xs"
                    : "bg-[#F8F9FA] border-[#EAECEF]"
                }`}
              >
                <div className="flex flex-col gap-1.5 max-w-3xl">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={`font-mono text-xs ${
                        isHighlighted
                          ? "text-[#F25C2A] font-semibold"
                          : "text-zinc-500"
                      }`}
                    >
                      {entry.istWindow}
                    </span>
                    {entry.mediaTimestamp && (
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-white border border-[#EAECEF] font-mono text-[11px] font-bold text-indigo-700">
                        {entry.mediaKind === "video" ? (
                          <Video className="w-3 h-3" />
                        ) : (
                          <Mic className="w-3 h-3" />
                        )}
                        {entry.mediaTimestamp}
                      </span>
                    )}
                  </div>
                  <h3 className="text-sm font-bold text-[#18181B]">
                    {entry.title}
                  </h3>
                  {entry.description && (
                    <p className="text-xs text-zinc-600">{entry.description}</p>
                  )}
                </div>

                <div className="shrink-0 self-start md:self-auto">
                  {entry.tone === "orange" && (
                    <span className="inline-flex items-center gap-1.5 bg-[#F25C2A] text-white rounded-full px-3.5 py-1.5 font-mono text-[11px] font-semibold">
                      <Flag className="w-3 h-3" />
                      {entry.badgeLabel}
                    </span>
                  )}
                  {entry.tone === "blue" && (
                    <span className="inline-flex items-center gap-1.5 bg-sky-100 text-sky-900 rounded-full px-3.5 py-1 font-mono text-[11px] font-semibold">
                      <span className="w-1.5 h-1.5 rounded-full bg-sky-600" />
                      {entry.badgeLabel}
                    </span>
                  )}
                  {entry.tone === "amber" && (
                    <span className="inline-flex items-center gap-1.5 bg-[#FFF2ED] text-[#9A3412] rounded-full px-3.5 py-1 font-mono text-[11px] font-semibold">
                      <Clock className="w-3 h-3" />
                      {entry.badgeLabel}
                    </span>
                  )}
                  {entry.tone === "indigo" && (
                    <span className="inline-flex items-center gap-1.5 bg-indigo-50 text-indigo-800 rounded-full px-3.5 py-1 font-mono text-[11px] font-semibold">
                      {entry.mediaKind === "video" ? (
                        <Video className="w-3 h-3" />
                      ) : (
                        <Mic className="w-3 h-3" />
                      )}
                      {entry.badgeLabel}
                    </span>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </motion.div>
  );
}
