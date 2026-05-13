"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  Sparkles,
  FileText,
  Lightbulb,
  HelpCircle,
  Upload,
  Zap,
  ShieldCheck,
  ArrowRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";

const FEATURES = [
  {
    icon: FileText,
    title: "Ringkasan 5 Poin",
    desc: "Materi panjang jadi 5 poin krusial yang siap dihafal sebelum ujian.",
  },
  {
    icon: Lightbulb,
    title: "Penjelasan ELI5",
    desc: "Konsep rumit dijelaskan dengan analogi sederhana, bebas jargon.",
  },
  {
    icon: HelpCircle,
    title: "Kuiz Interaktif",
    desc: "Uji pemahamanmu dengan kuiz pilihan ganda yang dijana automatik.",
  },
];

const STEPS = [
  { icon: Upload, title: "Muat Naik", desc: "Drag-and-drop PDF atau tampal teks kuliah." },
  { icon: Sparkles, title: "Proses AI", desc: "Gemini analisa dan ekstrak intipati materi." },
  { icon: Zap, title: "Belajar Cepat", desc: "Dapatkan ringkasan, penjelasan, dan kuiz serentak." },
];

export default function LandingPage() {
  return (
    <div className="space-y-20 sm:space-y-28">
      {/* Hero */}
      <motion.section
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center"
      >
        <div className="mx-auto inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-medium text-slate-600 shadow-sm">
          <span className="inline-block h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500" />
          Powered by Google Cloud Run & Gemini
        </div>
        <h1 className="mt-6 text-4xl font-bold tracking-tight text-slate-900 sm:text-6xl">
          Belajar lebih pintar,
          <br />
          <span className="text-brand-600">bukan lebih kuat.</span>
        </h1>
        <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
          Tukar materi kuliah jadi ringkasan, penjelasan mudah, dan kuiz interaktif dalam beberapa saat —
          dijana oleh AI.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link href="/study">
            <Button variant="primary" size="lg">
              <Sparkles className="h-4 w-4" strokeWidth={2.5} />
              Mula Belajar
              <ArrowRight className="h-4 w-4" strokeWidth={2.5} />
            </Button>
          </Link>
          <a href="#fitur">
            <Button variant="outline" size="lg">
              Lihat Fitur
            </Button>
          </a>
        </div>
      </motion.section>

      {/* Features */}
      <section id="fitur" className="space-y-8">
        <div className="text-center">
          <p className="text-xs font-semibold uppercase tracking-wider text-brand-600">Fitur Utama</p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            Tiga cara untuk memahami lebih cepat
          </h2>
        </div>
        <div className="grid gap-4 sm:grid-cols-3">
          {FEATURES.map(({ icon: Icon, title, desc }, i) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-soft"
            >
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
                <Icon className="h-5 w-5" strokeWidth={2.2} />
              </div>
              <h3 className="mt-4 text-base font-semibold text-slate-900">{title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="space-y-8">
        <div className="text-center">
          <p className="text-xs font-semibold uppercase tracking-wider text-brand-600">Cara Guna</p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            Tiga langkah mudah
          </h2>
        </div>
        <div className="grid gap-4 sm:grid-cols-3">
          {STEPS.map(({ icon: Icon, title, desc }, i) => (
            <div
              key={title}
              className="relative rounded-2xl border border-slate-200 bg-white p-6"
            >
              <span className="absolute right-4 top-4 text-xs font-bold text-slate-300">
                0{i + 1}
              </span>
              <Icon className="h-6 w-6 text-brand-600" strokeWidth={2.2} />
              <h3 className="mt-3 text-base font-semibold text-slate-900">{title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="rounded-3xl border border-slate-200 bg-gradient-to-br from-brand-50 via-white to-white p-8 text-center sm:p-12">
        <ShieldCheck className="mx-auto h-8 w-8 text-brand-600" strokeWidth={2.2} />
        <h2 className="mt-4 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
          Siap untuk belajar lebih efisien?
        </h2>
        <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-slate-600">
          Mula sekarang — percuma, tanpa pendaftaran. Materi kuliahmu tidak disimpan.
        </p>
        <div className="mt-6">
          <Link href="/study">
            <Button variant="primary" size="lg">
              <Sparkles className="h-4 w-4" strokeWidth={2.5} />
              Cuba Study Buddy
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
