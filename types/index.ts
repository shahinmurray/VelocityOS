export * from "./domain";

import type { AssessmentResult, DailyLog, NodeProgress, Recommendation } from "./domain";

export interface AppStateSnapshot {
  assessmentResult: AssessmentResult | null;
  nodeProgress: Record<string, NodeProgress>;
  dailyLogs: DailyLog[];
  recommendations: Recommendation[];
}
