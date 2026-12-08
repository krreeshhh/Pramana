import { CaseDirectoryItem, TriageItem, VaultFileItem, VelocityBatch } from "@/types/pramana";

export const VELOCITY_DATA: VelocityBatch[] = [
  { batch: "Lot 1", verified: 42, flagged: 24 },
  { batch: "Lot 2", verified: 30, flagged: 48 },
  { batch: "Lot 3", verified: 24, flagged: 38 },
  { batch: "Lot 4", verified: 38, flagged: 34 },
  { batch: "Lot 5", verified: 30, flagged: 50 },
  { batch: "Lot 6", verified: 52, flagged: 40 },
  { batch: "Lot 7", verified: 38, flagged: 32 },
  { batch: "Lot 8", verified: 25, flagged: 36 },
];

// CASE 1: IMAGES & TEXT ONLY (Screenshots + Hinglish Chat + CSV)
export const DEFAULT_TRIAGE_ITEMS: TriageItem[] = [
  {
    id: "SCN-B",
    source: "upi_receipt_02.png",
    sourceType: "Screenshot",
    claim: "RRN 63401928471B • ₹45,000",
    state: "NEAR_MATCH",
    stateLabel: "Scenario B: 8 vs B",
    detail:
      "Image OCR (4-pt bbox) 1 char off (8 read as B) vs Bank CSV Row #42 (634019284718, ₹45,000) — Not called forged",
    status: "Needs Check",
    mediaKind: "receipt",
    timestamp: "06 Dec 2026 09:42 IST",
    batch: "Lot 1",
  },
  {
    id: "SCN-A",
    source: "upi_receipt_01.png",
    sourceType: "Screenshot",
    claim: "RRN 634019991204 • ₹45,000",
    state: "CONTRADICTED",
    stateLabel: "Scenario A: Mismatch",
    detail:
      "Receipt image claims ₹45,000, but mule_account_ledger_03.csv says ₹5,000 — Contradicted",
    status: "Needs Check",
    mediaKind: "receipt",
    timestamp: "06 Dec 2026 09:48 IST",
    batch: "Lot 2",
  },
  {
    id: "IPDR-04",
    source: "ipdr_session_04.csv",
    sourceType: "Text / CSV",
    claim: "Public IP 203.0.113.45 • Port: Missing",
    state: "CGNAT_BLOCKED",
    stateLabel: "CGNAT: 12.8 Suspects",
    detail:
      "CSV normalizer flagged missing source port — 12.8 possible subscribers; attribution blocked",
    status: "Stopped",
    mediaKind: "ipdr",
    timestamp: "06 Dec 2026 09:51 IST",
    batch: "Lot 3",
  },
  {
    id: "CHAT-01",
    source: "chat_export_01.txt",
    sourceType: "Hinglish Chat",
    claim: "+91-98110-44219 • mule@okaxis • ₹45,000",
    state: "NEAR_MATCH",
    stateLabel: "Unverified Claim",
    detail:
      "Hinglish regex + NER char spans [48..61], [74..86] — treated as claim until corroborated",
    status: "Needs Check",
    mediaKind: "chat",
    timestamp: "06 Dec 2026 09:40 IST",
    batch: "Lot 4",
  },
  {
    id: "CHAT-02",
    source: "whatsapp_threat_02.txt",
    sourceType: "Hinglish Chat",
    claim: "UPI Handle mule@okaxis • Confirmed in Bank CSV",
    state: "CORROBORATED",
    stateLabel: "Text Corroborated",
    detail:
      "Text entity matched against mule_account_ledger_03.csv beneficiary column",
    status: "Verified",
    mediaKind: "chat",
    timestamp: "06 Dec 2026 09:44 IST",
    batch: "Lot 5",
  },
];

