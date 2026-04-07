"use client";

import { NavShell } from "@/components/nav-shell";
import { useEffect } from "react";
import { useAppStore } from "@/store/useAppStore";

export default function RecommendationsPage() {
  const generate = useAppStore((s) => s.generateRecommendations);
  const recommendations = useAppStore((s) => s.recommendations);
  const dismiss = useAppStore((s) => s.dismissRecommendation);
  const complete = useAppStore((s) => s.completeRecommendation);

  useEffect(() => {
    if (recommendations.length === 0) generate();
  }, [generate, recommendations.length]);

  return (
    <NavShell>
      <section className="coach-card max-w-3xl">
        <h1 className="text-2xl font-medium">Personalized Recommendations</h1>
        <p className="mt-2 text-text-secondary">Suggested next reps based on your current progression.</p>
        <ul className="mt-6 space-y-3">
          {recommendations.filter((r) => !r.dismissed).map((item) => (
            <li key={item.id} className="rounded-md bg-surface-elevated p-4 text-sm">
              <p className="font-medium">{item.title}</p>
              <p className="mt-1 text-text-secondary">{item.description}</p>
              <div className="mt-3 flex gap-2">
                <button onClick={() => complete(item.id)} className="rounded-md bg-accent px-3 py-1 text-white">
                  Complete
                </button>
                <button onClick={() => dismiss(item.id)} className="rounded-md border border-accent-soft px-3 py-1">
                  Dismiss
                </button>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </NavShell>
  );
}
