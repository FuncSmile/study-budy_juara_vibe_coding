"use client";

import { motion } from "framer-motion";
import { Check, X, Trophy, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useQuiz } from "@/lib/hooks/useQuiz";
import { cn } from "@/lib/utils/cn";
import type { QuizResponse } from "@/lib/types/api";

export function QuizView({ data }: { data: QuizResponse }) {
  const { answers, submitted, score, selectAnswer, submit, reset } = useQuiz(data.quiz);
  const allAnswered = data.quiz.every((_, i) => answers[i] !== undefined);
  const percent = Math.round((score / data.quiz.length) * 100);

  return (
    <div className="space-y-4">
      {data.quiz.map((item, idx) => (
        <motion.div
          key={idx}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: idx * 0.06, duration: 0.3 }}
          className="rounded-2xl border border-slate-200 bg-white p-6 shadow-soft"
        >
          <div className="mb-4 flex items-start gap-3">
            <span className="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-lg bg-slate-900 text-xs font-semibold text-white">
              {idx + 1}
            </span>
            <p className="pt-0.5 text-sm font-medium leading-relaxed text-slate-900">{item.question}</p>
          </div>
          <div className="space-y-2 pl-10">
            {item.options.map((opt) => {
              const selected = answers[idx] === opt;
              const isCorrect = opt === item.correct_answer;
              const showCorrect = submitted && isCorrect;
              const showWrong = submitted && selected && !isCorrect;
              return (
                <button
                  key={opt}
                  onClick={() => selectAnswer(idx, opt)}
                  disabled={submitted}
                  className={cn(
                    "group flex w-full items-center justify-between gap-3 rounded-lg border px-4 py-2.5 text-left text-sm transition-all",
                    selected && !submitted && "border-brand-500 bg-brand-50 text-brand-900",
                    !selected && !submitted && "border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50",
                    showCorrect && "border-emerald-500 bg-emerald-50 text-emerald-900",
                    showWrong && "border-red-500 bg-red-50 text-red-900",
                    submitted && !selected && !isCorrect && "border-slate-200 bg-white text-slate-500",
                  )}
                >
                  <span className="font-medium">{opt}</span>
                  {showCorrect && (
                    <span className="flex h-5 w-5 items-center justify-center rounded-full bg-emerald-500 text-white">
                      <Check className="h-3 w-3" strokeWidth={3} />
                    </span>
                  )}
                  {showWrong && (
                    <span className="flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-white">
                      <X className="h-3 w-3" strokeWidth={3} />
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </motion.div>
      ))}

      {!submitted ? (
        <Button onClick={submit} disabled={!allAnswered} variant="primary" className="w-full" size="lg">
          Hantar Jawapan
        </Button>
      ) : (
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          className="rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-soft"
        >
          <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-50 ring-1 ring-brand-100">
            <Trophy className="h-6 w-6 text-brand-600" strokeWidth={2.2} />
          </div>
          <p className="text-3xl font-bold tracking-tight text-slate-900">
            {score}<span className="text-slate-400">/{data.quiz.length}</span>
          </p>
          <p className="mt-1 text-sm text-slate-500">
            {percent === 100
              ? "Sempurna! Kamu sudah faham bab ini."
              : percent >= 50
                ? "Bagus! Ulang kaji bahagian yang silap."
                : "Belajar lagi ya — kamu pasti boleh!"}
          </p>
          <div className="mt-5">
            <Button variant="outline" onClick={reset}>
              <RotateCcw className="h-4 w-4" /> Cuba Semula
            </Button>
          </div>
        </motion.div>
      )}
    </div>
  );
}
