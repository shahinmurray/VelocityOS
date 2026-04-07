import type { Resource, SkillNode } from "@/types/domain";

const md = (...paras: string[]) => paras.join("\n\n");

function inAppResource(title: string, description: string, contentMarkdown: string): Resource {
  return { title, description, type: "article", source: "in-app", contentMarkdown };
}

function externalResource(title: string, description: string, type: Resource["type"], url: string, author?: string): Resource {
  return { title, description, type, source: "external", url, author };
}

const practice = (p: Omit<SkillNode["practices"][number], "id"> & { id?: string }) => ({
  id: p.id ?? `pr-${Math.random().toString(36).slice(2, 8)}`,
  title: p.title,
  type: p.type,
  difficulty: p.difficulty,
  timeEstimate: p.timeEstimate,
  context: p.context,
  steps: p.steps,
  tips: p.tips,
  antiPatterns: p.antiPatterns,
  adaptations: p.adaptations
});

type RawSkillNode = Omit<SkillNode, "nodeSize" | "icon">;

const RAW_NODES: RawSkillNode[] = [
  // ROOT
  {
    id: "agile-mindset",
    title: "The Agile Mindset",
    description: "A foundational mental model for adaptive knowledge work.",
    branch: "root",
    tier: 1,
    category: "foundational knowledge",
    xpRequired: 100,
    contentMarkdown: md(
      "VUCA isn’t just a buzzword; it’s the reality that assumptions expire. In volatile and ambiguous conditions, plans become hypotheses and outcomes become emergent.",
      "Agile as a capability means sensing, learning, and adapting faster than the environment changes. It’s less about ceremonies and more about replacing command-and-control with feedback, collaboration, and evidence."
    ),
    practicePrompt: "Run a 2-minute VUCA reflection with your team today.",
    practices: [
      practice({
        id: "agile-mindset-pr1",
        title: "2-minute VUCA Reflection",
        type: "micro",
        difficulty: "starter",
        timeEstimate: "2 minutes",
        context:
          "A micro-habit like this trains your team to notice uncertainty early. You’re not trying to predict perfectly; you’re practicing fast sense-making.",
        steps: [
          "Ask the team: “What assumption do we currently have that could break?”",
          "Have each person name one signal you can watch this week.",
          "Agree on one experiment that reduces uncertainty in a measurable way."
        ],
        tips: ["Keep it short. If it takes longer, pick fewer assumptions and focus on signals.", "Choose signals you can actually observe."]
          ,
        antiPatterns: ["Don’t turn it into a debate about who’s right.", "Avoid solutions before you identify the assumption and the signal."],
        adaptations:
          "For remote teams, collect answers in chat first, then review together. If the team is small, do it async and discuss once."
      })
    ],
    resources: [
      inAppResource(
        "Agility as capability (reference)",
        "A short guide to the mindset shift behind adaptive delivery.",
        md(
          "Agile capability begins when you treat plans as hypotheses rather than promises. That shift reduces fear: you can change course without blaming people.",
          "In knowledge work, discovery is normal. Teams learn by building small increments, inspecting evidence, and adjusting decisions quickly.",
          "When collaboration is strong and outcomes are visible, organizations can coordinate work without waiting for perfect certainty."
        )
      ),
      externalResource(
        "Agile Manifesto (official)",
        "Values and principles that guide adaptive delivery.",
        "guide",
        "https://agilemanifesto.org/",
        "Agile Manifesto"
      )
    ],
    prerequisiteIds: [],
    position: { x: 700, y: 820 }
  },

  // SCRUM BRANCH (left)
  {
    id: "scrum-overview",
    title: "Scrum Overview (roles, events, artifacts)",
    description: "Build a practical mental model of Scrum as a system.",
    branch: "scrum",
    tier: 1,
    category: "scrum mechanics",
    xpRequired: 100,
    contentMarkdown: md(
      "Scrum is a connected set of roles, events, and artifacts designed to create learning loops. The system exists to make progress visible and decisions evidence-based.",
      "When the pieces work together, teams can coordinate without heavy reporting: the Sprint Goal provides focus, the Increment provides evidence, and the events help inspect and adapt."
    ),
    practicePrompt: "Map your current workflow to Scrum and identify one missing feedback loop.",
    practices: [
      practice({
        id: "scrum-overview-pr1",
        title: "Map-to-Scrum Workshop (20 minutes)",
        type: "ceremony",
        difficulty: "starter",
        timeEstimate: "20 minutes",
        context:
          "This practice turns theory into a shared picture. You’ll quickly see where your team’s cadence supports learning—and where it accidentally creates delay.",
        steps: [
          "On a board, draw the Sprint Goal at the center.",
          "List your current roles (who makes decisions, who delivers, who facilitates).",
          "Place your events and artifacts on the timeline (planning, daily sync, review, retro).",
          "Mark one gap that prevents inspection (e.g., missing stakeholder feedback or unclear increment readiness).",
          "Write a single experiment to fix the gap in the next Sprint."
        ],
        tips: ["Use the names you already have (even if they differ from Scrum terminology).", "End with one experiment, not a list of fixes."],
        antiPatterns: ["Don’t compare yourself to an idealized textbook Scrum.", "Avoid blaming people—focus on system feedback loops."],
        adaptations:
          "For remote teams, use Miro/FigJam. Run the workshop with a recorded screen share if attendance is asynchronous."
      })
    ],
    resources: [
      inAppResource(
        "Scrum as a feedback system",
        "Understand how roles, events, and artifacts connect.",
        md(
          "Scrum is not just a schedule of meetings. It’s a set of commitments and artifacts that make assumptions testable at regular intervals.",
          "Roles exist to clarify decision rights and accountability. Events exist to provide inspection points where evidence can change the next decision.",
          "Artifacts exist to keep the team honest: they represent what the team plans, is building, and has learned."
        )
      ),
      externalResource(
        "Scrum Guide (official)",
        "Roles, events, artifacts, and the rules of the framework.",
        "guide",
        "https://www.scrumguides.org/",
        "Scrum Guides"
      )
    ],
    prerequisiteIds: ["agile-mindset"],
    position: { x: 300, y: 695 }
  },
  {
    id: "sprint-concept",
    title: "The Sprint (timeboxing concept)",
    description: "Use fixed cadence to protect focus and shorten learning cycles.",
    branch: "scrum",
    tier: 1,
    category: "scrum mechanics",
    xpRequired: 100,
    contentMarkdown: md(
      "A Sprint is a timebox that stabilizes learning. Stable cadence improves predictability for stakeholders because the team can inspect progress on a consistent rhythm.",
      "Timeboxing forces explicit trade-offs and exposes planning quality. If uncertainty remains, the correct response is to inspect and adapt—not quietly extend timelines."
    ),
    practicePrompt: "Confirm your sprint length supports learning speed and document one rule adjustment.",
    practices: [
      practice({
        id: "sprint-concept-pr1",
        title: "Sprint Cadence Check",
        type: "micro",
        difficulty: "starter",
        timeEstimate: "2 minutes",
        context:
          "Cadence is a design choice. This micro check helps you align sprint length with your ability to learn and deliver evidence.",
        steps: [
          "Ask: “What evidence do we get at the end of this Sprint?”",
          "Identify whether feedback arrives too late (or too early) for meaningful inspection.",
          "Pick one small rule to improve learning speed (e.g., earlier stakeholder review, tighter Definition of Done)."
        ],
        tips: ["If you can’t name the evidence, you likely don’t have a usable increment.", "Prefer small adjustments over a big change."],
        antiPatterns: ["Extending sprints to hide uncertainty.", "Confusing a longer sprint with a better plan."],
        adaptations:
          "For distributed teams, run a mid-sprint checkpoint if review access is delayed by time zones."
      })
    ],
    resources: [
      inAppResource(
        "Timeboxing & learning",
        "Why sprints exist and how to keep them useful.",
        md(
          "Timeboxing protects focus by limiting planning surface area. That constraint makes trade-offs visible sooner.",
          "Sprints are only valuable when outcomes are inspectable at the end. If the Increment isn’t ready for feedback, the timebox becomes theater.",
          "When learning is the goal, you can choose the right pace: short enough for evidence, long enough for meaningful progress."
        )
      ),
      externalResource(
        "Scrum: the idea of the Sprint",
        "An accessible explanation of Sprint timeboxes and outcomes.",
        "article",
        "https://www.scrum.org/resources/blog/scrum-guide-sprint",
        "Scrum.org"
      )
    ],
    prerequisiteIds: ["agile-mindset"],
    position: { x: 300, y: 765 }
  },

  // SCRUM TIER 2
  {
    id: "sprint-planning",
    title: "Sprint Planning (deep dive)",
    description: "Create realistic sprint plans anchored in a meaningful goal.",
    branch: "scrum",
    tier: 2,
    category: "scrum mechanics",
    xpRequired: 250,
    contentMarkdown: md(
      "Sprint Planning turns ambiguity into a shared intent: why we’re doing the Sprint, what we’ll try, and how we’ll approach it together.",
      "Good planning anticipates risks and preserves learning options. The output is a plan the team can update when evidence changes."
    ),
    practicePrompt: "Run a planning risk review step and capture two key assumptions.",
    practices: [
      practice({
        id: "sprint-planning-pr1",
        title: "Risk-First Sprint Planning",
        type: "ceremony",
        difficulty: "intermediate",
        timeEstimate: "45 minutes",
        context:
          "Most planning fails because teams plan scope without testing assumptions. This format forces the team to agree on the biggest uncertainties before committing.",
        steps: [
          "Set a 5-minute goal alignment: restate the Sprint Goal in plain language.",
          "List the top 3 assumptions that could break the plan (not the tasks).",
          "For each assumption, name one measurable signal you can observe within the Sprint.",
          "Slice scope so the team can learn from early evidence (avoid big tasks with late feedback).",
          "End with: “If signal X appears, we will change scope in Y way.”"
        ],
        tips: ["Assumptions should be testable, not opinions.", "Timebox the “what could go wrong” section so it doesn’t become fear."],
        antiPatterns: ["Turning risk review into a blame session.", "Planning as if evidence won’t arrive."],
        adaptations:
          "Remote teams can do assumption mapping in a shared doc, then vote asynchronously before the synchronous portion."
      })
    ],
    resources: [
      inAppResource(
        "Planning with hypotheses",
        "How to treat sprint plans as testable bets.",
        md(
          "A sprint plan is valuable when it creates learning opportunities. You should be able to point to what evidence will arrive and what decisions will change.",
          "Capacity awareness prevents accidental overload. It also protects team sustainability, which increases the probability of delivering usable increments.",
          "When you decide how to adapt if key signals appear, you reduce late panic and improve trust."
        )
      ),
      externalResource(
        "Sprint planning patterns",
        "Guidance on making planning collaborative and evidence-based.",
        "article",
        "https://www.mountaingoatsoftware.com/blog/sprint-planning",
        "Mike Cohn"
      )
    ],
    prerequisiteIds: ["sprint-concept"],
    position: { x: 300, y: 570 }
  },
  {
    id: "daily-scrum",
    title: "Daily Scrum (purpose & anti-patterns)",
    description: "Re-plan for the next 24 hours using evidence, not reporting.",
    branch: "scrum",
    tier: 2,
    category: "scrum mechanics",
    xpRequired: 250,
    contentMarkdown: md(
      "Daily Scrum is for inspection and adaptation toward the Sprint Goal. It helps the team adjust the next day’s plan based on what’s true right now.",
      "When it becomes status reporting, it wastes attention and hides risks. The key is focus: one board, one goal, and decisions about obstacles and next steps."
    ),
    practicePrompt: "Run Daily Scrum around one board and one Sprint Goal, then note what changed.",
    practices: [
      practice({
        id: "daily-scrum-pr1",
        title: "Daily Scrum: Board-First Replan",
        type: "ceremony",
        difficulty: "starter",
        timeEstimate: "10 minutes",
        context:
          "This practice helps the Daily Scrum do actual work. You’ll align on evidence visible on the board and adjust the plan for the next 24 hours.",
        steps: [
          "Put the board in view (digital or physical) and keep the Sprint Goal visible.",
          "Ask: “What changed since yesterday that affects our Sprint Goal?”",
          "Identify the top 1-2 impediments blocking progress.",
          "Have the team state one concrete adjustment for today (not a status report)."
        ],
        tips: ["Let the board do the reporting—people speak only to highlight what matters.", "If discussion starts, assign an owner and schedule follow-up."],
        antiPatterns: ["Turn-by-turn reporting.", "Problem-solving everything live with no owners."],
        adaptations:
          "Remote-friendly: start with a shared screen of the board and use quick reactions for decisions."
      })
    ],
    resources: [
      inAppResource(
        "Avoiding Daily Scrum traps",
        "How to keep the event focused and useful.",
        md(
          "A useful Daily Scrum produces decisions about the next day, not a meeting transcript. The board should reveal the reality, so you can adjust quickly.",
          "The event should not create a hierarchy of micromanagement. If leaders want updates, provide a lightweight signal separately.",
          "When impediments are named, assign ownership and remove them quickly so the next day’s plan is credible."
        )
      ),
      externalResource(
        "Daily Scrum in practice",
        "Practical explanation of Daily Scrum purpose and anti-patterns.",
        "article",
        "https://www.scrum.org/resources/blog/daily-scrum",
        "Scrum.org"
      )
    ],
    prerequisiteIds: ["scrum-overview"],
    position: { x: 300, y: 600 }
  },
  {
    id: "sprint-review",
    title: "Sprint Review & Stakeholders",
    description: "Use review as a collaborative product conversation.",
    branch: "scrum",
    tier: 2,
    category: "scrum mechanics",
    xpRequired: 250,
    contentMarkdown: md(
      "Sprint Review is the inspect step for the Increment. Stakeholders and the team discuss what happened, what’s learned, and what decisions should change next.",
      "A good review produces updated backlog direction. If it becomes a one-way demo, learning shrinks and feedback arrives too late."
    ),
    practicePrompt: "Invite one new stakeholder and capture one concrete backlog adjustment.",
    practices: [
      practice({
        id: "sprint-review-pr1",
        title: "Review: Hypotheses to Decisions",
        type: "ceremony",
        difficulty: "intermediate",
        timeEstimate: "60 minutes",
        context:
          "This practice makes Sprint Review output explicit: teams connect what they built to what they hypothesized and decide what to do next.",
        steps: [
          "Start with the Sprint Goal and the value hypothesis it represents.",
          "Walk through only evidence: what worked, what didn’t, and what changed in the market/user context.",
          "Facilitate stakeholder questions that lead to trade-off decisions (not applause).",
          "Close by writing the top 3 backlog adjustments and assigning decision owners."
        ],
        tips: ["Keep artifacts visible so the conversation stays grounded.", "Ask stakeholders what evidence they needed but didn’t get."],
        antiPatterns: ["Treating review as a demo for internal satisfaction.", "Leaving backlog changes implicit."],
        adaptations:
          "Remote teams can run review as a walkthrough with a live backlog doc for capturing decisions in real time."
      })
    ],
    resources: [
      inAppResource(
        "Making review decision-based",
        "Turn Increment inspection into backlog learning.",
        md(
          "A Sprint Review works best when it’s centered on outcomes and evidence. The team explains what they learned, not only what they built.",
          "Stakeholders are part of the learning loop. Their questions should influence next decisions—especially ordering and priorities.",
          "Closing the loop by committing to backlog adjustments increases trust and helps teams learn faster."
        )
      ),
      externalResource(
        "Sprint Review guidance",
        "How to run an effective Sprint Review with stakeholders.",
        "guide",
        "https://www.atlassian.com/agile/scrum/sprint-review",
        "Atlassian"
      )
    ],
    prerequisiteIds: ["scrum-overview"],
    position: { x: 300, y: 600 }
  },
  {
    id: "retrospectives",
    title: "Retrospectives (formats & facilitation)",
    description: "Turn reflection into focused system improvements.",
    branch: "scrum",
    tier: 2,
    category: "continuous improvement",
    xpRequired: 250,
    contentMarkdown: md(
      "Retrospectives help the team inspect how collaboration and systems produced results. They create a safe space for evidence-driven learning.",
      "Effective retrospectives do not stop at insight. They produce a small number of time-bound actions and verify whether those actions changed outcomes later."
    ),
    practicePrompt: "Run a Start/Stop/Continue retro and commit to 1-2 actions within 48 hours.",
    practices: [
      practice({
        id: "retrospectives-pr1",
        title: "Start/Stop/Continue Retro",
        type: "ceremony",
        difficulty: "starter",
        timeEstimate: "30 minutes",
        context:
          "This format is simple and team-friendly. It helps people surface what’s working, what isn’t, and what to try next without turning the session into blame.",
        steps: [
          "Timebox the session (30 minutes) and invite the full team.",
          "Create three columns: Start, Stop, Continue.",
          "Silent brainstorm: each person writes 2-3 sticky notes per column.",
          "Group similar items and run a dot vote to pick the top themes.",
          "Choose 1-2 actions, assign an owner, and set a follow-up check date.",
          "Close with one appreciation from the team."
        ],
        tips: ["As facilitator, speak last.", "Write action items so they’re visible where the work actually happens."],
        antiPatterns: ["Generating many actions with no follow-through.", "Turning discussion into personal blame."],
        adaptations:
          "Remote: use Miro/FigJam. If trust is still building, start with anonymous notes."
      })
    ],
    resources: [
      inAppResource(
        "Retrospectives that create change",
        "A practical guide to turning reflection into measurable improvement.",
        md(
          "A retro is only valuable if it changes behavior. Choose actions that are testable and small enough to try soon.",
          "The facilitator’s job is to protect psychological safety and to keep the conversation focused on the system, not individuals.",
          "Verification matters: check whether the action actually improved the outcome in a later session."
        )
      ),
      externalResource(
        "Retrospectives formats",
        "Options for running retros effectively (including Start/Stop/Continue).",
        "guide",
        "https://www.atlassian.com/agile/project-management/retrospective",
        "Atlassian"
      )
    ],
    prerequisiteIds: ["sprint-concept"],
    position: { x: 300, y: 630 }
  },

  // SCRUM TIER 3
  {
    id: "advanced-facilitation",
    title: "Advanced Facilitation Techniques",
    description: "Design sessions that produce better decisions quickly.",
    branch: "scrum",
    tier: 3,
    category: "team dynamics",
    xpRequired: 500,
    contentMarkdown: md(
      "Advanced facilitation uses structure to improve participation and decision quality under uncertainty.",
      "The facilitator guides process with neutrality: they don’t own the outcome, but they create conditions for collective intelligence to emerge."
    ),
    practicePrompt: "Facilitate one divergence/convergence session and capture feedback on decision quality.",
    practices: [
      practice({
        id: "advanced-facilitation-pr1",
        title: "Diverge → Converge Decision Sprint",
        type: "ceremony",
        difficulty: "intermediate",
        timeEstimate: "45 minutes",
        context:
          "This pattern prevents premature convergence. You’ll explicitly separate idea generation from evaluation so decisions become higher-quality and less political.",
        steps: [
          "Timebox divergence (10–15 minutes) where everyone generates ideas independently (silent writing).",
          "Cluster ideas without debating them (grouping only).",
          "Converge with a criterion-based vote (one set of criteria agreed upfront).",
          "Document the decision and assign owners for next steps."
        ],
        tips: ["Write criteria first (e.g., feasibility, value, risk).", "Use timeboxes to keep energy and focus."],
        antiPatterns: ["Letting discussion collapse into debate too early.", "Voting before the team shares a common understanding."],
        adaptations:
          "Remote: use a shared doc or board. For async teams, divergence can be done ahead of time, then converge live."
      })
    ],
    resources: [
      inAppResource(
        "Facilitation for collective intelligence",
        "How to structure participation to reduce ambiguity and conflict.",
        md(
          "When people don’t share assumptions, decisions become social rather than evidence-based. Facilitation creates a shared frame so evaluation can be constructive.",
          "Separation of divergence and convergence reduces cognitive bias. It also helps quieter voices contribute during idea generation.",
          "Neutral process does not mean neutral content. You still guide toward explicit criteria and measurable outcomes."
        )
      ),
      externalResource(
        "Liberating Structures (starter list)",
        "A set of lightweight facilitation patterns you can try immediately.",
        "tool",
        "https://www.liberatingstructures.com/",
        "Liberating Structures"
      )
    ],
    prerequisiteIds: ["retrospectives"],
    position: { x: 300, y: 420 }
  },
  {
    id: "release-forecasting",
    title: "Release Planning & Forecasting",
    description: "Forecast probabilistically instead of committing to false certainty.",
    branch: "scrum",
    tier: 3,
    category: "practical application",
    xpRequired: 500,
    contentMarkdown: md(
      "Release planning is a conversation about uncertainty. Forecasting becomes useful when it communicates ranges and updates as evidence changes.",
      "Teams earn trust by being transparent about confidence. Forecasts should be based on throughput and bottlenecks, not optimism."
    ),
    practicePrompt: "Build a simple forecast range using throughput and a current queue snapshot.",
    practices: [
      practice({
        id: "release-forecasting-pr1",
        title: "Range Forecast in 30 minutes",
        type: "ceremony",
        difficulty: "starter",
        timeEstimate: "30 minutes",
        context:
          "This practice gives your stakeholders a credible way to plan without pretending certainty exists. It’s a foundation for better conversations and earlier risk discovery.",
        steps: [
          "Pick one metric that reflects throughput (e.g., tickets completed per week).",
          "Estimate how much work is currently in progress and in queue.",
          "Use historical averages to compute an expected range (best/likely/worst).",
          "Review dependencies that could shift the range and update confidence.",
          "Agree on what signals would force an update (and who owns updating it)."
        ],
        tips: ["Prefer simple ranges over precise dates.", "Make assumptions visible and change them when evidence arrives."],
        antiPatterns: ["Publishing a single date without confidence.", "Updating only at sprint boundaries when the world changed earlier."],
        adaptations:
          "If you don’t have historical metrics, approximate with 3–4 recent observations. As you gather data, improve the model."
      })
    ],
    resources: [
      inAppResource(
        "Forecasting with transparency",
        "How to communicate ranges and update confidence.",
        md(
          "Forecasting is about reducing surprise, not predicting perfectly. You communicate what you know and what would change that belief.",
          "Throughput-based views account for queueing and bottlenecks. Confidence rises as more evidence accumulates.",
          "When stakeholders understand the logic, range forecasts improve collaboration rather than create fear."
        )
      ),
      externalResource(
        "Forecasting & flow concepts",
        "A readable overview of throughput and delivery forecasting.",
        "article",
        "https://www.matthewvella.com/forecasting/",
        "—"
      )
    ],
    prerequisiteIds: ["sprint-review"],
    position: { x: 300, y: 480 }
  },
  {
    id: "scaling-agile",
    title: "Scaling Agile (SAFe, LeSS, Nexus overview)",
    description: "Evaluate scaling approaches based on context and constraints.",
    branch: "scrum",
    tier: 4,
    category: "practical application",
    xpRequired: 1000,
    contentMarkdown: md(
      "Scaling frameworks coordinate many teams, but they also introduce governance complexity. SAFe, LeSS, and Nexus share goals but differ in how they structure decisions.",
      "Treat frameworks as toolkits. Start from your coordination bottlenecks and choose only the practices that improve learning speed and reduce delay."
    ),
    practicePrompt: "Compare your coordination pain points against SAFe, LeSS, and Nexus patterns.",
    practices: [
      practice({
        id: "scaling-agile-pr1",
        title: "Framework Fit Review",
        type: "ceremony",
        difficulty: "advanced",
        timeEstimate: "90 minutes",
        context:
          "This practice turns vague “scaling” discussions into a decision grounded in constraints. You’ll align stakeholders on what problem you’re solving before picking patterns.",
        steps: [
          "Write the coordination problem (one sentence) and identify the value stream involved.",
          "List the top 3 symptoms (e.g., slow integration, late stakeholder feedback).",
          "For each framework (SAFe, LeSS, Nexus), identify one practice that directly addresses each symptom.",
          "Choose 1–2 practices to pilot and define how you’ll measure improvement.",
          "Document what you will NOT change in the pilot to reduce scope creep."
        ],
        tips: ["Pilot the smallest set of practices that solve the bottleneck.", "Define success as learning speed and outcome quality."],
        antiPatterns: ["Adopting a framework “because it’s what others do”.", "Changing team structure without changing feedback loops."],
        adaptations:
          "For remote orgs, run this as a facilitated workshop with shared templates. If time is limited, do a written review first, then converge live."
      })
    ],
    resources: [
      inAppResource(
        "Scaling as coordination design",
        "A reference for choosing scaling patterns based on evidence.",
        md(
          "Scaling is coordination: aligning many teams around shared outcomes and reducing integration risk.",
          "Frameworks offer structures (planning cadences, backlog coordination, roles) but each adds overhead. Your goal is to add only what improves learning and delivery.",
          "A good scaling pilot is measurable: it reduces lead time, increases predictability, and improves stakeholder feedback timeliness."
        )
      ),
      externalResource(
        "SAFe / LeSS / Nexus intro material",
        "Entry points into major scaling approaches.",
        "guide",
        "https://less.works/",
        "LeSS"
      )
    ],
    prerequisiteIds: ["advanced-facilitation", "release-forecasting"],
    position: { x: 300, y: 270 }
  },

  // ROLES BRANCH (center)
  {
    id: "product-owner",
    title: "The Product Owner Role",
    description: "Clarify value ownership and backlog ordering decisions.",
    branch: "roles",
    tier: 1,
    category: "team dynamics",
    xpRequired: 100,
    contentMarkdown: md(
      "The Product Owner is accountable for maximizing value by ordering the Product Backlog. The role connects customer needs to delivery decisions.",
      "Effective Product Ownership is transparent: goals, trade-offs, and the rationale behind ordering are shared so the team can learn and adapt."
    ),
    practicePrompt: "Draft a one-sentence product goal and reorder the top five backlog items.",
    practices: [
      practice({
        id: "po-pr1",
        title: "Goal-Driven Backlog Ordering",
        type: "micro",
        difficulty: "starter",
        timeEstimate: "15 minutes",
        context:
          "When ordering aligns to goals, the team can decide with less ambiguity. This micro-habit makes value visible and reduces debate about priorities.",
        steps: [
          "Write your product goal in one sentence.",
          "Review the top five backlog items and label which are improving the goal most directly.",
          "Move one item up or down and explain the decision rationale in plain language.",
          "Ask for one stakeholder confirmation question (to improve shared understanding)."
        ],
        tips: ["If you can’t explain why an item is important, it’s probably unclear.", "Prefer smaller items that test value quickly."],
        antiPatterns: ["Treating ordering as a personal preference.", "Over-optimizing for what’s easiest to deliver."],
        adaptations:
          "Remote teams can do this asynchronously in a shared backlog doc; use one short review call to finalize ordering."
      })
    ],
    resources: [
      inAppResource(
        "Value ordering & transparency",
        "A guide to value ownership and effective backlogs.",
        md(
          "Backlog ordering is a decision about value and uncertainty. The Product Owner connects strategy and learning by making clear what outcomes matter next.",
          "Transparency reduces coordination drag: the team knows why work is prioritized, which improves collaboration quality.",
          "Ordering is iterative. As new evidence arrives, the backlog should change without shame or delay."
        )
      ),
      externalResource(
        "Product Ownership basics",
        "Core responsibilities of the Product Owner role.",
        "guide",
        "https://www.scrum.org/resources/scrum-product-owner",
        "Scrum.org"
      )
    ],
    prerequisiteIds: ["agile-mindset"],
    position: { x: 700, y: 685 }
  },
  {
    id: "scrum-master",
    title: "The Scrum Master Role",
    description: "Enable empirical learning and remove impediments.",
    branch: "roles",
    tier: 1,
    category: "team dynamics",
    xpRequired: 100,
    contentMarkdown: md(
      "The Scrum Master coaches the team and organization on Scrum and helps remove impediments that prevent learning and delivery.",
      "They act as an improvement catalyst: strengthening clarity, trust, and feedback loops rather than collecting status."
    ),
    practicePrompt: "Facilitate impediment mapping and assign owners for blockers.",
    practices: [
      practice({
        id: "sm-pr1",
        title: "Impediment Map & Owner",
        type: "ceremony",
        difficulty: "starter",
        timeEstimate: "20 minutes",
        context:
          "Impediments linger when no one owns them or when the problem is vague. This practice turns blockers into measurable removal work.",
        steps: [
          "List current impediments. Keep each item specific (who/what/why).",
          "For each impediment, decide whether it blocks learning, delivery, or coordination.",
          "Assign one owner and a removal definition (how you’ll know it’s gone).",
          "Schedule a quick check-in date and document it visibly."
        ],
        tips: ["Owners should commit publicly.", "If you can’t define removal, the impediment is still too vague."],
        antiPatterns: ["Collecting blockers without action.", "Blaming teams rather than fixing system constraints."],
        adaptations:
          "Remote teams can use a shared blocker board. Keep updates lightweight: a single status change per impediment."
      })
    ],
    resources: [
      inAppResource(
        "Scrum Master as system coach",
        "How to focus on learning, not reporting.",
        md(
          "Impediments are often constraints: unclear decision rights, weak feedback loops, or dependencies that arrive late.",
          "A Scrum Master strengthens the system so the team can learn faster. That includes coaching practices and advocating for clarity.",
          "The goal isn’t fewer meetings; it’s a stronger cadence of inspect-and-adapt with visible outcomes."
        )
      ),
      externalResource(
        "Scrum Master learning",
        "Practical guidance on Scrum Master responsibilities.",
        "article",
        "https://www.mountaingoatsoftware.com/blog/scrum-master",
        "Mike Cohn"
      )
    ],
    prerequisiteIds: ["agile-mindset"],
    position: { x: 700, y: 730 }
  },
  {
    id: "development-team",
    title: "The Development Team",
    description: "Adopt shared accountability for delivering a usable Increment.",
    branch: "roles",
    tier: 1,
    category: "team dynamics",
    xpRequired: 100,
    contentMarkdown: md(
      "The Development Team is collectively accountable for creating a usable Increment. Cross-functional collaboration reduces handoffs and shortens feedback loops.",
      "Shared ownership means the team manages trade-offs daily and co-creates quality—not local utilization."
    ),
    practicePrompt: "Review handoffs and agree one change that increases shared ownership this Sprint.",
    practices: [
      practice({
        id: "dev-team-pr1",
        title: "Handoff Reduction Sprint",
        type: "ceremony",
        difficulty: "starter",
        timeEstimate: "25 minutes",
        context:
          "Handoffs create queueing delay and reduce learning speed. This practice identifies one handoff causing the most friction and defines a small experiment to reduce it.",
        steps: [
          "List 2–3 handoffs in your workflow (e.g., analyst to dev, dev to QA).",
          "Pick the worst one by impact on time-to-feedback.",
          "Define the simplest way to collaborate earlier (pairing, shared definition, or “ready” criteria).",
          "Try the change for one week and review in the next retro."
        ],
        tips: ["Measure with lead time or cycle time, not opinions.", "Keep the experiment small enough to run immediately."],
        antiPatterns: ["Rebranding handoffs without changing policies.", "Delaying collaboration until late QA."],
        adaptations:
          "Remote teams can use shared checklists and short pairing sessions on the first 30–60 minutes of a work item."
      })
    ],
    resources: [
      inAppResource(
        "Shared accountability & quality",
        "How teams co-own outcomes and reduce local optimization.",
        md(
          "Shared accountability means the team owns both building and verifying. Quality is built in, not inspected at the end.",
          "When collaboration is early, discovery happens sooner and rework decreases.",
          "Teams improve by examining evidence from real work and adjusting how they coordinate and deliver."
        )
      ),
      externalResource(
        "Team effectiveness (Scrum)",
        "Understanding how development teams create increments.",
        "guide",
        "https://www.scrumguides.org/scrum-guide.html#developers",
        "Scrum Guides"
      )
    ],
    prerequisiteIds: ["agile-mindset"],
    position: { x: 700, y: 775 }
  },

  // ROLES TIER 2
  {
    id: "team-working-agreements",
    title: "Team Working Agreements",
    description: "Make collaboration norms explicit and reviewable.",
    branch: "roles",
    tier: 2,
    category: "team dynamics",
    xpRequired: 250,
    contentMarkdown: md(
      "Working agreements define how the team communicates, decides, and resolves conflict. Explicit norms reduce friction and strengthen trust.",
      "The agreements should be co-created, visible, and revisited. When they are lived, psychological safety and accountability increase together."
    ),
    practicePrompt: "Draft three team agreements for response time, decision-making, and meeting etiquette.",
    practices: [
      practice({
        id: "twa-pr1",
        title: "3 Working Agreements Sprint",
        type: "ceremony",
        difficulty: "starter",
        timeEstimate: "35 minutes",
        context:
          "A small set of clear agreements reduces ambiguity. It gives people shared expectations, so decisions and conflict resolution are faster.",
        steps: [
          "Collect friction examples: ask each person for one moment that felt confusing or slow.",
          "Choose three themes to address (e.g., response time, decisions, meetings).",
          "Write an agreement in “When X happens, we do Y” form.",
          "Assign owners for keeping the agreements alive (review in retro).",
          "Publish the agreements where the team can see them."
        ],
        tips: ["Use observable behavior, not vague intentions.", "Keep it small: three agreements are easier to follow."],
        antiPatterns: ["Writing agreements that no one can enforce.", "Confusing agreements with bureaucracy."],
        adaptations:
          "Remote teams can create agreements in a doc and use emoji-based reactions for quick alignment on tricky cases."
      })
    ],
    resources: [
      inAppResource(
        "Working agreements that last",
        "A reference for creating norms people actually follow.",
        md(
          "Agreements fail when they’re abstract. Make them behavioral and tied to a recurring situation the team experiences.",
          "A good agreement has a review mechanism. Revisiting in retros helps adjust them as your context changes.",
          "Norms support psychological safety: the team knows how to ask for help, raise risks, and resolve disagreements."
        )
      ),
      externalResource(
        "Team agreements at a glance",
        "A readable approach to creating team communication norms.",
        "article",
        "https://www.atlassian.com/team-playbook/plays/team-operating-agreement",
        "Atlassian"
      )
    ],
    prerequisiteIds: ["scrum-master"],
    position: { x: 700, y: 585 }
  },
  {
    id: "backlog-refinement",
    title: "Backlog Refinement Practices",
    description: "Keep future work clear, small, and outcome-aligned.",
    branch: "roles",
    tier: 2,
    category: "practical application",
    xpRequired: 250,
    contentMarkdown: md(
      "Refinement is continuous preparation. It reduces ambiguity before work becomes urgent and expensive to change.",
      "Good refinement preserves optionality while clarifying value, risk, and acceptance criteria."
    ),
    practicePrompt: "Split one oversized item into two vertical slices with explicit acceptance outcomes.",
    practices: [
      practice({
        id: "backlog-refinement-pr1",
        title: "Slice & Clarify Session",
        type: "ceremony",
        difficulty: "starter",
        timeEstimate: "45 minutes",
        context:
          "This practice reduces planning churn by improving clarity early. You’ll focus on what’s acceptable and what evidence will confirm value.",
        steps: [
          "Pick one large backlog item and write its current success criteria.",
          "Split it into two slices that each deliver meaningful user value.",
          "Define acceptance criteria for the smallest slice using observable outcomes.",
          "Identify one key assumption and propose how you’ll test it soon."
        ],
        tips: ["Slices should be thin and testable.", "Acceptance criteria should be understandable by the team without guessing."],
        antiPatterns: ["Refining into exhaustive specifications.", "Defining acceptance criteria that can’t be verified."],
        adaptations:
          "Remote teams can do slicing in a shared ticket template and align via short async review comments."
      })
    ],
    resources: [
      inAppResource(
        "Refinement without over-specifying",
        "How to prepare work while keeping discovery alive.",
        md(
          "Refinement is a process of discovery, not a one-time documentation sprint. The goal is to clarify what matters next.",
          "Teams reduce risk by splitting work into increments that can be validated quickly.",
          "When you refine with evidence in mind, planning becomes a conversation about hypotheses."
        )
      ),
      externalResource(
        "Backlog refinement overview",
        "Guidance on refinement and keeping work small and ready.",
        "article",
        "https://www.atlassian.com/agile/project-management/backlog",
        "Atlassian"
      )
    ],
    prerequisiteIds: ["product-owner"],
    position: { x: 700, y: 610 }
  },
  {
    id: "definition-of-done",
    title: "Definition of Done & Quality",
    description: "Create shared quality boundaries for reliable increments.",
    branch: "roles",
    tier: 2,
    category: "continuous improvement",
    xpRequired: 250,
    contentMarkdown: md(
      "Definition of Done (DoD) defines the quality criteria every increment must meet. It reduces hidden work and improves predictability.",
      "Done should be releasable and verifiable. As capability grows, DoD evolves to include better testing, security, and learnability."
    ),
    practicePrompt: "Audit your DoD and add one criterion that prevents recurring defects.",
    practices: [
      practice({
        id: "dod-pr1",
        title: "DoD Audit & One Improvement",
        type: "ceremony",
        difficulty: "starter",
        timeEstimate: "30 minutes",
        context:
          "Quality issues often repeat because the team’s standards are unclear or incomplete. This practice adds a single, specific DoD improvement rooted in evidence.",
        steps: [
          "Pick one recurring quality issue and review how it slipped past your DoD.",
          "Rewrite the missing criterion as a testable requirement.",
          "Add it to DoD and agree when it becomes effective.",
          "Define how you’ll verify the criterion next Sprint."
        ],
        tips: ["Criteria should be observable and verifiable.", "Make the improvement small enough to apply immediately."],
        antiPatterns: ["Adding criteria without verifying.", "Using DoD to create busywork rather than reliable outcomes."],
        adaptations:
          "If you’re constrained by tooling, start with process criteria (e.g., review checklist) and evolve toward automation later."
      })
    ],
    resources: [
      inAppResource(
        "DoD as a learning boundary",
        "A guide to improving quality without slowing delivery.",
        md(
          "DoD is a system boundary: it makes quality expectations explicit so decisions become easier and rework decreases.",
          "A good DoD is not static. It’s adjusted as you learn which checks prevent defects and protect user outcomes.",
          "When DoD is clear, the team can focus on finished value rather than partial progress."
        )
      ),
      externalResource(
        "Definition of Done explanations",
        "Quality boundaries and how to evolve them.",
        "article",
        "https://www.mountaingoatsoftware.com/blog/definition-of-done",
        "Mike Cohn"
      )
    ],
    prerequisiteIds: ["development-team"],
    position: { x: 700, y: 635 }
  },

  {
    id: "agile-estimating-planning",
    title: "Agile Estimating & Planning",
    description: "Right-size estimates and plans to support learning and flow, not false precision.",
    branch: "roles",
    tier: 2,
    category: "practical application",
    xpRequired: 300,
    contentMarkdown: md(
      "Traditional estimation aims for accuracy; agile estimation aims for shared understanding and decision-making. The goal is not to predict perfectly but to plan just enough to act, learn, and re-plan.",
      "Techniques like relative sizing, story points, and probabilistic forecasting help teams make better trade-offs without the illusion of certainty. Planning becomes a continuous activity, not a one-time event.",
      "When estimation serves conversation—not commitment theater—teams align faster and deliver more reliably."
    ),
    practicePrompt: "Run a relative estimation session using T-shirt sizes for 5 backlog items and discuss what you learned.",
    practices: [
      practice({
        id: "estimating-pr1",
        title: "Relative Estimation Workshop",
        type: "ceremony",
        difficulty: "starter",
        timeEstimate: "30 minutes",
        context:
          "Relative estimation focuses on comparing items rather than predicting absolute effort. This reduces debate and surfaces hidden complexity faster.",
        steps: [
          "Select 5–8 upcoming backlog items the team is familiar with.",
          "Use T-shirt sizes (XS, S, M, L, XL) or a Fibonacci-like scale to size each item relative to the others.",
          "For any item where opinions diverge by more than two sizes, discuss: what assumptions differ?",
          "Capture one key learning or risk that the estimation conversation surfaced.",
          "Decide how you'll use the estimates (e.g., Sprint capacity, release forecasting)."
        ],
        tips: ["Focus on the conversation, not the number.", "Time-box each item to 3 minutes max.", "Use a reference story as an anchor."],
        antiPatterns: ["Converting relative estimates to hours or days.", "Treating estimates as commitments or performance measures.", "Spending more time estimating than building."],
        adaptations:
          "Remote: use anonymous voting tools (e.g., Planning Poker apps) to reduce anchoring bias. Async: have team members estimate independently, then discuss outliers in a short sync."
      }),
      practice({
        id: "estimating-pr2",
        title: "Rolling-Wave Planning Check",
        type: "micro",
        difficulty: "intermediate",
        timeEstimate: "20 minutes",
        context:
          "Rolling-wave planning acknowledges that near-term work is better understood than distant work. This micro-practice inspects your planning horizon.",
        steps: [
          "Review your current plan or roadmap: how far out are commitments detailed?",
          "Label items as 'high confidence' (next 1–2 Sprints), 'medium confidence' (3–4 Sprints), or 'low confidence' (beyond).",
          "For any low-confidence item treated as a commitment, flag it and agree how to reduce uncertainty before it enters a Sprint.",
          "Define one action to shorten the feedback loop on the riskiest item."
        ],
        tips: ["Match planning detail to confidence level.", "Revisit planning horizons at every Sprint boundary."],
        antiPatterns: ["Planning everything in detail 6 months out.", "Refusing to plan at all in the name of 'agility'."],
        adaptations:
          "For leadership audiences, present the confidence bands visually to set healthy expectations about certainty."
      })
    ],
    resources: [
      inAppResource(
        "Estimation as conversation",
        "Why agile estimation focuses on alignment, not precision.",
        md(
          "Estimation works best when it triggers the right conversations: What don't we understand? Where is the risk? What can we defer?",
          "Relative sizing reduces anchoring effects and speeds up planning. Teams learn to calibrate over time using actual throughput data.",
          "When you combine lightweight estimation with empirical data (cycle time, throughput), forecasting becomes more honest and useful."
        )
      ),
      externalResource(
        "Agile Estimating and Planning",
        "The foundational book on right-sizing agile plans.",
        "book",
        "https://www.mountaingoatsoftware.com/books/agile-estimating-and-planning",
        "Mike Cohn"
      ),
      externalResource(
        "No Estimates movement",
        "An alternative perspective on when estimation adds value.",
        "article",
        "https://ronjeffries.com/xprog/articles/the-noestimates-movement/",
        "Ron Jeffries"
      )
    ],
    prerequisiteIds: ["product-owner", "scrum-master"],
    position: { x: 600, y: 950 }
  },

  // ROLES TIER 3
  {
    id: "product-strategy",
    title: "Product Strategy & Vision",
    description: "Connect delivery decisions to strategic outcomes.",
    branch: "roles",
    tier: 3,
    category: "practical application",
    xpRequired: 500,
    contentMarkdown: md(
      "Product strategy defines where to play, how to win, and what evidence validates progress. Vision provides directional coherence across Sprints.",
      "Agile execution without strategy can become locally efficient but business-fragile. Teams need clear outcomes and guardrails."
    ),
    practicePrompt: "Write a strategic hypothesis and link two backlog themes to it.",
    practices: [
      practice({
        id: "strategy-pr1",
        title: "Strategic Hypothesis Linking",
        type: "ceremony",
        difficulty: "intermediate",
        timeEstimate: "60 minutes",
        context:
          "This practice helps teams connect what they build to why it matters. You’ll turn strategy into actionable hypotheses that can be tested quickly.",
        steps: [
          "Write a hypothesis: if we do X, we expect Y because Z.",
          "Choose two backlog themes that test the hypothesis early.",
          "Define what evidence would confirm or challenge the hypothesis.",
          "Map which Sprint Reviews will expose that evidence."
        ],
        tips: ["Make Z (why) explicit; it becomes testable logic.", "Prefer evidence you can observe within 1–2 Sprints."],
        antiPatterns: ["Writing strategy that never influences ordering.", "Using vision as a slogan instead of a decision tool."],
        adaptations:
          "Remote teams can do this in a doc and review in a short workshop. For small teams, merge roles and shorten feedback loops."
      })
    ],
    resources: [
      inAppResource(
        "Strategy as testable evidence",
        "A reference for connecting vision to delivery decisions.",
        md(
          "Strategy becomes useful when it changes day-to-day decisions. Without that, delivery becomes local optimization.",
          "Hypotheses are how agile teams keep strategy learning-based. You can test and refine them with real outcomes.",
          "When evidence plans are explicit, stakeholders trust the process because updates are grounded in data."
        )
      ),
      externalResource(
        "Hypothesis-driven product",
        "A practical way to connect ideas to evidence.",
        "article",
        "https://martinfowler.com/articles/product-intro.html",
        "Martin Fowler"
      )
    ],
    prerequisiteIds: ["backlog-refinement"],
    position: { x: 700, y: 420 }
  },
  {
    id: "team-topologies",
    title: "Team Topologies & Flow",
    description: "Design team boundaries to optimize value stream flow.",
    branch: "roles",
    tier: 3,
    category: "team dynamics",
    xpRequired: 500,
    contentMarkdown: md(
      "Team Topologies helps you design boundaries and interaction modes to reduce coordination drag and improve flow.",
      "Better boundaries reduce cognitive overload and handoffs, which accelerates learning and delivery across the value stream."
    ),
    practicePrompt: "Map one value stream and identify avoidable handoffs created by team boundaries.",
    practices: [
      practice({
        id: "topologies-pr1",
        title: "Boundary Drag Map",
        type: "ceremony",
        difficulty: "intermediate",
        timeEstimate: "45 minutes",
        context:
          "Coordination bottlenecks are often caused by unclear ownership and heavy interaction modes. This practice surfaces where boundaries create unnecessary delay.",
        steps: [
          "Pick one value stream and list the steps end-to-end.",
          "Mark each team boundary and the interaction mode required (handoff, collaboration, etc.).",
          "Identify which boundary creates the biggest waiting or rework.",
          "Define one change to reduce drag (e.g., earlier collaboration, clearer interfaces).",
          "Choose one measurable outcome to inspect in the next retro."
        ],
        tips: ["Keep the map small and evidence-based.", "Favor changes that reduce wait time and rework."],
        antiPatterns: ["Restructuring without addressing feedback loops.", "Ignoring how interactions impact cognition."],
        adaptations:
          "Remote: run this as a whiteboard exercise and record a screenshot of the map for follow-up."
      })
    ],
    resources: [
      inAppResource(
        "Designing for flow at scale",
        "How boundaries and interaction modes affect delivery speed.",
        md(
          "Team boundaries are not just org charts; they influence how information and decisions flow.",
          "When interaction modes are mismatched to the work’s uncertainty, rework and waiting increase.",
          "You improve flow by making collaboration easier where it matters and clarifying ownership where it reduces ambiguity."
        )
      ),
      externalResource(
        "Team Topologies overview",
        "Learn key patterns for organizing teams around flow.",
        "article",
        "https://www.teamtopologies.com/",
        "Team Topologies"
      )
    ],
    prerequisiteIds: ["definition-of-done"],
    position: { x: 700, y: 480 }
  },

  // ROLES TIER 4
  {
    id: "agile-coaching-patterns",
    title: "Agile Coaching Patterns",
    description: "Apply coaching stances based on team maturity and context.",
    branch: "roles",
    tier: 4,
    category: "continuous improvement",
    xpRequired: 1000,
    contentMarkdown: md(
      "Agile coaching is adaptation in action. Coaches shift between teaching, mentoring, facilitation, and systemic coaching depending on maturity and constraints.",
      "Coaching patterns avoid one-size-fits-all interventions. They rely on observation, hypothesis-driven experiments, and reflective learning."
    ),
    practicePrompt: "Choose a coaching stance you overuse and practice a different one in your next session.",
    practices: [
      practice({
        id: "coaching-pr1",
        title: "Stance Swap Experiment",
        type: "ceremony",
        difficulty: "advanced",
        timeEstimate: "60 minutes",
        context:
          "Coaches often fall into familiar roles. This practice forces a deliberate stance change so learning can occur through different interactions.",
        steps: [
          "Identify your overused stance (e.g., teaching) and the downside you’ve seen.",
          "Pick a contrasting stance for the next session (e.g., facilitation).",
          "Run the session with a single intention: “create space for evidence and decision-making”.",
          "Collect feedback: what changed in participation and decision quality?",
          "Write one next improvement for your coaching approach."
        ],
        tips: ["Choose one measurable outcome for the session.", "Let the team do the work—your role is to guide process and learning."],
        antiPatterns: ["Switching stances randomly without a hypothesis.", "Taking over ownership instead of enabling autonomy."],
        adaptations:
          "Remote coaching: use structured agendas and short timed phases. If time zones limit participation, swap async divergence/convergence."
      })
    ],
    resources: [
      inAppResource(
        "Coaching as stance + evidence",
        "A reference for coaching patterns that improve teams.",
        md(
          "Coaching effectiveness increases when you match stance to the team’s needs and the work’s uncertainty.",
          "Patterns provide structure for neutrality: you can facilitate learning without becoming the owner of decisions.",
          "Reflection after sessions helps coaches improve their own hypotheses about what drives team capability."
        )
      ),
      externalResource(
        "Coaching in agile contexts",
        "Starter resources for coaching approaches.",
        "article",
        "https://www.scrum.org/resources/blog/agile-coaching",
        "Scrum.org"
      )
    ],
    prerequisiteIds: ["product-strategy", "team-topologies"],
    position: { x: 700, y: 270 }
  },

  // FLOW BRANCH (right)
  {
    id: "empiricism",
    title: "Empiricism (Transparency, Inspection, Adaptation)",
    description: "Use evidence loops to improve outcomes under uncertainty.",
    branch: "flow",
    tier: 1,
    category: "continuous improvement",
    xpRequired: 100,
    contentMarkdown: md(
      "Empiricism means making assumptions visible, inspecting outcomes frequently, and adapting based on evidence.",
      "Without transparency, inspection becomes opinion. Without adaptation, inspection becomes theater."
    ),
    practicePrompt: "Create an inspect-and-adapt slot and review one leading indicator with your team.",
    practices: [
      practice({
        id: "empiricism-pr1",
        title: "One Leading Indicator Review",
        type: "micro",
        difficulty: "starter",
        timeEstimate: "10 minutes",
        context:
          "This micro practice trains your team to look at evidence early. Leading indicators help you notice problems before outcomes degrade.",
        steps: [
          "Choose one leading indicator you can observe weekly (cycle time, WIP aging, test pass rate).",
          "Review the indicator and list what surprised you.",
          "Pick one small adaptation you can try within the next week."
        ],
        tips: ["Pick indicators linked to user outcomes, not vanity metrics.", "Document the adaptation so you can verify it later."],
        antiPatterns: ["Choosing indicators no one can influence.", "Only reviewing lagging metrics after damage is done."],
        adaptations:
          "Remote: review in a shared dashboard. If the team lacks data, start with a qualitative signal but keep it consistent."
      })
    ],
    resources: [
      inAppResource(
        "Empiricism in daily work",
        "A short guide to making inspection real.",
        md(
          "Empiricism operationalizes learning. Teams expose assumptions early and check them against observable outcomes.",
          "Inspection without adaptation wastes attention. The simplest adaptation is changing the next decision based on the evidence you saw.",
          "When transparency is strong, people can adjust quickly without fear."
        )
      ),
      externalResource(
        "Empiricism overview",
        "A practical way to think about evidence and learning loops.",
        "article",
        "https://www.scrum.org/resources/blog/empiricism",
        "Scrum.org"
      )
    ],
    prerequisiteIds: ["agile-mindset"],
    position: { x: 1100, y: 685 }
  },
  {
    id: "product-backlog",
    title: "The Product Backlog",
    description: "Treat backlog as an evolving value hypothesis.",
    branch: "flow",
    tier: 1,
    category: "practical application",
    xpRequired: 100,
    contentMarkdown: md(
      "The Product Backlog is a transparent, ordered list of what may improve the product. It evolves as evidence changes.",
      "Backlog ordering is a decision about value, risk, and learning leverage—not a one-time prediction."
    ),
    practicePrompt: "Reorder your top items using value, risk, and learning impact criteria.",
    practices: [
      practice({
        id: "pb-pr1",
        title: "Outcome-Based Reordering",
        type: "micro",
        difficulty: "starter",
        timeEstimate: "20 minutes",
        context:
          "This practice makes the backlog feel alive. You’ll reorder work based on outcomes and uncertainty reduction so learning is prioritized.",
        steps: [
          "List your top 10 backlog items and attach a short outcome label to each.",
          "For each item, state the biggest risk it addresses.",
          "Move the top items based on (value + risk reduction + learning speed).",
          "Write one sentence: why is the top item first?"
        ],
        tips: ["Use evidence you have today; update later.", "If priorities are contested, clarify trade-offs and signals."],
        antiPatterns: ["Ordering by team convenience.", "Leaving the backlog messy and unexamined."],
        adaptations:
          "Remote: use a spreadsheet or backlog tool with visible rationale fields."
      })
    ],
    resources: [
      inAppResource(
        "Backlogs as hypotheses",
        "A reference for evolving and refining backlog decisions.",
        md(
          "Backlog content should be ready enough to discuss but not fully specified upfront. You keep optionality while still improving clarity.",
          "When ordering is tied to outcomes and learning signals, teams can act without waiting for perfect information.",
          "Regular refinement prevents surprises and reduces rework."
        )
      ),
      externalResource(
        "Backlog ordering basics",
        "An overview of how to manage Product Backlogs.",
        "article",
        "https://www.atlassian.com/agile/project-management/product-backlog",
        "Atlassian"
      )
    ],
    prerequisiteIds: ["agile-mindset"],
    position: { x: 1100, y: 730 }
  },
  {
    id: "sprint-backlog-increment",
    title: "The Sprint Backlog & Increment",
    description: "Connect daily execution to a usable increment.",
    branch: "flow",
    tier: 1,
    category: "kanban & flow",
    xpRequired: 100,
    contentMarkdown: md(
      "The Sprint Backlog is the plan to achieve the Sprint Goal, and it should stay visible as understanding changes. The Increment is the integrated result that meets DoD.",
      "When “done” is truly releasable, you can inspect outcomes with stakeholders. That evidence makes next decisions better."
    ),
    practicePrompt: "Review your board and rewrite one item to make it clearer and testable.",
    practices: [
      practice({
        id: "sbi-pr1",
        title: "Increment Readiness Check",
        type: "micro",
        difficulty: "starter",
        timeEstimate: "10 minutes",
        context:
          "Increments are the evidence of learning. This micro-habit ensures the team can actually inspect outcomes by improving readiness and clarity.",
        steps: [
          "Pick the smallest next work item on your board.",
          "Check whether it clearly meets Definition of Done (what’s verifiable?).",
          "If not, rewrite acceptance criteria or split the item.",
          "Agree on one early check (demo/test/verification) within the Sprint."
        ],
        tips: ["Clarify readiness, not only tasks.", "Small increments reduce the time between hypothesis and evidence."],
        antiPatterns: ["Treating “done” as finished-from-the-team-perspective.", "Leaving acceptance criteria implicit."],
        adaptations:
          "Remote: ensure Definition of Done is visible on the ticket. Add a scheduled verification in shared calendars."
      })
    ],
    resources: [
      inAppResource(
        "From sprint plan to inspectable evidence",
        "A reference for maintaining a usable Increment.",
        md(
          "Increment evidence is what makes inspection meaningful. If the increment can’t be inspected, learning loops become weak.",
          "Maintaining a visible Sprint Backlog helps the team adapt daily as new information arrives.",
          "Clarifying readiness early reduces rework and helps the team hit quality boundaries."
        )
      ),
      externalResource(
        "Increment and Definition of Done",
        "Conceptual guidance on the increment and quality expectations.",
        "guide",
        "https://www.scrumguides.org/scrum-guide.html#the-increment",
        "Scrum Guides"
      )
    ],
    prerequisiteIds: ["agile-mindset"],
    position: { x: 1100, y: 775 }
  },

  // FLOW TIER 2
  {
    id: "user-story-mapping",
    title: "User Story Mapping",
    description: "Visualize user journeys and release slices.",
    branch: "flow",
    tier: 2,
    category: "practical application",
    xpRequired: 250,
    contentMarkdown: md(
      "Story mapping organizes work by user journey and helps teams identify coherent slices that can be released incrementally.",
      "It improves prioritization by aligning backlog ordering with user value and by exposing gaps early."
    ),
    practicePrompt: "Create a story map for one feature area and define a thin first release slice.",
    practices: [
      practice({
        id: "usm-pr1",
        title: "Thin Slice Release Slice",
        type: "ceremony",
        difficulty: "starter",
        timeEstimate: "60 minutes",
        context:
          "This practice helps you avoid releasing large batches that hide risk. You’ll create a journey map and define the smallest valuable slice.",
        steps: [
          "Draw the user journey steps (the backbone).",
          "Add stories under each step from most to least valuable.",
          "Identify a vertical “thin slice” that delivers user value end-to-end.",
          "Choose acceptance outcomes for the first slice and define how you’ll validate them."
        ],
        tips: ["Slices should be end-to-end from user perspective.", "Avoid building a full-feature release “just in case”."],
        antiPatterns: ["Mapping everything without deciding what to ship next.", "Creating slices that can’t be verified."],
        adaptations:
          "Remote: use FigJam/Miro. If time is limited, do a 20-minute lightweight map and iterate later."
      })
    ],
    resources: [
      inAppResource(
        "Story mapping as prioritization",
        "A reference for using journey maps to release value incrementally.",
        md(
          "Story mapping helps teams turn an overwhelming backlog into a structure that supports decision-making.",
          "Thin slices reveal risk earlier because you can validate outcomes quickly.",
          "When maps stay visible, conversation remains anchored in user value instead of internal implementation details."
        )
      ),
      externalResource(
        "Story mapping basics",
        "A practical introduction to story mapping.",
        "article",
        "https://www.atlassian.com/agile/project-management/story-mapping",
        "Atlassian"
      )
    ],
    prerequisiteIds: ["product-backlog"],
    position: { x: 1100, y: 575 }
  },
  {
    id: "wip-pull",
    title: "WIP Limits & Pull Systems (Kanban intro)",
    description: "Reduce multitasking and improve flow predictability.",
    branch: "flow",
    tier: 2,
    category: "kanban & flow",
    xpRequired: 250,
    contentMarkdown: md(
      "Kanban starts by limiting work in progress (WIP) and by making workflow policies explicit. Pull systems improve throughput by reducing queueing and context switching.",
      "WIP limits create productive tension that reveals bottlenecks. Teams then improve policies rather than simply starting more work."
    ),
    practicePrompt: "Set one WIP limit and inspect how it changes lead time over a week.",
    practices: [
      practice({
        id: "wip-pull-pr1",
        title: "Set One WIP Limit & Observe",
        type: "ceremony",
        difficulty: "starter",
        timeEstimate: "15 minutes setup + 1 week observe",
        context:
          "This practice is designed to create learning quickly. You’ll reduce WIP in one place and observe how flow changes.",
        steps: [
          "Pick your busiest workflow stage (the one with long queues).",
          "Define what counts as “in progress” for that stage.",
          "Set a WIP limit that feels challenging but feasible.",
          "Make pull explicit: new work enters only when capacity exists.",
          "Review lead time and WIP aging after one week."
        ],
        tips: ["Start small to avoid disruption.", "Make rules visible so everyone follows the pull policy."],
        antiPatterns: ["WIP limits that nobody enforces.", "Increasing WIP after the first obstacle is inconvenient."],
        adaptations:
          "Remote: use digital columns with clear WIP. If you lack metrics, approximate with counts and cycle time for a small sample."
      })
    ],
    resources: [
      inAppResource(
        "WIP limits in plain language",
        "A reference for limiting WIP and learning from flow changes.",
        md(
          "WIP limits reduce multitasking and force clarity about priority and bottlenecks.",
          "Pull systems align work intake with real capacity, lowering queue growth and improving flow.",
          "When you observe WIP effects, you gain evidence to tune policies rather than relying on intuition."
        )
      ),
      externalResource(
        "Kanban University (WIP limits)",
        "Practical explanations and examples for starting with Kanban.",
        "guide",
        "https://kanban.university/wip-limits/",
        "Kanban University"
      )
    ],
    prerequisiteIds: ["sprint-backlog-increment"],
    position: { x: 1100, y: 645 }
  },

  {
    id: "team-development-phases",
    title: "Phases of Team Development",
    description: "Recognize and navigate Tuckman's stages to accelerate team performance.",
    branch: "flow",
    tier: 2,
    category: "team dynamics",
    xpRequired: 300,
    contentMarkdown: md(
      "Every team moves through predictable phases: Forming, Storming, Norming, Performing, and (sometimes) Adjourning. Understanding these stages helps leaders and Scrum Masters choose the right support at the right time.",
      "Forming teams need clarity and safety. Storming teams need facilitated conflict and shared purpose. Norming teams need reinforcement of healthy habits. Performing teams need autonomy and stretch goals. Skipping stages doesn't accelerate a team—it just delays the conflict.",
      "Agile ceremonies provide natural touchpoints to observe which stage a team is in and to adjust coaching stance, facilitation style, and level of structure accordingly."
    ),
    practicePrompt: "Assess which Tuckman stage your team is in and identify one facilitation adjustment.",
    practices: [
      practice({
        id: "team-dev-pr1",
        title: "Team Stage Assessment",
        type: "ceremony",
        difficulty: "starter",
        timeEstimate: "30 minutes",
        context:
          "Recognizing the current stage is the first step to choosing the right intervention. This practice gives the team a shared language for where they are and what they need.",
        steps: [
          "Introduce the four active Tuckman stages (Forming, Storming, Norming, Performing) with brief descriptions.",
          "Ask each team member to privately write which stage they think the team is in and one reason why.",
          "Share answers. If there's disagreement, discuss: what signals are people reading differently?",
          "Agree on 1–2 behaviors that would help the team move to the next stage.",
          "Choose one upcoming ceremony (retro, planning) to consciously practice those behaviors."
        ],
        tips: ["Normalize storming—it's healthy and necessary.", "Avoid labeling individuals; focus on team patterns.", "Revisit this assessment every 4–6 weeks or after team membership changes."],
        antiPatterns: ["Using stages to blame the team for not performing.", "Assuming a team stays in one stage permanently.", "Skipping the conversation because the team 'should' be past storming."],
        adaptations:
          "Remote: use anonymous polling for the initial assessment, then discuss on video. For new teams, do this in the first Sprint as a norming exercise."
      }),
      practice({
        id: "team-dev-pr2",
        title: "Stage-Aware Facilitation Shift",
        type: "micro",
        difficulty: "intermediate",
        timeEstimate: "15 minutes prep + ongoing observation",
        context:
          "Different stages call for different facilitation. This micro-practice maps your current facilitation style to the team's actual needs.",
        steps: [
          "Based on the team's current stage, identify the primary team need: safety (Forming), conflict resolution (Storming), habit reinforcement (Norming), or autonomy (Performing).",
          "Review your facilitation in the last 2–3 ceremonies: did your style match the need?",
          "Choose one specific adjustment for your next facilitation (e.g., more structured turn-taking for Storming, more delegation for Performing).",
          "After the next ceremony, note what changed in participation and decision quality."
        ],
        tips: ["Forming teams need more structure; Performing teams need less.", "Watch for regression to Storming after team changes—it's normal."],
        antiPatterns: ["Using the same facilitation style regardless of stage.", "Over-structuring a Performing team, which kills ownership."],
        adaptations:
          "If you're both Scrum Master and contributor, ask a teammate to observe facilitation patterns and give you feedback."
      })
    ],
    resources: [
      inAppResource(
        "Tuckman's model in practice",
        "How team development stages affect agile delivery.",
        md(
          "Tuckman's model (1965) describes a natural progression: Forming → Storming → Norming → Performing. Teams don't skip stages, but they can move through them faster with awareness and intentional facilitation.",
          "In agile contexts, Sprint boundaries create natural checkpoints. A retro is an ideal place to notice whether the team is norming or regressing. Working agreements evolve as the team matures.",
          "The key insight: what a Forming team needs (structure, clarity, psychological safety) is different from what a Performing team needs (autonomy, stretch challenges, minimal overhead). Mismatching support to stage creates friction."
        )
      ),
      externalResource(
        "Tuckman's Stages of Group Development",
        "The original model and its implications for team leadership.",
        "article",
        "https://en.wikipedia.org/wiki/Tuckman%27s_stages_of_group_development",
        "Wikipedia"
      ),
      externalResource(
        "The Five Dysfunctions of a Team",
        "A complementary model for diagnosing team health.",
        "book",
        "https://www.tablegroup.com/topics-and-resources/teamwork-5-dysfunctions/",
        "Patrick Lencioni"
      )
    ],
    prerequisiteIds: ["empiricism", "sprint-backlog-increment"],
    position: { x: 950, y: 950 }
  },

  // FLOW TIER 3
  {
    id: "kanban-full",
    title: "Kanban Method (full system)",
    description: "Apply end-to-end flow management and service policies.",
    branch: "flow",
    tier: 3,
    category: "kanban & flow",
    xpRequired: 500,
    contentMarkdown: md(
      "Full Kanban extends beyond boards. It adds explicit policies, replenishment cadence, and continuous improvement routines.",
      "When you model flow and manage service expectations, teams deliver more reliably with less stress."
    ),
    practicePrompt: "Define entry/exit policies for two stages and review cycle time variance.",
    practices: [
      practice({
        id: "kanban-full-pr1",
        title: "Policy Upgrade Sprint",
        type: "ceremony",
        difficulty: "intermediate",
        timeEstimate: "45 minutes + 1 week observe",
        context:
          "Polices reduce ambiguity and improve flow. This practice clarifies what ‘ready’ means and what ‘done’ means at workflow boundaries.",
        steps: [
          "Pick two adjacent workflow stages (e.g., Review -> Build).",
          "Define entry criteria (what must be true before work can enter the stage).",
          "Define exit criteria (what must be true after leaving the stage).",
          "Write policies on the board and socialize with the team.",
          "Observe cycle time variance over the next week and discuss findings in retro."
        ],
        tips: ["Policies should be testable and not subjective.", "Use examples to reduce misinterpretation."],
        antiPatterns: ["Policies that change constantly without decision rules.", "Defining exit criteria too late."],
        adaptations:
          "Remote: keep policies in the workflow tool or shared doc. Use screenshots/videos so all teammates interpret criteria consistently."
      })
    ],
    resources: [
      inAppResource(
        "Kanban policies & flow",
        "A reference for building a coherent Kanban system.",
        md(
          "Kanban reliability comes from explicit policies. When entry and exit are clear, teams reduce waiting and rework.",
          "Service expectations become measurable when you can observe cycle time and WIP stability.",
          "Continuous improvement uses evidence, such as cycle time trends, to guide policy changes."
        )
      ),
      externalResource(
        "Kanban Method basics",
        "A starting point for the Kanban Method and its concepts.",
        "guide",
        "https://kanban.university/the-kanban-method/",
        "Kanban University"
      )
    ],
    prerequisiteIds: ["wip-pull"],
    position: { x: 1100, y: 420 }
  },
  {
    id: "continuous-delivery",
    title: "Continuous Delivery Concepts",
    description: "Reduce release risk through automation and small batch delivery.",
    branch: "flow",
    tier: 3,
    category: "practical application",
    xpRequired: 500,
    contentMarkdown: md(
      "Continuous Delivery enables frequent, low-risk releases by automating tests and deployment pipelines. It shortens feedback loops between code and customer impact.",
      "Teams can decouple release decisions from technical friction, which supports safer experimentation."
    ),
    practicePrompt: "Identify one manual release step and propose an automation experiment for this Sprint.",
    practices: [
      practice({
        id: "cd-pr1",
        title: "Manual Step → Automation Experiment",
        type: "ceremony",
        difficulty: "starter",
        timeEstimate: "60 minutes",
        context:
          "Reducing release friction improves learning. This practice turns a manual step into a small, testable automation experiment.",
        steps: [
          "List the last 3 steps required to ship a release and label which are manual and risk-prone.",
          "Pick the smallest step that would measurably reduce release time or errors.",
          "Define what ‘automation done’ means (what should run automatically and how you’ll verify it).",
          "Create a backlog item with acceptance criteria and estimate the cycle time impact."
        ],
        tips: ["Choose automation with visible value (time saved, fewer errors).", "Start with one step, not a full pipeline rewrite."],
        antiPatterns: ["Attempting a big-bang delivery overhaul.", "Automating without verifying outcomes in production-like environments."],
        adaptations:
          "Remote teams can pair over screen share. If CI/CD access is limited, coordinate with a platform owner and run a small pilot."
      })
    ],
    resources: [
      inAppResource(
        "Continuous Delivery as risk reduction",
        "A reference for why automation improves learning.",
        md(
          "Continuous Delivery shifts work earlier in the pipeline: you validate changes before they become expensive.",
          "Small batches reduce the blast radius of problems. That makes experimentation safer and recovery faster.",
          "When release decisions depend on evidence and automated checks, teams trust the system more."
        )
      ),
      externalResource(
        "Martin Fowler on release automation",
        "Conceptual explanation of continuous delivery benefits.",
        "article",
        "https://martinfowler.com/articles/continuousDelivery.html",
        "Martin Fowler"
      )
    ],
    prerequisiteIds: ["empiricism"],
    position: { x: 1100, y: 480 }
  },

  // FLOW TIER 4
  {
    id: "metrics-evidence-based",
    title: "Metrics & Evidence-Based Management",
    description: "Use balanced metrics to drive better strategic outcomes.",
    branch: "flow",
    tier: 4,
    category: "continuous improvement",
    xpRequired: 1000,
    contentMarkdown: md(
      "Evidence-Based Management connects delivery activity to customer and business outcomes. Useful metrics provide learning signal, not punishment.",
      "Combine leading and lagging indicators. Let metrics inform decisions and experiments rather than enforce control."
    ),
    practicePrompt: "Define one value metric and one flow metric for your product area.",
    practices: [
      practice({
        id: "metrics-pr1",
        title: "Two-Metric Set",
        type: "ceremony",
        difficulty: "intermediate",
        timeEstimate: "45 minutes",
        context:
          "A small metric set avoids metric overload and makes decision-making clearer. You’ll define a value metric and a flow metric that you can inspect regularly.",
        steps: [
          "Choose one value metric tied to user/customer outcomes.",
          "Choose one flow metric that reflects delivery health (cycle time, WIP aging, throughput).",
          "Define how often you review each metric and who owns updates.",
          "Write one decision rule: what you will change if the metric trend continues or worsens."
        ],
        tips: ["Keep the metric set small and meaningful.", "Create a feedback cadence for learning."],
        antiPatterns: ["Choosing vanity metrics that you can’t influence.", "Using metrics to blame rather than to learn."],
        adaptations:
          "If you lack data tooling, start with estimates and qualitative signals, but keep definitions consistent so you can observe change over time."
      })
    ],
    resources: [
      inAppResource(
        "Metrics that support learning",
        "A reference for evidence-based management.",
        md(
          "Metrics should create faster learning loops. When teams see the impact of decisions quickly, they can adapt confidently.",
          "Leading indicators provide early warning; lagging indicators confirm outcome progress. Together they reduce surprise and reduce late panic.",
          "An evidence-based system encourages hypotheses and experiments—metrics become a tool, not a weapon."
        )
      ),
      externalResource(
        "Agile metrics & evidence",
        "A practical overview of agile metrics and how to choose them.",
        "article",
        "https://www.atlassian.com/agile/metrics",
        "Atlassian"
      )
    ],
    prerequisiteIds: ["kanban-full", "continuous-delivery"],
    position: { x: 1100, y: 270 }
  },

  // CAPSTONE (TOP)
  {
    id: "organizational-agility",
    title: "Organizational Agility",
    description: "Align leadership, funding, and governance with adaptive delivery.",
    branch: "capstone",
    tier: 4,
    category: "practical application",
    xpRequired: 1000,
    contentMarkdown: md(
      "Organizational agility extends beyond team rituals. It’s about how leadership, budgeting, and governance enable fast learning and adaptation across the organization.",
      "If incentives reward stability over learning, team-level agility becomes trapped. Capstone practices align decision rights and reporting to create better feedback loops."
    ),
    practicePrompt: "Run a leadership workshop to identify one policy that slows adaptation and draft an experiment.",
    practices: [
      practice({
        id: "org-agility-pr1",
        title: "Policy-to-Experiment Workshop",
        type: "ceremony",
        difficulty: "advanced",
        timeEstimate: "90 minutes",
        context:
          "When systems slow adaptation, teams feel it as delay and frustration. This practice turns a governance constraint into a testable organizational experiment.",
        steps: [
          "Identify one policy that slows learning (e.g., approval gates, reporting delays, rigid funding cycles).",
          "Describe the evidence showing its impact on delivery and customer feedback timeliness.",
          "Design an experiment: what you will change, for how long, and how you’ll measure learning.",
          "Agree decision rights for the experiment and a review date when evidence will be inspected."
        ],
        tips: ["Write measurement first so learning is unavoidable.", "Define the decision rights to avoid reverting due to fear."],
        antiPatterns: ["Changing processes without measuring outcomes.", "Running the experiment and then ignoring the evidence."],
        adaptations:
          "Remote: run in a facilitated call with shared artifacts and a pre-filled policy template to reduce time."
      })
    ],
    resources: [
      inAppResource(
        "Adaptive governance reference",
        "A guide to leadership behaviors that support agility.",
        md(
          "Organizational agility is reflected in decision speed and evidence-based learning loops. The question is: how quickly can the organization adapt when evidence changes?",
          "Incentives, funding, and reporting models determine whether teams can experiment safely or must ask permission repeatedly.",
          "The aim is to align constraints with learning so teams can deliver value without waiting for perfect certainty."
        )
      ),
      externalResource(
        "Evidence-based management & agility",
        "External reading on using evidence for management decisions.",
        "article",
        "https://martinfowler.com/articles/metrics.html",
        "Martin Fowler"
      )
    ],
    prerequisiteIds: ["scaling-agile", "agile-coaching-patterns", "metrics-evidence-based"],
    position: { x: 700, y: 90 }
  }
];

