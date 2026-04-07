"use client";

import { useMemo } from "react";
import { useRouter } from "next/navigation";
import { CompetencyBar } from "@/components/competency-bar";
import { NavShell } from "@/components/nav-shell";
import { SKILL_NODES } from "@/data/skill-nodes";
import { useAppStore } from "@/store/useAppStore";

const CATEGORIES = [
  "foundational knowledge",
  "scrum mechanics",
  "kanban & flow",
  "team dynamics",
  "continuous improvement",
  "practical application"
];

export default function AssessmentResultsPage() {
  const router = useRouter();
  const result = useAppStore((s) => s.assessmentResult);
  const recommendations = useAppStore((s) => s.recommendations);

  const chartData = useMemo(
    () =>
      CATEGORIES.map((category) => {
        const raw = result?.scores[category];
        const assessed = typeof raw === "number" && !Number.isNaN(raw);
        return {
          category,
          score: assessed ? raw : 0,
          assessed
        };
      }),
    [result]
  );

  const sortedChartData = useMemo(() => {
    const assessed = chartData.filter((d) => d.assessed).sort((a, b) => b.score - a.score);
    const unassessed = chartData.filter((d) => !d.assessed).sort((a, b) => a.category.localeCompare(b.category));
    return [...assessed, ...unassessed];
  }, [chartData]);

  const summary = useMemo(() => {
    if (!result) return "Complete the assessment to generate your personalized profile.";
    const strongest = Object.entries(result.scores).sort((a, b) => b[1] - a[1])[0]?.[0] ?? "foundational knowledge";
    const weakest = Object.entries(result.scores).sort((a, b) => a[1] - b[1])[0]?.[0] ?? "practical application";
    return `You are currently ${result.overallLevel} overall. Your strongest signal is ${strongest}, while ${weakest} is your biggest leverage point for near-term growth.`;
  }, [result]);

  const startingNodes = recommendations
    .filter((r) => r.nodeId)
    .slice(0, 3)
    .map((r) => SKILL_NODES.find((n) => n.id === r.nodeId))
    .filter(Boolean);

  return (
    <NavShell>
      <div className="grid gap-6 lg:grid-cols-2">
        <section className="coach-card">
          <h1 className="text-2xl font-medium">Assessment Results</h1>
          <p className="mt-2 text-text-secondary">{summary}</p>
          {result ? (
            <p className="mt-2 text-sm text-text-secondary">
              Complete more question batches to fill these bars and unlock deeper skill paths.
            </p>
          ) : null}
          {result ? (
            <span className="mt-4 inline-block rounded-full bg-accent-soft px-3 py-1 text-xs font-medium uppercase tracking-wide text-text-primary">
              {result.overallLevel}
            </span>
          ) : null}
          <div className="mt-4 space-y-4">
            {sortedChartData.map((d, i) => (
              <CompetencyBar
                key={d.category}
                category={d.category}
                score={d.score}
                assessed={d.assessed}
                index={i}
              />
            ))}
          </div>
          {result ? (
            <p className="mt-4 text-xs text-text-muted">
              This quick assessment sampled 3 questions. For a more complete picture, retake the assessment to cover
              additional areas.
            </p>
          ) : null}
        </section>
        <section className="coach-card">
          <h2 className="text-xl font-medium">Your starting path</h2>
          <p className="mt-2 text-sm text-text-secondary">Recommended first nodes based on your placement profile.</p>
          <ul className="mt-4 space-y-3">
            {startingNodes.map((node) => (
              <li key={node?.id} className="rounded-md bg-surface-elevated p-3">
                <p className="font-medium">{node?.title}</p>
                <p className="text-sm text-text-secondary">{node?.description}</p>
              </li>
            ))}
          </ul>
          <button onClick={() => router.push("/skills")} className="mt-6 rounded-lg bg-accent px-5 py-3 text-sm text-white">
            Continue to skill tree
          </button>
        </section>
      </div>
    </NavShell>
  );
}
