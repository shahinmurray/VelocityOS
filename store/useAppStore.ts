"use client";

import { create } from "zustand";
import { SKILL_NODES } from "@/data/skill-nodes";
import { scoreAssessment } from "@/lib/assessment-scoring";
import { generateRecommendations as runRecommendations } from "@/lib/recommendations";
import { levelFromXp } from "@/lib/xp";
import {
  AssessmentResult,
  AppStateSnapshot,
  DailyLog,
  NodeProgress,
  Recommendation,
  Streak,
  UserProfile
} from "@/types";

interface AppState {
  user: UserProfile;
  introductionStep: number;
  completeIntroduction: () => void;
  setIntroductionStep: (step: number) => void;
  assessmentResult: AssessmentResult | null;
  submitAssessment: (answers: Record<string, string>) => void;
  nodeProgress: Record<string, NodeProgress>;
  startNode: (nodeId: string) => void;
  earnXp: (nodeId: string, amount: number) => void;
  completeNode: (nodeId: string) => void;
  addReflection: (nodeId: string, note: string) => void;
  getNodeStatus: (nodeId: string) => NodeProgress["status"];
  dailyLogs: DailyLog[];
  logAction: (
    action: DailyLog["action"],
    nodeId?: string,
    reflection?: string,
    xpEarnedOverride?: number
  ) => void;
  streak: Streak;
  checkAndUpdateStreak: () => void;
  recommendations: Recommendation[];
  generateRecommendations: () => void;
  dismissRecommendation: (id: string) => void;
  completeRecommendation: (id: string) => void;
  totalXp: () => number;
  currentLevel: () => number;
  tierProgress: (tier: number) => { completed: number; total: number };
}