const ICON_BY_ID: Record<string, string> = {
  "agile-mindset": "Compass",
  "scrum-overview": "Layout",
  "sprint-concept": "Timer",
  "sprint-planning": "ClipboardList",
  "daily-scrum": "MessageCircle",
  "sprint-review": "Presentation",
  retrospectives: "RefreshCw",
  "advanced-facilitation": "Mic",
  "release-forecasting": "Calendar",
  "scaling-agile": "Layers",
  "product-owner": "Crown",
  "scrum-master": "Shield",
  "development-team": "Users",
  "team-working-agreements": "Handshake",
  "backlog-refinement": "ListFilter",
  "definition-of-done": "CheckSquare",
  "product-strategy": "Lightbulb",
  "team-topologies": "Network",
  "agile-coaching-patterns": "HeartHandshake",
  empiricism: "Search",
  "product-backlog": "List",
  "sprint-backlog-increment": "Package",
  "user-story-mapping": "Map",
  "wip-pull": "GitPullRequest",
  "kanban-full": "Columns",
  "continuous-delivery": "Rocket",
  "metrics-evidence-based": "BarChart3",
  "organizational-agility": "Globe",
  "agile-estimating-planning": "Calculator",
  "team-development-phases": "Layers"
};

const NODE_SIZE_BY_ID: Record<string, "large" | "medium"> = {
  "agile-mindset": "large",
  retrospectives: "large",
  "product-strategy": "large",
  "kanban-full": "large",
  "organizational-agility": "large",
  "scrum-overview": "medium",
  "sprint-concept": "medium",
  "sprint-planning": "medium",
  "daily-scrum": "medium",
  "sprint-review": "medium",
  "advanced-facilitation": "medium",
  "release-forecasting": "medium",
  "scaling-agile": "medium",
  "product-owner": "medium",
  "scrum-master": "medium",
  "development-team": "medium",
  "team-working-agreements": "medium",
  "backlog-refinement": "medium",
  "definition-of-done": "medium",
  "team-topologies": "medium",
  "agile-coaching-patterns": "medium",
  empiricism: "medium",
  "product-backlog": "medium",
  "sprint-backlog-increment": "medium",
  "user-story-mapping": "medium",
  "wip-pull": "medium",
  "continuous-delivery": "medium",
  "metrics-evidence-based": "medium",
  "agile-estimating-planning": "medium",
  "team-development-phases": "medium"
};

