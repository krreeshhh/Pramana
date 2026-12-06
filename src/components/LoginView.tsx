"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, ShieldCheck } from "lucide-react";
import { PramanaLogo } from "./PramanaLogo";
import { pageTransition } from "@/lib/animations";

interface LoginViewProps {
  initialOfficerName: string;
  onLogin: (officerName: string) => void;
}

export function LoginView({ initialOfficerName, onLogin }: LoginViewProps) {
  const [officerName, setOfficerName] = useState(initialOfficerName);
  const [badgeId, setBadgeId] = useState("UPP-CYB-4092");
  const [stationNode, setStationNode] = useState(
    "Cyber Crime Police Station — Ghaziabad (Offline PC)"
  );
  const [pin, setPin] = useState("123456");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onLogin(officerName.trim() || "SI R. Sharma");
  };

  return (
    <motion.div
      variants={pageTransition}
      initial="initial"
      animate="animate"
      exit="exit"
      className="w-full min-h-[calc(100vh-34px)] bg-[#F4F5F7] flex items-center justify-center p-4 sm:p-6"
    >
      <div className="w-full max-w-4xl bg-white rounded-[28px] shadow-float border border-[#EAECEF] overflow-hidden grid grid-cols-1 lg:grid-cols-12">
        {/* Left Dark Charcoal Brand & Offline Guarantee Panel */}
        <div className="lg:col-span-5 bg-[#18181B] text-white p-7 sm:p-8 flex flex-col justify-between gap-6">
          <div>
            <div className="flex items-center gap-2.5">
              <PramanaLogo />
              <div>
                <span className="font-bold text-lg tracking-tight">Pramana</span>
                <span className="ml-1.5 text-[10px] font-semibold px-2 py-0.5 rounded-full bg-white/10 text-zinc-300">
                  v2.6
                </span>
              </div>
            </div>

            <h2 className="text-2xl font-bold tracking-tight mt-7 leading-snug">
              Offline Evidence Check &amp; Court File Helper
            </h2>
            <p className="text-xs text-zinc-400 mt-2.5 leading-relaxed">
              Works 100% offline with no internet. Every file gets a safety lock
              (SHA-256) so it cannot be changed, and an officer checks the
              original file first before seeing AI hints.
            </p>
          </div>

          <div className="space-y-2.5 text-xs">
            <div className="p-3 rounded-2xl bg-white/5 border border-white/10 flex items-center gap-2.5">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shrink-0" />
              <span className="text-zinc-200 font-medium">
                Offline Mode On — No Data Leaves This PC
              </span>
            </div>
            <div className="p-3 rounded-2xl bg-white/5 border border-white/10 flex items-center gap-2.5">
              <ShieldCheck className="w-4 h-4 text-[#F25C2A] shrink-0" />
              <span className="text-zinc-200 font-medium">
                100% Synthetic Case PRM-2026-042 Ready
              </span>
            </div>
          </div>
        </div>

        {/* Right Officer Login Form */}
        <form
          onSubmit={handleSubmit}
          className="lg:col-span-7 p-7 sm:p-9 flex flex-col justify-center"
        >
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-xl sm:text-2xl font-bold text-zinc-900">
                Officer Login
              </h1>
              <p className="text-xs text-zinc-500 mt-0.5">
                Enter your details below to open your case list
              </p>
            </div>
            <span className="px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-[11px] font-bold">
              Offline PC
            </span>
          </div>

          <div className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div>
                <label className="block text-xs font-semibold text-zinc-700 mb-1.5">
                  Officer Name &amp; Rank
                </label>
                <input
                  type="text"
                  value={officerName}
                  onChange={(e) => setOfficerName(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-2xl bg-[#F8F9FA] border border-[#EAECEF] text-xs font-semibold text-zinc-900 focus:outline-none focus:border-zinc-900 focus:bg-white transition-colors"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-zinc-700 mb-1.5">
                  Belt / ID Number
                </label>
                <input
                  type="text"
                  value={badgeId}
                  onChange={(e) => setBadgeId(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-2xl bg-[#F8F9FA] border border-[#EAECEF] font-mono text-xs font-semibold text-zinc-900 focus:outline-none focus:border-zinc-900 focus:bg-white transition-colors"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-zinc-700 mb-1.5">
                Police Station / Cyber Desk
              </label>
              <select
                value={stationNode}
                onChange={(e) => setStationNode(e.target.value)}
                className="w-full px-4 py-2.5 rounded-2xl bg-[#F8F9FA] border border-[#EAECEF] text-xs font-semibold text-zinc-900 focus:outline-none focus:border-zinc-900 focus:bg-white transition-colors"
              >
                <option value="Cyber Crime Police Station — Ghaziabad (Offline PC)">
                  Cyber Crime Police Station — Ghaziabad (Offline PC)
                </option>
                <option value="Police Station Wi-Fi Server — Sector 20 Noida">
                  Police Station Wi-Fi Server — Sector 20 Noida
                </option>
                <option value="Training Lab PC — Practice Cases">
                  Training Lab PC — Practice Cases
                </option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-zinc-700 mb-1.5">
                Station Password / PIN
              </label>
              <input
                type="password"
                value={pin}
                onChange={(e) => setPin(e.target.value)}
                className="w-full px-4 py-2.5 rounded-2xl bg-[#F8F9FA] border border-[#EAECEF] text-xs font-semibold text-zinc-900 focus:outline-none focus:border-zinc-900 focus:bg-white transition-colors"
              />
            </div>

            <div className="pt-2">
              <motion.button
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.985 }}
                type="submit"
                className="w-full py-3.5 px-5 rounded-full bg-[#18181B] hover:bg-zinc-800 text-white text-xs font-bold flex items-center justify-center gap-2 shadow-sm transition-colors cursor-pointer"
              >
                <span>Login &amp; Open Case List</span>
                <ArrowRight className="w-4 h-4" />
              </motion.button>
            </div>
          </div>
        </form>
      </div>
    </motion.div>
  );
}
