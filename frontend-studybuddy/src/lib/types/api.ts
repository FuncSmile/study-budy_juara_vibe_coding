export interface ExtractTextResponse {
  text: string;
}

export interface SummaryResponse {
  summary: string[];
}

export interface Eli5Response {
  explanation: string;
}

export interface QuizItem {
  question: string;
  options: string[];
  correct_answer: string;
}

export interface QuizResponse {
  quiz: QuizItem[];
}

export interface StudyResult {
  summary: SummaryResponse | null;
  eli5: Eli5Response | null;
  quiz: QuizResponse | null;
}