const POSITION_BY_ID: Record<string, { x: number; y: number }> = {
  "agile-mindset": { x: 600, y: 720 },

  // SCRUM (left)
  "scrum-overview": { x: 220, y: 640 },
  "sprint-concept": { x: 380, y: 640 },
  "daily-scrum": { x: 170, y: 500 },
  "sprint-review": { x: 270, y: 500 },
  "sprint-planning": { x: 380, y: 500 },
  "retrospectives": { x: 470, y: 500 },
  "release-forecasting": { x: 280, y: 350 },
  "advanced-facilitation": { x: 440, y: 350 },
  "scaling-agile": { x: 350, y: 200 },

  // ROLES (center)
  "product-owner": { x: 520, y: 640 },
  "scrum-master": { x: 600, y: 640 },
  "development-team": { x: 700, y: 640 },
  "backlog-refinement": { x: 500, y: 500 },
  "agile-estimating-planning": { x: 570, y: 500 },
  "team-working-agreements": { x: 640, y: 500 },
  "definition-of-done": { x: 730, y: 500 },
  "product-strategy": { x: 540, y: 350 },
  "team-topologies": { x: 680, y: 350 },
  "agile-coaching-patterns": { x: 610, y: 200 },

  // FLOW (right)
  "product-backlog": { x: 850, y: 640 },
  "empiricism": { x: 950, y: 640 },
  "sprint-backlog-increment": { x: 1050, y: 640 },
  "user-story-mapping": { x: 860, y: 500 },
  "team-development-phases": { x: 960, y: 500 },
  "wip-pull": { x: 1060, y: 500 },
  "kanban-full": { x: 870, y: 350 },
  "continuous-delivery": { x: 1050, y: 350 },
  "metrics-evidence-based": { x: 960, y: 200 },

  // CAPSTONE (top)
  "organizational-agility": { x: 600, y: 80 }
};

export const SKILL_NODES: SkillNode[] = RAW_NODES.map((n) => {
  const nodeSize = NODE_SIZE_BY_ID[n.id] ?? "medium";
  const icon = ICON_BY_ID[n.id] ?? "Circle";
  const position = POSITION_BY_ID[n.id] ?? n.position;
  const prerequisiteIds =
    n.id === "continuous-delivery" ? ["wip-pull"] : n.prerequisiteIds;

  return { ...n, nodeSize, icon, position, prerequisiteIds };
});
