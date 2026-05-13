"use client";

import { motion } from "framer-motion";
import type { SummaryResponse } from "@/lib/types/api";

export function SummaryView({ data }: { data: SummaryResponse }) {
  return (
    <ol className="space-y-3">
      {data.summary.map((point, i) => (
        <motion.li
          key={i}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.06, duration: 0.3 }}
          className="flex gap-4 rounded-xl border border-slate-200 bg-white p-5 shadow-soft"
        >
          <span className="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-lg bg-slate-900 text-xs font-semibold text-white">
            {i + 1}
          </span>
          <p className="pt-0.5 text-sm leading-relaxed text-slate-700">{point}</p>
        </motion.li>
      ))}
    </ol>
  );
}
