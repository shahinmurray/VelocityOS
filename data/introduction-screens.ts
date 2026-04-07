export interface IntroductionScreen {
  id: string;
  title: string;
  bodyMarkdown: string;
  illustrationHint?: string;
}

export const INTRODUCTION_SCREENS: IntroductionScreen[] = [
  {
    id: "world-changed",
    title: "The World Has Changed",
    bodyMarkdown:
      "The environment most teams operate in today is volatile, uncertain, complex, and ambiguous. Markets shift quickly, customer behavior changes fast, and assumptions expire earlier than expected.\n\nThirty years ago, many organizations could rely on long planning cycles and stable conditions. Today, teams need shorter learning loops to stay relevant.\n\nYour context has changed. Your operating model needs to change with it.",
    illustrationHint: "vuca quadrants with soft motion"
  },
  {
    id: "practices-origin",
    title: "Where Our Practices Come From",
    bodyMarkdown:
      "Many management defaults were built in industrial-era systems: annual planning, detailed upfront specs, functional silos, and manager-as-controller structures.\n\nThink Frederick Taylor, Henry Gantt, and assembly-line optimization. These approaches made sense when work was predictable, repeatable, and physical.\n\nThey were built for efficiency in stable systems, not discovery in dynamic systems.",
    illustrationHint: "timeline from factory to digital work"
  },
  {
    id: "translation-problem",
    title: "The Translation Problem",
    bodyMarkdown:
      "Knowledge work is fundamentally different from manufacturing. Software, product strategy, and design are non-linear and discovery-driven.\n\nYou cannot fully specify the right answer upfront. Teams learn through collaboration, experimentation, and customer feedback.\n\nApplying manufacturing management to knowledge work is like using a road map to navigate the ocean.",
    illustrationHint: "map vs ocean metaphor"
  },
  {
    id: "better-way",
    title: "A Better Way",
    bodyMarkdown:
      "Business agility is the capability to sense change, respond quickly, and continuously improve. It depends on short feedback loops, empowered teams, and transparent outcomes.\n\nFrameworks like Scrum and Kanban are vehicles, not the destination. The destination is a team that can adapt with confidence.\n\nThis platform helps you build that capability one practical step at a time.",
    illustrationHint: "feedback loop diagram"
  },
  {
    id: "where-you-are",
    title: "Let's See Where You Are",
    bodyMarkdown:
      "Next, you will complete a short assessment to establish your current starting point.\n\nThere are no wrong answers. This is not a test. It helps personalize your learning path so your next actions are relevant and practical.",
    illustrationHint: "calm radar chart transition"
  }
];
