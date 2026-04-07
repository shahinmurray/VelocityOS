"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { NavShell } from "@/components/nav-shell";
import { ASSESSMENT_QUESTIONS } from "@/data/assessment-questions";
import { useAppStore } from "@/store/useAppStore";

export default function AssessmentPage() {
  const router = useRouter();
  const [QUESTIONS] = useState(() => {
    const shuffled = [...ASSESSMENT_QUESTIONS].sort(() => Math.random() - 0.5);
    return shuffled.slice(0, 3);
  });
  const total = QUESTIONS.length;
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [calculating, setCalculating] = useState(false);
  const submitAssessment = useAppStore((s) => s.submitAssessment);
  const question = QUESTIONS[current];
  const answered = Boolean(answers[question.id]);
  const progress = ((current + 1) / total) * 100;

  return (
    <NavShell>
      <div className="mx-auto max-w-3xl">
        <div className="mb-5 h-1 w-full rounded-full bg-accent-soft">
          <div className="h-1 rounded-full bg-progress transition-all duration-300" style={{ width: `${progress}%` }} />
        </div>
        <section className="coach-card min-h-[390px]">
          {calculating ? (
            <div className="flex h-full min-h-[300px] items-center justify-center text-text-secondary">Calculating your results...</div>
          ) : (
            <>
              <p className="text-sm text-text-muted">
                Question {current + 1} of {total}
              </p>
              <h1 className="mt-4 text-2xl font-medium">{question.questionText}</h1>
              <div className="mt-6 grid gap-3">
                {question.options.map((option) => (
                  <button
                    key={option.value}
                    onClick={() => setAnswers((prev) => ({ ...prev, [question.id]: option.value }))}
                    className={`rounded-md border p-4 text-left text-sm transition ${
                      answers[question.id] === option.value ? "border-accent bg-accent-soft" : "border-accent-soft hover:bg-surface-elevated"
                    }`}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
              <div className="mt-6 flex items-center justify-between">
                <button
                  onClick={() => setCurrent((c) => Math.max(c - 1, 0))}
                  className="rounded-md px-3 py-2 text-sm text-text-secondary hover:bg-accent-soft"
                  disabled={current === 0}
                >
                  Back
                </button>
                <button
                  disabled={!answered}
                  onClick={async () => {
                    if (current < total - 1) {
                      setCurrent((c) => c + 1);
                      return;
                    }
                    setCalculating(true);
                    await new Promise((resolve) => setTimeout(resolve, 500));
                    submitAssessment(answers);
                    router.push("/assessment/results");
                  }}
                  className="rounded-lg bg-accent px-5 py-3 text-sm text-white disabled:opacity-40"
                >
                  {current < total - 1 ? "Next" : "Finish assessment"}
                </button>
              </div>
            </>
          )}
        </section>
      </div>
    </NavShell>
  );
}
