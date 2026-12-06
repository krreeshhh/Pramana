"use client";

import { AnimatePresence, motion } from "framer-motion";
import { toastVariants } from "@/lib/animations";

interface ToastBannerProps {
  message: string | null;
}

export function ToastBanner({ message }: ToastBannerProps) {
  return (
    <AnimatePresence>
      {message && (
        <motion.div
          key={message}
          variants={toastVariants}
          initial="initial"
          animate="animate"
          exit="exit"
          className="fixed bottom-5 right-5 z-50 flex items-center gap-2.5 px-4 py-3 rounded-full bg-[#18181B] text-white text-xs font-semibold shadow-float pointer-events-none"
        >
          <span className="w-2 h-2 rounded-full bg-[#F25C2A] shrink-0" />
          <span>{message}</span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
