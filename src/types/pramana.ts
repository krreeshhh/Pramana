export type PageView = "login" | "cases" | "workbench";

export type WorkbenchTab =
  | "Overview"
  | "Contradictions"
  | "Evidence Vault"
  | "Timeline"
  | "Benchmark"
  | "Architecture"
  | "Read-Only Q&A";

export type ComputeMode = "laptop" | "station";

export type QueueFilter =
  | "ALL"
  | "NEAR_MATCH"
  | "CONTRADICTED"
  | "CGNAT_BLOCKED"
  | "MEDIA_LEAD"
  | "CORROBORATED"
  | "RECEIPT"
  | "LEDGER"
  | "IPDR";

export type TriageState =
  | "NEAR_MATCH"
  | "CONTRADICTED"
  | "CGNAT_BLOCKED"
  | "MEDIA_LEAD"
  | "CORROBORATED";

export type TriageStatus =
  | "Needs Check"
  | "Stopped"
  | "Verified"
  | "Corrected"
  | "Rejected";

export type MediaKind = "receipt" | "ipdr" | "chat" | "audio" | "video";

export interface TriageItem {
  id: string;
  source: string;
  sourceType: string;
  claim: string;
  state: TriageState;
  stateLabel: string;
  detail: string;
  status: TriageStatus;
  mediaKind: MediaKind;
  timestamp: string;
  batch?: string;
}

export interface CaseDirectoryItem {
  id: string;
  title: string;
  category: string;
  files: number;
  verified: number;
  contradictions: number;
  status: string;
  officerNotes: string;
  modalities?: ("Images" | "Text" | "Audio" | "Video")[];
  modalitySummary?: string;
}

export interface VelocityBatch {
  batch: string;
  verified: number;
  flagged: number;
}

export interface OverrideStats {
  verified: number;
  corrected: number;
  rejected: number;
}

export interface VaultFileItem {
  name: string;
  type: string;
  sha256: string;
  safetyNote: string;
  safetyTone: "amber" | "emerald" | "rose";
  intakeTime: string;
  summary?: string;
  extractedHighlights?: string[];
  triageVerdict?: string;
}