const dateKey = () => new Date().toISOString().slice(0, 10);
const newId = () => `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;

const xpForAction = (action: DailyLog["action"]) => {
  if (action === "practiced") return 25;
  if (action === "reflected") return 15;
  if (action === "completed_node") return 100; // will usually be overridden in completeNode
  return 10;
};

const initializeNodeProgress = (): Record<string, NodeProgress> => {
  const progress: Record<string, NodeProgress> = {};
  for (const node of SKILL_NODES) {
    progress[node.id] = {
      nodeId: node.id,
      status: node.id === "agile-mindset" || node.branch === "root" ? "available" : "locked",
      xpEarned: 0,
      startedAt: null,
      completedAt: null,
      notes: ""
    };
  }
  return progress;
};

const recomputeUnlocks = (progress: Record<string, NodeProgress>, hasAssessment: boolean) => {
  for (const node of SKILL_NODES) {
    const entry = progress[node.id];
    if (entry.status === "completed" || entry.status === "in_progress") continue;
    // Preserve placement/unlocked nodes set by assessment.
    if (entry.status === "available") continue;

    const unlocked = node.prerequisiteIds.every((id) => progress[id]?.status === "completed");
    progress[node.id] = {
      ...entry,
      status: unlocked || (hasAssessment && node.tier === 1) ? "available" : "locked"
    };
  }
  return progress;
};

export const useAppStore = create<AppState>((set, get) => ({
  user: {
    name: "Anonymous learner",
    introductionComplete: false,
    sessionStartedAt: new Date()
  },
  introductionStep: 0,
  completeIntroduction: () =>
    set((state) => ({
      user: { ...state.user, introductionComplete: true },
      introductionStep: 4
    })),
  setIntroductionStep: (step) => set({ introductionStep: Math.max(0, Math.min(4, step)) }),
  assessmentResult: null,
  submitAssessment: (answers) =>
    set((state) => {
      const { scores, overallLevel } = scoreAssessment(answers);
      const nodeProgress: Record<string, NodeProgress> =
        Object.keys(state.nodeProgress).length > 0
          ? { ...state.nodeProgress }
          : initializeNodeProgress();

      // Ensure all nodes exist in-progress map without resetting existing progress.
      for (const node of SKILL_NODES) {
        if (nodeProgress[node.id]) continue;
        nodeProgress[node.id] = {
          nodeId: node.id,
          status: node.id === "agile-mindset" || node.branch === "root" ? "available" : "locked",
          xpEarned: 0,
          startedAt: null,
          completedAt: null,
          notes: ""
        };
      }

      // Unlock all Tier 1 nodes post-assessment (without touching active/completed nodes).
      for (const node of SKILL_NODES.filter((n) => n.tier === 1)) {
        if (nodeProgress[node.id]?.status === "locked") {
          nodeProgress[node.id] = { ...nodeProgress[node.id], status: "available" };
        }
      }

      // Score-based auto unlocks:
      // - Proficient+ (>=51): Tier 2 in category
      // - Advanced (>=76): Tier 3 in category
      // Note: With the 3-question assessment, some categories may have no score; thresholds
      // are unchanged, so a single answered question in a category is binary-ish for unlocks.
      for (const [category, score] of Object.entries(scores)) {
        if (score >= 51) {
          for (const node of SKILL_NODES.filter((n) => n.tier === 2 && n.category === category)) {
            if (nodeProgress[node.id]?.status === "locked") {
              nodeProgress[node.id] = { ...nodeProgress[node.id], status: "available" };
            }
          }
        }
        if (score >= 76) {
          for (const node of SKILL_NODES.filter((n) => n.tier === 3 && n.category === category)) {
            if (nodeProgress[node.id]?.status === "locked") {
              // Only unlock if all prerequisite nodes are already unlocked (available, in_progress, or completed).
              const prereqsMet = node.prerequisiteIds.every((id) => {
                const s = nodeProgress[id]?.status;
                return s === "available" || s === "in_progress" || s === "completed";
              });
              if (prereqsMet) {
                nodeProgress[node.id] = { ...nodeProgress[node.id], status: "available" };
              }
            }
          }
        }
      }

      const seededRecommendations: Recommendation[] = SKILL_NODES.filter((n) => nodeProgress[n.id].status === "available")
        .slice(0, 3)
        .map((n, idx) => ({
          id: `seed-${n.id}`,
          type: "learn",
          title: `Start with ${n.title}`,
          description: n.practicePrompt,
          nodeId: n.id,
          priority: 100 - idx * 10,
          dismissed: false,
          completedAt: null
        }));

      const assessmentResult: AssessmentResult = {
        answers,
        scores,
        overallLevel,
        completedAt: new Date()
      };
      const snapshot: AppStateSnapshot = {
        assessmentResult,
        nodeProgress: recomputeUnlocks(nodeProgress, true),
        dailyLogs: [],
        recommendations: seededRecommendations
      };
      return {
        assessmentResult,
        nodeProgress: snapshot.nodeProgress,
        recommendations: runRecommendations(snapshot)
      };
    }),
  nodeProgress: initializeNodeProgress(),
  startNode: (nodeId) =>
    set((state) => {
      const existing = state.nodeProgress[nodeId];
      if (!existing || existing.status === "locked" || existing.status === "completed") return state;
      return {
        nodeProgress: {
          ...state.nodeProgress,
          [nodeId]: { ...existing, status: "in_progress", startedAt: existing.startedAt ?? new Date() }
        }
      };
    }),
  earnXp: (nodeId, amount) =>
    set((state) => {
      const node = state.nodeProgress[nodeId];
      if (!node) return state;
      if (node.status === "locked" || node.status === "completed") return state;
      return {
        nodeProgress: { ...state.nodeProgress, [nodeId]: { ...node, xpEarned: node.xpEarned + amount } }
      };
    }),
  completeNode: (nodeId) =>
    set((state) => {
      const node = state.nodeProgress[nodeId];
      const skill = SKILL_NODES.find((n) => n.id === nodeId);
      if (!node || !skill) return state;
      const updated = {
        ...state.nodeProgress,
        [nodeId]: {
          ...node,
          status: "completed" as const,
          completedAt: new Date(),
          xpEarned: skill.xpRequired
        }
      };
      return {
        nodeProgress: recomputeUnlocks(updated, Boolean(state.assessmentResult)),
        dailyLogs: [
          {
            id: newId(),
            timestamp: new Date(),
            action: "completed_node",
            nodeId,
            reflection: null,
            xpEarned: skill.xpRequired
          },
          ...state.dailyLogs
        ]
      };
    }),
  addReflection: (nodeId, note) =>
    set((state) => {
      const node = state.nodeProgress[nodeId];
      if (!node) return state;
      return {
        nodeProgress: { ...state.nodeProgress, [nodeId]: { ...node, notes: note } },
        dailyLogs: [
          {
            id: newId(),
            timestamp: new Date(),
            action: "reflected",
            nodeId,
            reflection: note,
            xpEarned: 15
          },
          ...state.dailyLogs
        ]
      };
    }),
  getNodeStatus: (nodeId) => get().nodeProgress[nodeId]?.status ?? "locked",
  dailyLogs: [],
  logAction: (action, nodeId, reflection, xpEarnedOverride) =>
    set((state) => {
      const today = dateKey();
      const currentStreak = state.streak.lastActiveDate === today ? state.streak.currentStreak : state.streak.currentStreak + 1;
      const xpEarned = typeof xpEarnedOverride === "number" ? xpEarnedOverride : xpForAction(action);
      return {
        dailyLogs: [
          {
            id: newId(),
            timestamp: new Date(),
            action,
            nodeId: nodeId ?? null,
            reflection: reflection ?? null,
            xpEarned
          },
          ...state.dailyLogs
        ],
        streak: {
          ...state.streak,
          currentStreak,
          longestStreak: Math.max(state.streak.longestStreak, currentStreak),
          lastActiveDate: today
        }
      };
    }),
  streak: {
    currentStreak: 0,
    longestStreak: 0,
    lastActiveDate: null,
    freezesAvailable: 1,
    freezeUsedThisWeek: false
  },
  checkAndUpdateStreak: () =>
    set((state) => {
      const today = dateKey();
      if (state.streak.lastActiveDate === today) return state;
      const previous = state.streak.lastActiveDate ? new Date(state.streak.lastActiveDate) : null;
      const now = new Date(today);
      const daysGap = previous ? Math.floor((now.getTime() - previous.getTime()) / (1000 * 60 * 60 * 24)) : 1;
      const currentStreak = daysGap <= 1 ? state.streak.currentStreak + 1 : 1;
      return {
        streak: {
          ...state.streak,
          currentStreak,
          longestStreak: Math.max(state.streak.longestStreak, currentStreak),
          lastActiveDate: today
        }
      };
    }),
  recommendations: [],
  generateRecommendations: () =>
    set((state) => {
      return {
        recommendations: runRecommendations({
          assessmentResult: state.assessmentResult,
          nodeProgress: state.nodeProgress,
          dailyLogs: state.dailyLogs,
          recommendations: state.recommendations
        })
      };
    }),
  dismissRecommendation: (id) =>
    set((state) => ({
      recommendations: state.recommendations.map((r) => (r.id === id ? { ...r, dismissed: true } : r))
    })),
  completeRecommendation: (id) =>
    set((state) => ({
      recommendations: state.recommendations.map((r) => (r.id === id ? { ...r, completedAt: new Date() } : r)),
      dailyLogs: [
        {
          id: newId(),
          timestamp: new Date(),
          action: "reviewed",
          nodeId: state.recommendations.find((r) => r.id === id)?.nodeId ?? null,
          reflection: "Completed recommendation",
          xpEarned: 50
        },
        ...state.dailyLogs
      ]
    })),
  totalXp: () => {
    const state = get();
    const logXp = state.dailyLogs.reduce((acc, item) => acc + item.xpEarned, 0);
    return logXp;
  },
  currentLevel: () => levelFromXp(get().totalXp()),
  tierProgress: (tier) => {
    const nodes = SKILL_NODES.filter((n) => n.tier === tier);
    const completed = nodes.filter((n) => get().nodeProgress[n.id]?.status === "completed").length;
    return { completed, total: nodes.length };
  }
}));
