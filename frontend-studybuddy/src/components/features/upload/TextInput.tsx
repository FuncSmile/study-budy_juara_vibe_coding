"use client";

import { Textarea } from "@/components/ui/textarea";

interface Props {
  value: string;
  onChange: (v: string) => void;
  disabled?: boolean;
}

export function TextInput({ value, onChange, disabled }: Props) {
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <label className="text-sm font-medium text-slate-700">Atau tampal teks materi</label>
        <span className="text-xs tabular-nums text-slate-400">
          {value.length.toLocaleString()} aksara
        </span>
      </div>
      <Textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Tampal nota kuliah, artikel, atau bab buku teks di sini..."
        disabled={disabled}
      />
    </div>
  );
}