export const INITIAL_CASE_DIRECTORY: CaseDirectoryItem[] = [
  {
    id: "PRM-2026-042",
    title: "₹45,000 UPI Fraud with Mule Account (Images + Text Only)",
    category: "Digital Arrest & UPI Money Fraud",
    files: 60,
    verified: 48,
    contradictions: 2,
    status: "Images + Text",
    officerNotes:
      "42 Payment Screenshots (.png) + 18 Hinglish Chats & Bank/IPDR CSVs (.txt/.csv) — No Audio or Video",
    modalities: ["Images", "Text"],
    modalitySummary:
      "42 Screenshots (.png) • 18 Hinglish Chats & CSVs (.txt/.csv)",
  },
  {
    id: "CYB-2026-0389",
    title: "Fake Trading App & Voice Call Scam (Images + Audio)",
    category: "Fake Trading App & Voice Fraud",
    files: 31,
    verified: 26,
    contradictions: 2,
    status: "Images + Audio",
    officerNotes:
      "24 NEFT/App Screenshots (.png) + 7 Call Recordings & Voice Notes (.wav/.mp3) — No Video",
    modalities: ["Images", "Audio"],
    modalitySummary:
      "24 Screenshots (.png) • 7 Voice/Call Audios (.wav/.mp3)",
  },
  {
    id: "CYB-2026-0401",
    title: "SIM Swap, Call Audio & ATM CCTV (Images + Audio + Video)",
    category: "SIM Card Fraud & CCTV Triangulation",
    files: 22,
    verified: 14,
    contradictions: 3,
    status: "Images + Audio + Video",
    officerNotes:
      "12 Screenshots (.png) + 6 Call Audios (.wav) + 4 CCTV & Screen Videos (.mp4 with DVR ±4m)",
    modalities: ["Images", "Audio", "Video"],
    modalitySummary:
      "12 Screenshots (.png) • 6 Audios (.wav) • 4 Videos (.mp4)",
  },
  {
    id: "PRM-2026-045",
    title: "Ramesh Broker ₹45,000 UPI / Tanglish & CGNAT Demo (STFD + AIForge-Doc)",
    category: "Synthetic UPI Bundle + Public Forensic Test Inputs",
    files: 5,
    verified: 1,
    contradictions: 2,
    status: "Images + Text",
    officerNotes:
      "Synthetic Indian UPI bundle (chat_tanglish.txt, bank_ledger.csv, ipdr_syslog.csv) + STFD screenshot & AIForge-Doc-v2 abstention sample",
    modalities: ["Images", "Text"],
    modalitySummary:
      "2 Test Receipts (STFD / AIForge-Doc) • 1 Tanglish Chat (.txt) • 2 Ledger/IPDR CSVs",
  },
];

