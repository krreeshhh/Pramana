"use client";

import { useCallback, useRef, useState } from "react";
import { AnimatePresence } from "framer-motion";
import {
  CaseDirectoryItem,
  OverrideStats,
  PageView,
  TriageItem,
  TriageStatus,
} from "@/types/pramana";
import {
  CASE_QUEUE_PRESETS,
  DEFAULT_TRIAGE_ITEMS,
  INITIAL_CASE_DIRECTORY,
} from "@/data/mockCases";
import { ComplianceBar } from "@/components/ComplianceBar";
import { LoginView } from "@/components/LoginView";
import { CasesView } from "@/components/CasesView";
import { WorkbenchView } from "@/components/WorkbenchView";
import { ReviewModal } from "@/components/ReviewModal";
import { ExportModal } from "@/components/ExportModal";
import { ToastBanner } from "@/components/ToastBanner";

function computeInitials(name: string): string {
  const parts = name
    .replace(/^(SI|ASI|HC|Insp\.?)\s*/i, "")
    .split(" ")
    .filter(Boolean);
  return parts.length >= 2
    ? (parts[0][0] + parts[parts.length - 1][0]).toUpperCase()
    : "RS";
}

export default function HomePage() {
  const [pageView, setPageView] = useState<PageView>("login");
  const [officerName, setOfficerName] = useState("SI R. Sharma");
  const [caseDirectory, setCaseDirectory] = useState<CaseDirectoryItem[]>(
    INITIAL_CASE_DIRECTORY
  );
  const [activeCase, setActiveCase] = useState<CaseDirectoryItem>(
    INITIAL_CASE_DIRECTORY[0]
  );
  const [triageItems, setTriageItems] = useState<TriageItem[]>(() =>
    structuredClone(DEFAULT_TRIAGE_ITEMS)
  );

  const [totalFiles, setTotalFiles] = useState(60);
  const [verifiedCount, setVerifiedCount] = useState(48);
  const [totalClaims, setTotalClaims] = useState(60);
  const [overrideStats, setOverrideStats] = useState<OverrideStats>({
    verified: 1,
    corrected: 0,
    rejected: 0,
  });

  const [reviewModalIndex, setReviewModalIndex] = useState<number | null>(null);
  const [exportModalOpen, setExportModalOpen] = useState(false);

  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => {
      setToastMessage(null);
    }, 3200);
  }, []);

  const officerInitials = computeInitials(officerName);

  const handleLogin = (name: string) => {
    setOfficerName(name);
    setPageView("cases");
    showToast(`Welcome ${name} — Choose a case or add a new case`);
  };

  const handleOpenCase = (
    caseId: string,
    directoryOverride?: CaseDirectoryItem[]
  ) => {
    const list = directoryOverride ?? caseDirectory;
    const found = list.find((c) => c.id === caseId) ?? list[0];
    const preset = CASE_QUEUE_PRESETS[found.id] ?? DEFAULT_TRIAGE_ITEMS;
    const clonedQueue = structuredClone(preset);

    setActiveCase(found);
    setTriageItems(clonedQueue);
    setTotalFiles(found.files);
    setVerifiedCount(found.verified);
    setTotalClaims(
      found.verified +
        clonedQueue.filter((i) => i.status !== "Verified").length
    );
    setOverrideStats({
      verified: clonedQueue.filter((i) => i.status === "Verified").length,
      corrected: clonedQueue.filter((i) => i.status === "Corrected").length,
      rejected: clonedQueue.filter((i) => i.status === "Rejected").length,
    });
    setPageView("workbench");
    showToast(`Opened Synthetic Case ${found.id}`);
  };

  const handleCreateCase = (newCase: CaseDirectoryItem) => {
    const updated = [newCase, ...caseDirectory];
    setCaseDirectory(updated);
    handleOpenCase(newCase.id, updated);
    showToast(
      `Created ${newCase.id} & locked ${newCase.files} file(s) safely`
    );
  };

  const handleResolveClaim = (
    decision: Extract<TriageStatus, "Verified" | "Corrected" | "Rejected">
  ) => {
    if (reviewModalIndex === null) return;
    const target = triageItems[reviewModalIndex];
    if (!target) return;

    const wasPending =
      target.status === "Needs Check" || target.status === "Stopped";

    setTriageItems((prev) =>
      prev.map((item, idx) =>
        idx === reviewModalIndex ? { ...item, status: decision } : item
      )
    );

    setOverrideStats((prev) => ({
      verified: decision === "Verified" ? prev.verified + 1 : prev.verified,
      corrected: decision === "Corrected" ? prev.corrected + 1 : prev.corrected,
      rejected: decision === "Rejected" ? prev.rejected + 1 : prev.rejected,
    }));

    if (wasPending) {
      setVerifiedCount((prev) => (prev < totalClaims ? prev + 1 : prev));
    }

    setReviewModalIndex(null);
    showToast(`${target.id} marked as ${decision} (logged to audit trail)`);
  };

  const handleIngestExhibit = () => {
    const nextNum = triageItems.length + 1;
    const newItem: TriageItem = {
      id: `NEW-0${nextNum}`,
      source: `extra_upi_slip_0${nextNum}.png`,
      sourceType: "Screenshot",
      claim: `RRN 63401988210${nextNum} • ₹18,500`,
      state: "NEAR_MATCH",
      stateLabel: "1-Digit Check",
      detail:
        "Newly added offline file — locked with SHA-256 and queued for officer check",
      status: "Needs Check",
      mediaKind: "receipt",
      timestamp: "06 Dec 2026 14:35 IST",
      batch: nextNum % 2 === 1 ? "Lot 7" : "Lot 8",
    };

    setTriageItems((prev) => [newItem, ...prev]);
    setTotalFiles((prev) => prev + 1);
    setTotalClaims((prev) => prev + 1);
    showToast(`Added extra_upi_slip_0${nextNum}.png (SHA-256 locked)`);
  };

  const pendingCount = triageItems.filter(
    (i) => i.status === "Needs Check" || i.status === "Stopped"
  ).length;

  const activeReviewItem =
    reviewModalIndex !== null
      ? triageItems[reviewModalIndex] ?? triageItems[0] ?? null
      : null;

  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-[#F4F5F7]">
      <ComplianceBar activeCaseId={activeCase.id} />

      <AnimatePresence mode="wait">
        {pageView === "login" && (
          <LoginView
            key="login"
            initialOfficerName={officerName}
            onLogin={handleLogin}
          />
        )}

        {pageView === "cases" && (
          <CasesView
            key="cases"
            officerName={officerName}
            officerInitials={officerInitials}
            cases={caseDirectory}
            onLogout={() => setPageView("login")}
            onOpenCase={(id) => handleOpenCase(id)}
            onCreateCase={handleCreateCase}
            onToast={showToast}
          />
        )}

        {pageView === "workbench" && (
          <WorkbenchView
            key="workbench"
            officerName={officerName}
            officerInitials={officerInitials}
            activeCase={activeCase}
            triageItems={triageItems}
            totalFiles={totalFiles}
            verifiedCount={verifiedCount}
            totalClaims={totalClaims}
            overrideStats={overrideStats}
            onBackToCases={() => setPageView("cases")}
            onOpenReviewModal={(idx) => setReviewModalIndex(idx)}
            onOpenExportModal={() => setExportModalOpen(true)}
            onIngestExhibit={handleIngestExhibit}
            onToast={showToast}
          />
        )}
      </AnimatePresence>

      <ReviewModal
        isOpen={reviewModalIndex !== null}
        item={activeReviewItem}
        onClose={() => setReviewModalIndex(null)}
        onResolve={handleResolveClaim}
        onToast={showToast}
      />

      <ExportModal
        isOpen={exportModalOpen}
        pendingCount={pendingCount}
        onClose={() => setExportModalOpen(false)}
        onCheckNow={() => {
          setExportModalOpen(false);
          const nextIdx = triageItems.findIndex(
            (i) => i.status === "Needs Check" || i.status === "Stopped"
          );
          setReviewModalIndex(nextIdx >= 0 ? nextIdx : 0);
        }}
        onDownload={() => {
          setExportModalOpen(false);
          showToast(
            "Court Pack (.zip) created: /01_ReadOnly_Working_Copy_And_BSA63/ + /02_AI_Triage_And_Review_Audit/"
          );
        }}
      />

      <ToastBanner message={toastMessage} />
    </div>
  );
}
