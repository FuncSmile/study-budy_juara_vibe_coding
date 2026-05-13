"use client";

import { useRef, useState } from "react";
import { Upload, FileText, X } from "lucide-react";
import { cn } from "@/lib/utils/cn";

interface Props {
  onFile: (file: File) => void;
  disabled?: boolean;
}

export function FileUploader({ onFile, disabled }: Props) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragOver, setDragOver] = useState(false);
  const [fileName, setFileName] = useState<string | null>(null);

  function handleFile(file: File) {
    setFileName(file.name);
    onFile(file);
  }

  function clear(e: React.MouseEvent) {
    e.stopPropagation();
    setFileName(null);
    if (inputRef.current) inputRef.current.value = "";
  }

  return (
    <div
      onDragOver={(e) => {
        e.preventDefault();
        if (!disabled) setDragOver(true);
      }}
      onDragLeave={() => setDragOver(false)}
      onDrop={(e) => {
        e.preventDefault();
        setDragOver(false);
        if (disabled) return;
        const f = e.dataTransfer.files?.[0];
        if (f) handleFile(f);
      }}
      onClick={() => !disabled && inputRef.current?.click()}
      className={cn(
        "group relative flex cursor-pointer flex-col items-center justify-center gap-3 rounded-xl border border-dashed bg-slate-50/50 px-6 py-10 text-center transition-all",
        dragOver
          ? "border-brand-500 bg-brand-50"
          : "border-slate-300 hover:border-slate-400 hover:bg-slate-50",
        disabled && "cursor-not-allowed opacity-50",
      )}
    >
      <input
        ref={inputRef}
        type="file"
        accept="application/pdf"
        className="hidden"
        onChange={(e) => {
          const f = e.target.files?.[0];
          if (f) handleFile(f);
        }}
      />

      {fileName ? (
        <>
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white shadow-soft ring-1 ring-slate-200">
            <FileText className="h-5 w-5 text-brand-600" strokeWidth={2.2} />
          </div>
          <div>
            <p className="text-sm font-medium text-slate-900">{fileName}</p>
            <p className="mt-0.5 text-xs text-slate-500">Klik untuk tukar fail</p>
          </div>
          <button
            type="button"
            onClick={clear}
            className="absolute right-3 top-3 flex h-7 w-7 items-center justify-center rounded-md text-slate-400 transition-colors hover:bg-slate-200 hover:text-slate-700"
            aria-label="Buang fail"
          >
            <X className="h-4 w-4" />
          </button>
        </>
      ) : (
        <>
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white shadow-soft ring-1 ring-slate-200 transition-transform group-hover:scale-105">
            <Upload className="h-5 w-5 text-slate-500" strokeWidth={2.2} />
          </div>
          <div>
            <p className="text-sm font-medium text-slate-900">
              <span className="text-brand-600">Klik untuk muat naik</span> atau lepas di sini
            </p>
            <p className="mt-1 text-xs text-slate-500">Fail PDF · Maksimum 10 MB</p>
          </div>
        </>
      )}
    </div>
  );
}
