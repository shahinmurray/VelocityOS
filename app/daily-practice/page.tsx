"use client";

import { useState } from "react";
import { NavShell } from "@/components/nav-shell";
import { useAppStore } from "@/store/useAppStore";

export default function DailyPracticePage() {
  const [note, setNote] = useState("");
  const streak = useAppStore((s) => s.streak.currentStreak);
  const logs = useAppStore((s) => s.dailyLogs);
  const log = useAppStore((s) => s.logAction);
  const checkStreak = useAppStore((s) => s.checkAndUpdateStreak);

  return (
    <NavShell>
      <div className="grid gap-6 lg:grid-cols-2">
        <section className="coach-card">
          <h1 className="text-2xl font-medium">Daily Practice</h1>
          <p className="mt-2 text-text-secondary">You have built a {streak}-day streak. Consistency compounds.</p>
          <textarea
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="What did you practice today?"
            className="mt-4 h-28 w-full rounded-md border border-accent-soft bg-surface-elevated p-3 text-sm outline-none focus:ring-2 focus:ring-focus"
          />
          <button
            onClick={() => {
              if (!note.trim()) return;
              log("practiced", undefined, note.trim());
              checkStreak();
              setNote("");
            }}
            className="mt-4 rounded-lg bg-accent px-5 py-3 text-sm text-white"
          >
            Log today&apos;s practice
          </button>
        </section>
        <section className="coach-card">
          <h2 className="text-lg font-medium">Recent logs</h2>
          <ul className="mt-4 space-y-3">
            {logs.length === 0 ? (
              <li className="text-sm text-text-muted">Start with one small habit today.</li>
            ) : (
              logs.map((entry) => (
                <li key={entry.id} className="rounded-md bg-surface-elevated p-3">
                  <p className="text-xs text-text-muted">{new Date(entry.timestamp).toDateString()}</p>
                  <p className="text-sm">{entry.reflection ?? "Practice logged."}</p>
                </li>
              ))
            )}
          </ul>
        </section>
      </div>
    </NavShell>
  );
}
