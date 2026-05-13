"use client";

import { useState } from "react";
import type { QuizItem } from "@/lib/types/api";

export function useQuiz(items: QuizItem[]) {
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [submitted, setSubmitted] = useState(false);

  function selectAnswer(idx: number, option: string) {
    if (submitted) return;
    setAnswers((prev) => ({ ...prev, [idx]: option }));
  }

  function submit() {
    setSubmitted(true);
  }

  function reset() {
    setAnswers({});
    setSubmitted(false);
  }

  const score = items.reduce(
    (acc, item, i) => acc + (answers[i] === item.correct_answer ? 1 : 0),
    0,
  );

  return { answers, submitted, score, selectAnswer, submit, reset };
}
