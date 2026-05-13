"use client";

import { AlertCircle, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";

export function ErrorState({ message, onRetry }: { message: string; onRetry: () => void }) {
  return (
    <div className="flex flex-col items-center gap-4 rounded-2xl border border-red-100 bg-white px-6 py-12 shadow-soft">
      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-red-50 ring-1 ring-red-100">
        <AlertCircle className="h-5 w-5 text-red-600" strokeWidth={2.2} />
      </div>
      <div className="max-w-sm text-center">
        <p className="text-sm font-semibold text-slate-900">Tidak dapat memproses</p>
        <p className="mt-1 text-sm text-slate-500">{message}</p>
      </div>
      <Button variant="outline" onClick={onRetry}>
        <RefreshCw className="h-4 w-4" /> Cuba Semula
      </Button>
    </div>
  );
}