export const CASE_QUEUE_PRESETS: Record<string, TriageItem[]> = {
  "PRM-2026-042": DEFAULT_TRIAGE_ITEMS,
  "CYB-2026-0389": [
    {
      id: "IMG-11",
      source: "neft_advice_hdfc.png",
      sourceType: "Screenshot",
      claim: "NEFT UTR HDFCN26340981234 • ₹1,20,000",
      state: "NEAR_MATCH",
      stateLabel: "1-Digit Typo",
      detail:
        "Image OCR 1-digit diff vs Bank File Line #18 (HDFCN26340981284, ₹1,20,000)",
      status: "Needs Check",
      mediaKind: "receipt",
      timestamp: "05 Dec 2026 14:20 IST",
      batch: "Lot 1",
    },
    {
      id: "IMG-12",
      source: "trading_app_wallet_02.png",
      sourceType: "Screenshot",
      claim: "Fake Wallet Profit ₹4,80,000 vs ₹0",
      state: "CONTRADICTED",
      stateLabel: "App Mismatch",
      detail:
        "App screenshot shows ₹4,80,000 profit; bank settlement shows ₹0 credited",
      status: "Needs Check",
      mediaKind: "receipt",
      timestamp: "05 Dec 2026 14:35 IST",
      batch: "Lot 2",
    },
    {
      id: "AUD-13",
      source: "scammer_call_rec_01.wav",
      sourceType: "Voice Audio",
      claim: '"...transfer 45k to mule UPI now..."',
      state: "MEDIA_LEAD",
      stateLabel: "Audio Clue [00:12–00:18]",
      detail:
        "Offline ASR (ffmpeg + Whisper local, 16kHz WAV) — officer must listen before confirming",
      status: "Needs Check",
      mediaKind: "audio",
      timestamp: "05 Dec 2026 15:04 IST",
      batch: "Lot 3",
    },
    {
      id: "AUD-14",
      source: "whatsapp_voice_note_02.mp3",
      sourceType: "Voice Audio",
      claim: '"...pay ₹1.2L margin fee before 5 PM..."',
      state: "CORROBORATED",
      stateLabel: "Audio Verified",
      detail:
        "Voice note [00:04–00:19] reviewed by officer and linked to NEFT demand",
      status: "Verified",
      mediaKind: "audio",
      timestamp: "05 Dec 2026 15:18 IST",
      batch: "Lot 4",
    },
  ],
  "CYB-2026-0401": [
    {
      id: "VID-21",
      source: "atm_booth_cctv_06.mp4",
      sourceType: "CCTV Video",
      claim: "Person & Face at 01:14 (Frame #1850)",
      state: "MEDIA_LEAD",
      stateLabel: "CCTV Clue • DVR ±4m",
      detail:
        "OpenCV frame #1850 (1080p H.264) + uncalibrated DVR clock ±4m — visual lead only",
      status: "Needs Check",
      mediaKind: "video",
      timestamp: "04 Dec 2026 10:15 IST",
      batch: "Lot 1",
    },
    {
      id: "VID-22",
      source: "kyc_screen_capture_02.mp4",
      sourceType: "Screen Video",
      claim: "SIM-Swap OTP Prompt at 00:22 (Frame #412)",
      state: "MEDIA_LEAD",
      stateLabel: "Video Frame OCR",
      detail:
        "Frame OCR extracted eSIM activation code [00:20–00:25] — awaiting officer check",
      status: "Needs Check",
      mediaKind: "video",
      timestamp: "04 Dec 2026 10:28 IST",
      batch: "Lot 2",
    },
    {
      id: "AUD-23",
      source: "telecom_ivr_call_03.wav",
      sourceType: "Voice Audio",
      claim: '"...confirming eSIM activation request..."',
      state: "MEDIA_LEAD",
      stateLabel: "Audio Clue [00:24–00:39]",
      detail:
        "Offline ASR call segment [00:24–00:39] — audio clue only, not standalone ID proof",
      status: "Needs Check",
      mediaKind: "audio",
      timestamp: "04 Dec 2026 10:02 IST",
      batch: "Lot 3",
    },
    {
      id: "IMG-24",
      source: "sim_swap_upi_04.png",
      sourceType: "Screenshot",
      claim: "UPI RRN 633811029384 • ₹62,500",
      state: "CONTRADICTED",
      stateLabel: "Mismatch Found",
      detail: "Screenshot RRN not found in victim bank statement",
      status: "Needs Check",
      mediaKind: "receipt",
      timestamp: "04 Dec 2026 10:12 IST",
      batch: "Lot 4",
    },
  ],
  "PRM-2026-045": [
    {
      id: "STFD-01",
      source: "upi_spliced_stfd.jpg",
      sourceType: "Screenshot (STFD Test)",
      claim: "UTR 420199990001 • ₹45,000",
      state: "CONTRADICTED",
      stateLabel: "Amount Mismatch",
      detail:
        "STFD-style spliced payment screenshot claims ₹45,000 under UTR 420199990001, but bank_ledger.csv records ₹15,000 credited.",
      status: "Needs Check",
      mediaKind: "receipt",
      timestamp: "14 Nov 2026 18:42 IST",
      batch: "Lot 1",
    },
    {
      id: "AIFORGE-01",
      source: "ai_inpainted_aiforge.png",
      sourceType: "Receipt (AIForge-Doc-v2)",
      claim: "ABSTAIN_HUMAN_REVIEW • UTR 420199990001",
      state: "NEAR_MATCH",
      stateLabel: "Abstain: Officer Check",
      detail:
        "AIForge-Doc-v2 benchmark sample routed to human review (GPT-4o baseline 0.509 AUC) — inspect side-by-side with bank_ledger.csv (₹15,000).",
      status: "Needs Check",
      mediaKind: "receipt",
      timestamp: "14 Nov 2026 18:42 IST",
      batch: "Lot 1",
    },
    {
      id: "TANGLISH-01",
      source: "chat_tanglish.txt",
      sourceType: "Tanglish Chat",
      claim: "+91 98765 00112 (Ramesh_Broker) • ₹45,000",
      state: "NEAR_MATCH",
      stateLabel: "Tanglish Claim",
      detail:
        "Code-mixed Tanglish span ('naan 45000 anupitten', UTR 420199990001) vs Victim_Store reply ('bank statement la 15000 thaan vanthiruku').",
      status: "Needs Check",
      mediaKind: "chat",
      timestamp: "14 Nov 2026 18:43 IST",
      batch: "Lot 1",
    },
    {
      id: "IPDR-CGNAT",
      source: "ipdr_syslog.csv",
      sourceType: "IPDR CSV",
      claim: "Public IP 203.0.113.45 • Port: Missing",
      state: "CGNAT_BLOCKED",
      stateLabel: "CGNAT Guard",
      detail:
        "RFC 5737 TEST-NET-3 IP 203.0.113.45 has blank source_port — shared CGNAT attribution blocked until telecom port log arrives.",
      status: "Stopped",
      mediaKind: "ipdr",
      timestamp: "14 Nov 2026 18:42 IST",
      batch: "Lot 1",
    },
  ],
};

