"use client";

import { motion } from "framer-motion";
import { VAULT_FILES } from "@/data/mockCases";
import { tabTransition } from "@/lib/animations";

const TONE_CLASSES = {
  amber: "bg-amber-50 text-amber-800",
  emerald: "bg-emerald-50 text-emerald-700",
  rose: "bg-rose-50 text-rose-700",
};

export function VaultTab() {
  return (
    <motion.div
      variants={tabTransition}
      initial="initial"
      animate="animate"
      exit="exit"
      className="flex flex-col gap-4 lg:gap-5"
    >
      <section className="bg-white rounded-[24px] p-5 shadow-soft border border-[#EAECEF]">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
          <div>
            <h2 className="text-base font-bold text-zinc-900">
              Original Locked Files (SHA-256 Vault)
            </h2>
            <p className="text-xs text-zinc-500">
              Every file is copied read-only and given a unique SHA-256
              fingerprint on first read.
            </p>
          </div>
          <span className="px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-[11px] font-bold self-start sm:self-auto">
            All Hashes Verified
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-[#F8F9FA] text-[11px] font-semibold text-zinc-500 border-b border-[#EAECEF]">
                <th className="py-2.5 px-3">File Name</th>
                <th className="py-2.5 px-3">File Type</th>
                <th className="py-2.5 px-3">SHA-256 Fingerprint</th>
                <th className="py-2.5 px-3">Safety Note</th>
                <th className="py-2.5 px-3">Intake Time (IST)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-100">
              {VAULT_FILES.map((file) => (
                <tr key={file.name} className="hover:bg-[#F8F9FA]/60 transition-colors">
                  <td className="py-3 px-3 font-bold text-zinc-900">
                    {file.name}
                  </td>
                  <td className="py-3 px-3">{file.type}</td>
                  <td className="py-3 px-3 font-mono text-[11px] text-zinc-600">
                    {file.sha256}
                  </td>
                  <td className="py-3 px-3">
                    <span
                      className={`px-2 py-0.5 rounded-full text-[11px] font-semibold ${
                        TONE_CLASSES[file.safetyTone]
                      }`}
                    >
                      {file.safetyNote}
                    </span>
                  </td>
                  <td className="py-3 px-3 text-zinc-500">{file.intakeTime}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </motion.div>
  );
}
