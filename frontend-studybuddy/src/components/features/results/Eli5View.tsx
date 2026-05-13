"use client";

import { motion } from "framer-motion";
import { Lightbulb } from "lucide-react";
import type { Eli5Response } from "@/lib/types/api";

export function Eli5View({ data }: { data: Eli5Response }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      className="rounded-2xl border border-slate-200 bg-white p-6 shadow-soft sm:p-8"
    >
      <div className="mb-5 flex items-center gap-2.5">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-amber-50 ring-1 ring-amber-100">
          <Lightbulb className="h-4 w-4 text-amber-600" strokeWidth={2.2} />
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">Penjelasan Sederhana</p>
          <p className="text-sm font-semibold text-slate-900">Gaya Anak Sekolah</p>
        </div>
      </div>
      <p className="whitespace-pre-wrap text-[15px] leading-relaxed text-slate-700">{data.explanation}</p>
    </motion.div>
  );
}
