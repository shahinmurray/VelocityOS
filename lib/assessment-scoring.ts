import { ASSESSMENT_QUESTIONS } from "@/data/assessment-questions";
import type { AssessmentResult } from "@/types";

export function scoreAssessment(answers: Record<string, string>) {
  const categoryBuckets: Record<string, number[]> = {};

  for (const q of ASSESSMENT_QUESTIONS) {
    const answer = answers[q.id];
    const option = q.options.find((o) => o.value === answer);
    if (!option) continue;
    if (!categoryBuckets[q.category]) categoryBuckets[q.category] = [];
    categoryBuckets[q.category].push(option.weight);
  }

  const scores = Object.fromEntries(
    Object.entries(categoryBuckets)
      .filter(([, values]) => values.length > 0)
      .map(([category, values]) => [
        category,
        Math.round(values.reduce((acc, value) => acc + value, 0) / values.length)
      ])
  );

  const scoreValues = Object.values(scores);
  const overall =
    scoreValues.length === 0
      ? 0
      : scoreValues.reduce((acc, score) => acc + score, 0) / scoreValues.length;
  const overallLevel: AssessmentResult["overallLevel"] =
    overall >= 76 ? "advanced" : overall >= 51 ? "proficient" : overall >= 26 ? "developing" : "novice";

  return { scores, overallLevel };
}
