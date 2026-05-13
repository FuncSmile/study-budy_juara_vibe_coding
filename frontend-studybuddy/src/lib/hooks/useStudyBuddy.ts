"use client";

import { useState } from "react";
import { extractText, generateAll } from "@/lib/api/studybuddy";
import type { StudyResult } from "@/lib/types/api";

export type Status = "idle" | "extracting" | "generating" | "done" | "error";

export function useStudyBuddy() {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<StudyResult | null>(null);

  async function processText(text: string) {
    if (!text.trim()) {
      setError("Sila masukkan teks terlebih dahulu.");
      setStatus("error");
      return;
    }
    setError(null);
    setStatus("generating");
    try {
      const all = await generateAll(text);
      setResult(all);
      setStatus("done");
    } catch (e: any) {
      setError(e?.response?.data?.detail || e?.message || "Ralat tidak dijangka.");
      setStatus("error");
    }
  }

  async function processFile(file: File) {
    setError(null);
    setStatus("extracting");
    try {
      const { text } = await extractText(file);
      await processText(text);
    } catch (e: any) {
      setError(e?.response?.data?.detail || e?.message || "Gagal memproses fail.");
      setStatus("error");
    }
  }

  function reset() {
    setStatus("idle");
    setError(null);
    setResult(null);
  }

  return { status, error, result, processText, processFile, reset };
}
