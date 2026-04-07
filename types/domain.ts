export interface SkillNode {
  id: string;
  title: string;
  description: string;
  branch: "root" | "capstone" | "scrum" | "roles" | "flow";
  tier: 1 | 2 | 3 | 4;
  category: string;
  nodeSize: "large" | "medium";
  icon: string;
  xpRequired: number;
  contentMarkdown: string;
  practicePrompt: string;
  practices: Practice[];
  resources: Resource[];
  prerequisiteIds: string[];
  position: { x: number; y: number };
}

export interface Practice {
  id: string;
  title: string;
  type: "ceremony" | "micro";
  difficulty: "starter" | "intermediate" | "advanced";
  timeEstimate: string;
  context: string;
  steps: string[];
  tips: string[];
  antiPatterns: string[];
  adaptations: string;
}

export interface Resource {
  title: string;
  type: "guide" | "article" | "video" | "book" | "tool";
  source: "in-app" | "external";
  contentMarkdown?: string;
  url?: string;
  author?: string;
  description: string;
}

export interface AssessmentQuestion {
  id: string;
  questionText: string;
  questionType: "multiple_choice" | "scale" | "scenario";
  options: { label: string; value: string; weight: number }[];
  category: string;
  order: number;
}

export interface UserProfile {
  name: string;
  introductionComplete: boolean;
  sessionStartedAt: Date;
}

export interface AssessmentResult {
  answers: Record<string, string>;
  scores: Record<string, number>;
  overallLevel: "novice" | "developing" | "proficient" | "advanced";
  completedAt: Date;
}

export interface NodeProgress {
  nodeId: string;
  status: "locked" | "available" | "in_progress" | "completed";
  xpEarned: number;
  startedAt: Date | null;
  completedAt: Date | null;
  notes: string;
}

export interface DailyLog {
  id: string;
  timestamp: Date;
  action: "completed_node" | "practiced" | "reviewed" | "reflected";
  nodeId: string | null;
  reflection: string | null;
  xpEarned: number;
}

export interface Streak {
  currentStreak: number;
  longestStreak: number;
  lastActiveDate: string | null;
  freezesAvailable: number;
  freezeUsedThisWeek: boolean;
}

export interface Recommendation {
  id: string;
  type: "practice" | "learn" | "reflect" | "milestone";
  title: string;
  description: string;
  nodeId: string | null;
  priority: number;
  dismissed: boolean;
  completedAt: Date | null;
}
