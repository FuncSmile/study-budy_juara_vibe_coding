"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Sparkles, ArrowLeft, FileText, Lightbulb, HelpCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { FileUploader } from "@/components/features/upload/FileUploader";
import { TextInput } from "@/components/features/upload/TextInput";
import { ResultTabs } from "@/components/features/results/ResultTabs";
import { LoadingState } from "@/components/features/shared/LoadingState";
import { ErrorState } from "@/components/features/shared/ErrorState";
import { useStudyBuddy } from "@/lib/hooks/useStudyBuddy";

const FEATURES = [
  { icon: FileText, label: "Ringkasan 5 Poin" },
  { icon: Lightbulb, label: "Penjelasan ELI5" },
  { icon: HelpCircle, label: "Kuiz Interaktif" },
];

export default function StudyPage() {
  const [text, setText] = useState("");
  const { status, error, result, processText, processFile, reset } = useStudyBuddy();

  const isWorking = status === "extracting" || status === "generating";

  if (status === "error") {
    return <ErrorState message={error || "Ralat tidak diketahui"} onRetry={reset} />;
  }

  if (isWorking) {
    return (
      <LoadingState
        message={status === "extracting" ? "Mengekstrak teks dari PDF" : "Menjana hasil pembelajaran"}
      />
    );
  }

  if (status === "done" && result) {
    return (
      <motion.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-brand-600">Hasil</p>
            <h2 className="mt-0.5 text-xl font-bold tracking-tight text-slate-900">
              Materi telah diproses
            </h2>
          </div>
          <Button variant="outline" onClick={reset}>
            <ArrowLeft className="h-4 w-4" /> Mula Semula
          </Button>
        </div>
        <ResultTabs result={result} />
      </motion.div>
    );
  }

  return (
    <div className="space-y-10">
      {/* Hero — sepadan dengan landing page */}
      <motion.section
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center"
      >
        <div className="mx-auto inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-medium text-slate-600 shadow-sm">
          <span className="inline-block h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500" />
          Powered by Google Cloud Run & Gemini
        </div>

        <h1 className="mt-6 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
          Mula <span className="text-brand-600">belajar</span>
        </h1>
        <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-slate-600 sm:text-base">
          Muat naik PDF atau tampal teks materi — kami akan jana ringkasan, penjelasan, dan kuiz.
        </p>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
          {FEATURES.map(({ icon: Icon, label }) => (
            <div
              key={label}
              className="inline-flex items-center gap-1.5 rounded-full border border-brand-100 bg-brand-50 px-3 py-1 text-xs font-medium text-brand-700"
            >
              <Icon className="h-3.5 w-3.5 text-brand-600" strokeWidth={2.2} />
              {label}
            </div>
          ))}
        </div>
      </motion.section>

      {/* Input card — gunakan gradient halus sama macam CTA landing */}
      <motion.section
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="rounded-3xl border border-slate-200 bg-gradient-to-br from-brand-50 via-white to-white p-6 shadow-soft sm:p-8"
      >
        <div className="space-y-6">
          <FileUploader onFile={processFile} disabled={isWorking} />

          <div className="flex items-center gap-3">
            <div className="h-px flex-1 bg-slate-200" />
            <span className="text-xs font-medium uppercase tracking-wider text-brand-600">Atau</span>
            <div className="h-px flex-1 bg-slate-200" />
          </div>

          <TextInput value={text} onChange={setText} disabled={isWorking} />

          <Button
            variant="primary"
            onClick={() => processText(text)}
            disabled={!text.trim() || isWorking}
            size="lg"
            className="w-full"
          >
            <Sparkles className="h-4 w-4" strokeWidth={2.5} />
            Jana Hasil Pembelajaran
          </Button>
        </div>
      </motion.section>
    </div>
  );
}
