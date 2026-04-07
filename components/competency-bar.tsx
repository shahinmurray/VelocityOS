"use client";

import { useEffect, useState } from "react";

export interface CompetencyBarProps {
  category: string;
  score: number;
  assessed: boolean;
  maxScore?: number;
  /** Stagger fill start: ~100ms per index. */
  index: number;
}

function formatCategoryLabel(category: string) {
  return category.replace(/\b\w/g, (c) => c.toUpperCase());
}

export function CompetencyBar({ category, score, assessed, maxScore = 100, index }: CompetencyBarProps) {
  const [pct, setPct] = useState(0);
  const cap = maxScore > 0 ? maxScore : 100;
  const targetPct = assessed ? Math.min(100, Math.max(0, (score / cap) * 100)) : 0;

  useEffect(() => {
    if (!assessed) {
      setPct(0);
      return;
    }
    const delay = index * 100;
    const id = window.setTimeout(() => setPct(targetPct), delay);
    return () => window.clearTimeout(id);
  }, [assessed, targetPct, index]);

  const fillClass =
    !assessed ? ""
    : score >= 76 ? "bg-success"
    : score >= 26 ? "bg-progress"
    : "bg-progress opacity-60";

  const label = formatCategoryLabel(category);

  return (
    <div className="w-full min-w-0">
      <div className="mb-1.5 flex items-baseline justify-between gap-3 text-sm">
        <span className={assessed ? "text-text-primary" : "text-text-muted"}>{label}</span>
        {assessed ? (
          <span className="shrink-0 tabular-nums text-text-secondary">
            {Math.round(score)} / {cap}
          </span>
        ) : null}
      </div>
      <div
        className={`h-3 w-full overflow-hidden rounded-full ${assessed ? "bg-accent-soft" : "bg-locked"}`}
        role="progressbar"
        aria-valuenow={assessed ? Math.round(score) : undefined}
        aria-valuemin={0}
        aria-valuemax={cap}
        aria-label={assessed ? `${label} score` : `${label} not yet sampled`}
      >
        {assessed ? (
          <div
            className={`h-full rounded-full transition-all duration-700 ease-out ${fillClass}`}
            style={{ width: `${pct}%` }}
          />
        ) : null}
      </div>
      {!assessed ? (
        <p className="mt-1.5 text-xs italic text-text-muted">
          Not yet sampled — future questions will unlock this area.
        </p>
      ) : null}
    </div>
  );
}
