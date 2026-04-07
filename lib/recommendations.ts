import { SKILL_NODES } from "@/data/skill-nodes";
import type { AppStateSnapshot, Recommendation } from "@/types";

const byId = Object.fromEntries(SKILL_NODES.map((n) => [n.id, n]));

export function generateRecommendations(state: AppStateSnapshot): Recommendation[] {
  const { assessmentResult, nodeProgress, dailyLogs } = state;
  const recommendations: Recommendation[] = [];
  const touchedRecently = new Set(
    dailyLogs.slice(0, 8).map((l) => (l.nodeId ? byId[l.nodeId]?.category : undefined)).filter(Boolean) as string[]
  );

  // 1. WEAKEST CATEGORY PUSH (priority: 90)
  if (assessmentResult) {
    const weakest = Object.entries(assessmentResult.scores).sort((a, b) => a[1] - b[1])[0];
    if (weakest) {
      const candidate = SKILL_NODES.find(
        (n) => n.category === weakest[0] && nodeProgress[n.id]?.status === "available"
      );
      if (candidate) {
        recommendations.push({
          id: `weakest-${candidate.id}`,
          type: "learn",
          title: `Strengthen ${weakest[0]}`,
          description: `Your ${weakest[0]} score was lowest. Start with ${candidate.title} to build that foundation.`,
          nodeId: candidate.id,
          priority: 90,
          dismissed: false,
          completedAt: null
        });
      }
    }
  }

  // 2. NEXT AVAILABLE NODE (priority: 70)
  const nextAvailable = SKILL_NODES.filter((n) => {
    const p = nodeProgress[n.id];
    return p?.status === "available" && p.startedAt === null;
  }).sort((a, b) => {
    const aTouched = touchedRecently.has(a.category) ? 1 : 0;
    const bTouched = touchedRecently.has(b.category) ? 1 : 0;
    return aTouched - bTouched;
  })[0];
  if (nextAvailable) {
    recommendations.push({
      id: `available-${nextAvailable.id}`,
      type: "learn",
      title: `Ready for something new?`,
      description: `${nextAvailable.title} is unlocked and waiting.`,
      nodeId: nextAvailable.id,
      priority: 70,
      dismissed: false,
      completedAt: null
    });
  }

  // 3. PRACTICE REINFORCEMENT (priority: 60)
  const recentlyCompleted = dailyLogs.find((l) => l.action === "completed_node" && l.nodeId);
  if (recentlyCompleted?.nodeId && byId[recentlyCompleted.nodeId]) {
    const node = byId[recentlyCompleted.nodeId];
    recommendations.push({
      id: `practice-${node.id}`,
      type: "practice",
      title: `Reinforce ${node.title}`,
      description: `You learned about ${node.title}. Try the practice prompt with your team today.`,
      nodeId: node.id,
      priority: 60,
      dismissed: false,
      completedAt: null
    });
  }

  // 4. IN-PROGRESS NUDGE (priority: 80)
  const inProgress = Object.values(nodeProgress).find((n) => n.status === "in_progress" && n.xpEarned > 0);
  if (inProgress && byId[inProgress.nodeId]) {
    const node = byId[inProgress.nodeId];
    const pct = Math.min(100, Math.round((inProgress.xpEarned / node.xpRequired) * 100));
    recommendations.push({
      id: `nudge-${node.id}`,
      type: "learn",
      title: `Finish your in-progress node`,
      description: `You're ${pct}% through ${node.title}. One more practice and you'll complete it.`,
      nodeId: node.id,
      priority: 80,
      dismissed: false,
      completedAt: null
    });
  }

  // 5. MILESTONE NUDGE (priority: 50)
  for (const tier of [1, 2, 3, 4] as const) {
    const tierNodes = SKILL_NODES.filter((n) => n.tier === tier);
    const completed = tierNodes.filter((n) => nodeProgress[n.id]?.status === "completed").length;
    const left = tierNodes.length - completed;
    if (completed > 0 && left > 0 && left <= 2) {
      recommendations.push({
        id: `milestone-tier-${tier}`,
        type: "milestone",
        title: `Close out Tier ${tier}`,
        description: `Just ${left} more node${left > 1 ? "s" : ""} to complete Tier ${tier}. You're almost there.`,
        nodeId: tierNodes.find((n) => nodeProgress[n.id]?.status !== "completed")?.id ?? null,
        priority: 50,
        dismissed: false,
        completedAt: null
      });
      break;
    }
  }

  // 6. REFLECTION PROMPT (priority: 40)
  const hasCompletedActions = dailyLogs.some((l) => l.action === "completed_node" || l.action === "practiced");
  const hasReflection = dailyLogs.some((l) => l.action === "reflected");
  if (hasCompletedActions && !hasReflection) {
    recommendations.push({
      id: "reflect-prompt",
      type: "reflect",
      title: "Capture a reflection",
      description: "Take a moment to reflect. What did you learn today?",
      nodeId: null,
      priority: 40,
      dismissed: false,
      completedAt: null
    });
  }

  return dedupe(recommendations)
    .filter((r) => !r.dismissed)
    .sort((a, b) => b.priority - a.priority)
    .slice(0, 5);
}

function dedupe(input: Recommendation[]) {
  const seen = new Set<string>();
  return input.filter((item) => {
    const key = `${item.type}-${item.nodeId ?? "none"}`;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

// The recommendation algorithm relies on `SkillNode.category` matching the assessment
// category keys used to compute `assessmentResult.scores`.
