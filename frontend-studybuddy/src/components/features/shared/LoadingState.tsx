"use client";

import { motion } from "framer-motion";

export function LoadingState({ message }: { message: string }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="flex flex-col items-center justify-center gap-5 rounded-2xl border border-slate-200 bg-white px-6 py-16 shadow-soft"
    >
      <div className="relative h-10 w-10">
        <span className="absolute inset-0 animate-ping rounded-full bg-brand-500 opacity-20" />
        <span className="absolute inset-2 rounded-full bg-brand-600" />
      </div>
      <div className="text-center">
        <p className="text-sm font-semibold text-slate-900">{message}</p>
        <p className="mt-1 text-xs text-slate-500">Gemini sedang berfikir...</p>
      </div>
    </motion.div>
  );
}
