# Cursor Prompt: Replace Radar Chart with Level-Up Progress Bars

## Task

Refactor the assessment results page (`app/assessment/results/page.tsx`) to replace the current Recharts `RadarChart` visualization with horizontal "level-up" progress bars — one per competency category. The bars should fill from left to right, visually resembling XP/level-up bars from a game UI.

## Context

- The current page uses `RadarChart` from `recharts` to display scores across 6 categories. The radar chart is hard to read when only a few categories have been sampled (3 random questions means many categories show 0).
- The new design should make partial progress feel rewarding rather than empty — each bar only appears if the user has answered questions in that category, and the fill visually communicates "credit earned so far."
- In the future, users will be offered additional batches of questions that expand coverage into unsampled categories and deepen scores in already-sampled ones. The UI should anticipate this incremental progression.

## Design System (from `tailwind.config.ts`)

Use these existing tokens:

| Token              | Hex       | Usage                          |
|--------------------|-----------|--------------------------------|
| `success`          | `#4A7C59` | Completed / high score fill    |
| `progress`         | `#C4A35A` | In-progress / partial fill     |
| `accent-soft`      | `#E8E8E4` | Empty track background         |
| `surface-elevated` | `#F5F5F0` | Card background                |
| `text-primary`     | `#1A1A1A` | Category label                 |
| `text-secondary`   | `#6B6B6B` | Score text / helper text       |
| `text-muted`       | `#A3A3A0` | Unsampled category label       |
| `locked`           | `#D4D4CF` | Unsampled bar track            |

## Requirements

### 1. Remove the Radar Chart

- Remove the `recharts` imports (`RadarChart`, `PolarGrid`, `PolarAngleAxis`, `Radar`, `ResponsiveContainer`).
- Remove the `<ResponsiveContainer>` block and the SSR placeholder `<div>` that gates it behind the `mounted` state.
- You can also remove the `mounted` state if it is no longer needed.

### 2. Build a `<CompetencyBar>` Component

Create a reusable component (inline in the same file or as `components/competency-bar.tsx`) with these props:

```ts
interface CompetencyBarProps {
  category: string;     // e.g. "scrum mechanics"
  score: number;        // 0–100
  assessed: boolean;    // true if at least one question was answered in this category
  maxScore?: number;    // default 100; future-proofing for expanded scoring
}
```

#### Visual Spec

```
┌─────────────────────────────────────────────────┐
│  Scrum Mechanics                        67 / 100 │
│  ████████████████████████████░░░░░░░░░░░░░░░░░░ │
└─────────────────────────────────────────────────┘
```

- **Track**: Full-width rounded container (`h-3 rounded-full`), background `accent-soft` (`#E8E8E4`).
- **Fill**: Inner bar that animates from `width: 0` to the percentage width on mount. Use a CSS transition (`transition-all duration-700 ease-out`) so it visually "grows" from the left.
  - If `score >= 76` → fill color `success` (`#4A7C59`) — advanced.
  - If `score >= 26` → fill color `progress` (`#C4A35A`) — developing/proficient.
  - If `score < 26` → fill color `progress` with `opacity-60`.
- **Label row** (above the bar): Category name on the left, score fraction (`67 / 100`) on the right, both `text-sm`.
- **Unsampled state** (`assessed === false`): Track uses `locked` color, label is `text-muted`, no fill rendered. Show a small italicized hint below the bar: *"Not yet sampled — future questions will unlock this area."*

#### Animation

- Use a `useEffect` + state pattern to trigger the width transition after mount (start at 0%, transition to target width).
- Stagger the animations: each bar should begin its fill ~100ms after the previous one (pass an `index` prop or use CSS `transition-delay`).

### 3. Lay Out the Bars

Replace the radar chart area with a vertical stack of `<CompetencyBar>` components:

```tsx
<div className="mt-4 space-y-4">
  {chartData.map((d, i) => (
    <CompetencyBar
      key={d.category}
      category={d.category}
      score={d.score}
      assessed={d.assessed}
      index={i}
    />
  ))}
</div>
```

- Assessed categories should appear first (sorted by score descending), followed by unsampled categories alphabetically. This way the user sees their strongest areas at the top.
- Keep the existing `chartData` derivation from the store — it already computes `category`, `score`, and `assessed`.

### 4. Update the Summary Section

- Keep the summary text (`summary` memo) and the footnote about 3-question sampling.
- Add a new line beneath the summary: **"Complete more question batches to fill these bars and unlock deeper skill paths."** — this primes the user for the future incremental assessment flow.
- Adjust the card height constraint: remove the fixed `h-[420px]` on the section so the card grows naturally with the number of bars.

### 5. Overall Level Badge

Above the bars, render a small inline badge showing the overall level:

```tsx
<span className="inline-block rounded-full bg-accent-soft px-3 py-1 text-xs font-medium uppercase tracking-wide text-text-primary">
  {result.overallLevel}
</span>
```

### 6. Keep Everything Else Unchanged

- The right-hand "Your starting path" card, the `startingNodes` logic, and the "Continue to skill tree" button should remain untouched.
- The `NavShell` wrapper stays.
- The redirect logic for when `result` is null should stay.

## Files to Touch

| File | Action |
|------|--------|
| `app/assessment/results/page.tsx` | Primary refactor — remove radar, add bars |
| `components/competency-bar.tsx` | New component (optional — can be inline) |
| `package.json` | `recharts` can remain (used elsewhere in the app); no new deps needed |

## Acceptance Criteria

- [ ] Radar chart is fully removed from the results page.
- [ ] 6 horizontal bars render, one per category.
- [ ] Assessed bars animate from left with staggered timing.
- [ ] Unsampled categories show a muted empty track with helper text.
- [ ] Bars are sorted: assessed (highest score first) → unsampled (alpha).
- [ ] Overall level badge displays above the bars.
- [ ] Summary text includes the future-batch prompt.
- [ ] No layout regressions on mobile (bars should be full-width and readable).
- [ ] No new dependencies added.