export const VAULT_FILES: VaultFileItem[] = [
  {
    name: "upi_receipt_01.png",
    type: "Screenshot",
    sha256: "e3b0c44298fc1c14...9a41b8",
    safetyNote: "WhatsApp Compressed",
    safetyTone: "amber",
    intakeTime: "06 Dec 2026 09:30 IST",
    summary:
      "WhatsApp-compressed UPI payment screenshot claiming ₹45,000 sent to mule@okaxis under RRN 634019991204.",
    extractedHighlights: [
      "Amount: ₹45,000",
      "RRN: 634019991204",
      "OCR BBox Conf: 0.94",
    ],
    triageVerdict: "Contradicted — Bank CSV Row #19 shows ₹5,000",
  },
  {
    name: "upi_receipt_02.png",
    type: "Screenshot",
    sha256: "8f434346648f6b96...02d91c",
    safetyNote: "Original Intact",
    safetyTone: "emerald",
    intakeTime: "06 Dec 2026 09:31 IST",
    summary:
      "Original payment screenshot showing ₹45,000 transfer; OCR extracted RRN 63401928471B (1 char off from Row #42).",
    extractedHighlights: [
      "Amount: ₹45,000",
      "RRN: 63401928471B (8 vs B)",
      "OCR BBox Conf: 0.89",
    ],
    triageVerdict: "Possible OCR Misread — Verify Digit vs Row #42",
  },
  {
    name: "mule_account_ledger_03.csv",
    type: "Bank CSV (240 rows)",
    sha256: "4b227777d4dd1fc6...71e40f",
    safetyNote: "Bank Signed CSV",
    safetyTone: "emerald",
    intakeTime: "06 Dec 2026 09:32 IST",
    summary:
      "Bank-signed transaction ledger containing 240 structured rows used as the ground-truth corroboration source.",
    extractedHighlights: [
      "240 Ledger Rows",
      "Row #42: ₹45,000 (634019284718)",
      "Row #19: ₹5,000",
    ],
    triageVerdict: "Corroborated Ground-Truth Ledger",
  },
  {
    name: "ipdr_session_04.csv",
    type: "Telecom IP Log",
    sha256: "7902699be42c8a8e...33c812",
    safetyNote: "Missing Source Port",
    safetyTone: "rose",
    intakeTime: "06 Dec 2026 09:33 IST",
    summary:
      "Telecom IPDR session log for public IPv4 203.0.113.45 at 09:51:12 IST without a translated source port.",
    extractedHighlights: [
      "IP: 203.0.113.45",
      "Translated Port: NULL",
      "Avg Candidates: 12.8",
    ],
    triageVerdict: "Blocked by CGNAT Source-Port Gate",
  },
  {
    name: "chat_export_01.txt",
    type: "Hinglish Chat",
    sha256: "2c26b46b68ffc68f...55a901",
    safetyNote: "UTF-8 Verified",
    safetyTone: "emerald",
    intakeTime: "06 Dec 2026 09:34 IST",
    summary:
      "Hinglish WhatsApp chat export demanding ₹45,000 to arrest-warrant scammer UPI handle mule@okaxis.",
    extractedHighlights: [
      "Phone: +91-98110-44219 [79..94]",
      "UPI: mule@okaxis [64..75]",
      "₹45,000 [48..55]",
    ],
    triageVerdict: "Unverified Claim — Corroborated Handle Only",
  },
];

