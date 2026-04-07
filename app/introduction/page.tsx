"use client";

import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import { useRouter } from "next/navigation";
import { NavShell } from "@/components/nav-shell";
import { INTRODUCTION_SCREENS } from "@/data/introduction-screens";
import { useAppStore } from "@/store/useAppStore";

export default function IntroductionPage() {
  const router = useRouter();
  const step = useAppStore((s) => s.introductionStep);
  const setStep = useAppStore((s) => s.setIntroductionStep);
  const complete = useAppStore((s) => s.completeIntroduction);
  const done = useAppStore((s) => s.user.introductionComplete);
  const screen = INTRODUCTION_SCREENS[Math.min(step, INTRODUCTION_SCREENS.length - 1)];
  const progress = ((step + 1) / INTRODUCTION_SCREENS.length) * 100;

  return (
    <NavShell>
      <div className="mx-auto max-w-4xl">
        <div className="mb-6 h-1 w-full rounded-full bg-accent-soft">
          <div className="h-1 rounded-full bg-progress transition-all duration-300" style={{ width: `${progress}%` }} />
        </div>
        <div className="coach-card min-h-[340px]">
          <div className="mb-5 flex items-center justify-between text-sm text-text-muted">
            <span>
              Introduction {Math.min(step + 1, INTRODUCTION_SCREENS.length)} / {INTRODUCTION_SCREENS.length}
            </span>
            <button onClick={back} disabled={step === 0} className="inline-flex items-center gap-1 disabled:opacity-30">
              <ArrowLeft size={14} /> Back
            </button>
          </div>
          <AnimatePresence mode="wait">
            <motion.div
              key={screen.id}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.12 }}
            >
              <h1 className="mt-2 text-3xl font-medium">{done ? "You are ready for your baseline assessment." : screen.title}</h1>
              <p className="mt-6 whitespace-pre-line text-lg leading-relaxed text-text-secondary">
                {done ? "Your introduction is complete. Next step: establish your current proficiency baseline." : screen.bodyMarkdown}
              </p>
            </motion.div>
          </AnimatePresence>
          {!done && (
            <button onClick={advance} className="mt-8 rounded-lg bg-accent px-5 py-3 text-sm text-white transition hover:opacity-90">
              Continue
            </button>
          )}
          {done && (
            <button onClick={() => router.push("/assessment")} className="mt-8 rounded-lg bg-accent px-5 py-3 text-sm text-white transition hover:opacity-90">
              Go to assessment
            </button>
          )}
        </div>
      </div>
    </NavShell>
  );

  function advance() {
    if (step < INTRODUCTION_SCREENS.length - 1) {
      setStep(step + 1);
      return;
    }
    complete();
    router.push("/assessment");
  }

  function back() {
    if (step > 0) setStep(step - 1);
  }
}
