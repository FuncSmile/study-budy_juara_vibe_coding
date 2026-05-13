import { apiClient } from "./client";
import type {
  ExtractTextResponse,
  SummaryResponse,
  Eli5Response,
  QuizResponse,
} from "@/lib/types/api";

export async function extractText(file: File): Promise<ExtractTextResponse> {
  const form = new FormData();
  form.append("file", file);
  const { data } = await apiClient.post<ExtractTextResponse>("/api/extract-text", form, {
    headers: { "Content-Type": "multipart/form-data" },
  });
  return data;
}

export async function getSummary(text: string): Promise<SummaryResponse> {
  const { data } = await apiClient.post<SummaryResponse>("/api/summary", { text });
  return data;
}

export async function getEli5(text: string): Promise<Eli5Response> {
  const { data } = await apiClient.post<Eli5Response>("/api/eli5", { text });
  return data;
}

export async function getQuiz(text: string): Promise<QuizResponse> {
  const { data } = await apiClient.post<QuizResponse>("/api/quiz", { text });
  return data;
}

export async function generateAll(text: string) {
  const [summary, eli5, quiz] = await Promise.all([
    getSummary(text),
    getEli5(text),
    getQuiz(text),
  ]);
  return { summary, eli5, quiz };
}