export const CASE_VAULT_PRESETS: Record<string, VaultFileItem[]> = {
  "PRM-2026-042": VAULT_FILES,
  "CYB-2026-0389": [
    {
      name: "neft_advice_hdfc.png",
      type: "Screenshot",
      sha256: "a1b2c3d4e5f60912...88ab12",
      safetyNote: "Original Intact",
      safetyTone: "emerald",
      intakeTime: "05 Dec 2026 14:15 IST",
      summary:
        "HDFC NEFT payment advice screenshot showing ₹1,20,000 transfer with 1-digit UTR difference (3 vs 8).",
      extractedHighlights: [
        "UTR: HDFCN26340981234",
        "Amount: ₹1,20,000",
        "Bank Row #18: ...1284",
      ],
      triageVerdict: "1-Digit Typo — Needs Officer Check",
    },
    {
      name: "trading_app_wallet_02.png",
      type: "Screenshot",
      sha256: "9c8d7e6f5a4b3210...44ef90",
      safetyNote: "WhatsApp Compressed",
      safetyTone: "amber",
      intakeTime: "05 Dec 2026 14:18 IST",
      summary:
        "Fake trading app dashboard screenshot displaying fabricated ₹4,80,000 wallet profit.",
      extractedHighlights: [
        "App Balance: ₹4,80,000",
        "Bank Settlement: ₹0",
      ],
      triageVerdict: "Contradicted — App Mismatch",
    },
    {
      name: "scammer_call_rec_01.wav",
      type: "Voice Audio (16kHz)",
      sha256: "5e6f7a8b9c0d1e2f...77bc21",
      safetyNote: "Offline ASR Ready",
      safetyTone: "emerald",
      intakeTime: "05 Dec 2026 14:22 IST",
      summary:
        "16kHz mono call recording; offline Whisper ASR transcribed urgent UPI transfer demand at [00:12–00:18].",
      extractedHighlights: [
        "Segment: 00:12–00:18",
        "Transcript: '...transfer 45k to mule UPI now...'",
      ],
      triageVerdict: "Audio Clue Only — Officer Must Listen",
    },
    {
      name: "whatsapp_voice_note_02.mp3",
      type: "Voice Audio",
      sha256: "3a4b5c6d7e8f9012...19cd34",
      safetyNote: "Officer Verified",
      safetyTone: "emerald",
      intakeTime: "05 Dec 2026 14:25 IST",
      summary:
        "WhatsApp voice note demanding ₹1.2L margin fee before 5 PM; reviewed and verified by officer.",
      extractedHighlights: [
        "Segment: 00:04–00:19",
        "Transcript: '...pay ₹1.2L margin fee...'",
      ],
      triageVerdict: "Verified by Officer",
    },
  ],
  "CYB-2026-0401": [
    {
      name: "atm_booth_cctv_06.mp4",
      type: "CCTV Video (1080p)",
      sha256: "7f8e9d0c1b2a3456...62fa09",
      safetyNote: "DVR Clock ±4m",
      safetyTone: "amber",
      intakeTime: "04 Dec 2026 09:55 IST",
      summary:
        "1080p H.264 ATM booth CCTV clip; OpenCV detected person/face at Frame #1850 (01:14) with uncalibrated DVR clock (±4m).",
      extractedHighlights: [
        "Frame #1850 (01:14)",
        "DVR Drift: ±4 min",
        "1080p H.264",
      ],
      triageVerdict: "CCTV Clue Only — Not Standalone ID Proof",
    },
    {
      name: "kyc_screen_capture_02.mp4",
      type: "Screen Video",
      sha256: "1c2d3e4f5a6b7890...31de45",
      safetyNote: "Original Intact",
      safetyTone: "emerald",
      intakeTime: "04 Dec 2026 09:58 IST",
      summary:
        "Screen recording of SIM-swap KYC flow; frame OCR extracted eSIM activation prompt at Frame #412 (00:22).",
      extractedHighlights: [
        "Frame #412 (00:20–00:25)",
        "Frame OCR: eSIM OTP Prompt",
      ],
      triageVerdict: "Video Frame OCR — Needs Officer Check",
    },
    {
      name: "telecom_ivr_call_03.wav",
      type: "Voice Audio",
      sha256: "6b7c8d9e0f1a2345...90ab78",
      safetyNote: "Offline ASR Ready",
      safetyTone: "emerald",
      intakeTime: "04 Dec 2026 10:00 IST",
      summary:
        "Telecom support call audio; offline ASR extracted eSIM activation confirmation at [00:24–00:39].",
      extractedHighlights: [
        "Segment: 00:24–00:39",
        "Transcript: '...confirming eSIM activation...'",
      ],
      triageVerdict: "Audio Clue Only — Needs Officer Check",
    },
    {
      name: "sim_swap_upi_04.png",
      type: "Screenshot",
      sha256: "2d3e4f5a6b7c8901...55ef12",
      safetyNote: "Original Intact",
      safetyTone: "emerald",
      intakeTime: "04 Dec 2026 10:05 IST",
      summary:
        "UPI transaction screenshot claiming ₹62,500 transfer under RRN 633811029384.",
      extractedHighlights: [
        "RRN: 633811029384",
        "Amount: ₹62,500",
      ],
      triageVerdict: "Contradicted — Not Found in Bank Statement",
    },
  ],
  "PRM-2026-045": [
    {
      name: "chat_tanglish.txt",
      type: "Tanglish Chat",
      sha256: "7a1d9b3c4e5f8021...4d91a0",
      safetyNote: "Original Intact",
      safetyTone: "emerald",
      intakeTime: "14 Nov 2026 18:45 IST",
      summary:
        "Code-mixed Tamil-English WhatsApp export: Ramesh_Broker claims 'naan 45000 anupitten' (UTR 420199990001); Victim_Store reports ₹15,000 credited.",
      extractedHighlights: [
        "Sender: +91 98765 00112 (Ramesh_Broker)",
        "UTR: 420199990001",
        "Disputed: ₹45,000 vs ₹15,000",
      ],
      triageVerdict: "Claim Extracted — Corroborate Against Bank Ledger",
    },
    {
      name: "bank_ledger.csv",
      type: "Bank CSV",
      sha256: "5b2e8c1d4a9f0312...8c21e4",
      safetyNote: "Ledger Anchor",
      safetyTone: "emerald",
      intakeTime: "14 Nov 2026 18:46 IST",
      summary:
        "Separate bank ledger export (BANK_TXN) showing UTR 420199990001 credited ₹15,000 to Ramesh_B_Axis at 18:41:55+05:30.",
      extractedHighlights: [
        "UTR: 420199990001",
        "Amount: ₹15,000",
        "Alias: Ramesh_B_Axis",
      ],
      triageVerdict: "Authoritative Ledger — Contradicts ₹45,000 Claim",
    },
    {
      name: "ipdr_syslog.csv",
      type: "IPDR CSV",
      sha256: "9c4f1a2b3d8e7045...1a66f2",
      safetyNote: "CGNAT No Port",
      safetyTone: "rose",
      intakeTime: "14 Nov 2026 18:46 IST",
      summary:
        "Separate telecom IPDR export with RFC 5737 IP 203.0.113.45 and blank source_port at 18:42:08+05:30.",
      extractedHighlights: [
        "IP: 203.0.113.45",
        "Source Port: Blank (CGNAT)",
      ],
      triageVerdict: "Blocked — Shared CGNAT Attribution Guard",
    },
    {
      name: "upi_spliced_stfd.jpg",
      type: "Screenshot (STFD)",
      sha256: "2f8a4c6e1d9b3074...6e12b9",
      safetyNote: "STFD Test Input",
      safetyTone: "amber",
      intakeTime: "14 Nov 2026 18:47 IST",
      summary:
        "Zegkim/STFD-style spliced smartphone screenshot claiming ₹45,000 transfer under UTR 420199990001.",
      extractedHighlights: [
        "Dataset: Zegkim/STFD",
        "Claimed: ₹45,000",
      ],
      triageVerdict: "Contradicted by bank_ledger.csv (₹15,000)",
    },
    {
      name: "ai_inpainted_aiforge.png",
      type: "Receipt (AIForge-Doc-v2)",
      sha256: "8d3e7f1a5c2b9081...3b74c5",
      safetyNote: "Human Review Gate",
      safetyTone: "amber",
      intakeTime: "14 Nov 2026 18:47 IST",
      summary:
        "Scam-AI/AIForge-Doc-v2 style AI-inpainted receipt sample routed to Look First, AI Second human review.",
      extractedHighlights: [
        "Benchmark: AIForge-Doc-v2",
        "Gate: ABSTAIN_HUMAN_REVIEW",
      ],
      triageVerdict: "Abstained — Officer Must Inspect With Bank CSV",
    },
  ],
};
