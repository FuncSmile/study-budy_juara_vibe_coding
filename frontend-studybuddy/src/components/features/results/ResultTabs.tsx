"use client";

import { FileText, Lightbulb, HelpCircle } from "lucide-react";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { SummaryView } from "./SummaryView";
import { Eli5View } from "./Eli5View";
import { QuizView } from "./QuizView";
import type { StudyResult } from "@/lib/types/api";

export function ResultTabs({ result }: { result: StudyResult }) {
  return (
    <Tabs defaultValue="summary" className="w-full">
      <TabsList className="grid w-full grid-cols-3 sm:inline-flex sm:w-auto">
        <TabsTrigger value="summary">
          <FileText className="h-4 w-4" strokeWidth={2.2} /> Ringkasan
        </TabsTrigger>
        <TabsTrigger value="eli5">
          <Lightbulb className="h-4 w-4" strokeWidth={2.2} /> ELI5
        </TabsTrigger>
        <TabsTrigger value="quiz">
          <HelpCircle className="h-4 w-4" strokeWidth={2.2} /> Kuiz
        </TabsTrigger>
      </TabsList>

      <TabsContent value="summary">
        {result.summary ? <SummaryView data={result.summary} /> : null}
      </TabsContent>
      <TabsContent value="eli5">
        {result.eli5 ? <Eli5View data={result.eli5} /> : null}
      </TabsContent>
      <TabsContent value="quiz">
        {result.quiz ? <QuizView data={result.quiz} /> : null}
      </TabsContent>
    </Tabs>
  );
}
