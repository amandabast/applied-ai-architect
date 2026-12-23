import portrait from "@/assets/amanda-bast-portrait.jpg.asset.json";
import resumePdf from "@/assets/amanda-bast-resume.pdf.asset.json";
import backlog from "@/assets/backlog-orchestration.jpg.asset.json";
import comingSoon from "@/assets/coming-soon.jpg.asset.json";
import flask from "@/assets/lab-flask.jpg.asset.json";
import majorIncident from "@/assets/major-incident.jpg.asset.json";
import moth from "@/assets/moth.jpg.asset.json";
import releaseRisk from "@/assets/release-risk.jpg.asset.json";
import sprintPerformance from "@/assets/sprint-performance.jpg.asset.json";
import supportTriage from "@/assets/support-triage.jpg.asset.json";

// GitHub Pages cannot serve Lovable's private asset routes.
const localAssets = import.meta.glob<string>("../assets/*.{jpg,pdf}", {
  eager: true,
  query: "?url",
  import: "default",
});

function assetUrl(asset: { url: string; original_filename: string }) {
  if (import.meta.env.MODE !== "pages") return asset.url;
  const url = localAssets[`../assets/${asset.original_filename}`];
  if (!url) throw new Error(`Missing GitHub Pages asset: ${asset.original_filename}`);
  return url;
}

export const site = {
  name: "Amanda Bast",
  role: "Applied AI Architect",
  tagline: "I build AI tools for real work and write about what I learn.",
  intro: "I help enterprise teams put AI to work in the workflows they rely on every day.",
  location: "College Station, Texas",
  resumePdf: assetUrl(resumePdf),
  github: "https://github.com/amandabast",
  linkedin: "https://www.linkedin.com/in/rankinab/",
};

export const images = {
  flask: assetUrl(flask),
  moth: assetUrl(moth),
  portrait: assetUrl(portrait),
};

export type Category = "ITSM" | "SDLC";

export type Project = {
  slug: string;
  category: Category;
  /** True for a spot held for a use case that is not written up yet. */
  comingSoon?: boolean;
  title: string;
  summary: string;
  image: string;
  imageAlt: string;
  role: string;
  stack: string[];
  problem: string;
  approach: string[];
  outcome: string;
  link?: string;
  linkLabel?: string;
};

export const projects: Project[] = [
  {
    slug: "intelligent-support-triage",
    category: "ITSM",
    title: "Intelligent Support Triage",
    summary: "Helps technicians find the next step using guides and past tickets.",
    image: assetUrl(supportTriage),
    imageAlt: "Engraving of a vintage computer, books, papers and a magnifying glass",
    role: "Architecture, retrieval design, evaluation",
    stack: ["Retrieval", "LLM reasoning", "Ticket history", "Human review"],
    problem:
      "Technicians were answering the same questions from scratch. The knowledge existed — in guides and in thousands of resolved tickets — but nobody could find it while a customer was waiting.",
    approach: [
      "Indexed troubleshooting guides and resolved tickets together, so answers cite both the official step and how it actually went last time.",
      "Kept the technician in charge: the tool proposes a next step with its sources, and never acts on its own.",
      "Built a small evaluation set from real tickets to catch regressions before each change shipped.",
    ],
    outcome:
      "A triage assistant technicians trust because they can see where every suggestion came from.",
  },
  {
    slug: "it-ops-major-incident",
    category: "ITSM",
    title: "IT Ops Major Incident",
    summary: "Triages an outage from the alerts your monitoring tools are already sending.",
    image: assetUrl(majorIncident),
    imageAlt: "Engraving of a lighthouse in a storm with alarm bells and a telegraph",
    role: "Architecture, alert correlation design",
    stack: ["Dynatrace", "BigPanda", "Observability tools", "LLM reasoning"],
    problem:
      "In a major incident the alerts arrive faster than anyone can read them, from several third-party systems at once. The first minutes go to working out what is actually broken.",
    approach: [
      "Takes in alerts from third-party systems such as Dynatrace, BigPanda and other observability tools.",
      "Groups related alerts into one picture of the outage instead of a wall of noise.",
      "Hands the incident team a triaged starting point: what is affected and where to look first.",
    ],
    outcome: "The incident team starts from a triaged outage, not a flood of raw alerts.",
  },
  {
    slug: "itsm-coming-soon",
    category: "ITSM",
    comingSoon: true,
    title: "Another ITSM use case",
    summary: "In the works. Check back soon.",
    image: assetUrl(comingSoon),
    imageAlt: "Engraving of light shining through a keyhole beside an old key",
    role: "",
    stack: [],
    problem: "",
    approach: [],
    outcome: "",
  },
  {
    slug: "release-risk-and-dependencies",
    category: "SDLC",
    title: "Release Risk & Dependencies",
    summary: "Flags scope changes and blockers before release.",
    image: assetUrl(releaseRisk),
    imageAlt: "Engraving of a pin board with notes connected by string",
    role: "Architecture, rules and judgment design",
    stack: ["Structured rules", "LLM judgment", "Work tracking data", "Reporting"],
    problem:
      "Release surprises rarely come from one big failure. They come from quiet scope changes and dependencies nobody connected until the week of launch.",
    approach: [
      "Used plain rules for what can be known for certain: dates, links between items, status changes.",
      "Used AI judgment only where rules run out: reading descriptions and comments for scope drift and unstated dependencies.",
      "Wrote every flag as a short, checkable explanation, so a release manager can agree or dismiss it in seconds.",
    ],
    outcome:
      "A pre-release read that surfaces blockers while there is still time to do something about them.",
    link: "https://share-n8n.com/shared/Os5FDWVFXXJh",
    linkLabel: "View the workflow in n8n",
  },
  {
    slug: "backlog-orchestration-and-prioritization",
    category: "SDLC",
    title: "Backlog Orchestration & Prioritization",
    summary:
      "Finds dead, duplicate and under-described work, and surfaces what is ready for a sprint.",
    image: assetUrl(backlog),
    imageAlt: "Engraving of a card catalogue with index cards being sorted and weighed",
    role: "Architecture, criteria design",
    stack: ["Backlog data", "Readiness criteria", "LLM judgment"],
    problem:
      "Backlogs fill up with work nobody will ever do, the same request written three ways, and items too thin to act on. Finding what is truly ready takes hours nobody has.",
    approach: [
      "Reviews the backlog for dead work, duplicate work and work missing details.",
      "Flags the items missing details so they can be developed further, rather than quietly dropped.",
      "Surfaces the work that is ready for a sprint, judged against the team's own criteria.",
    ],
    outcome:
      "A cleaner backlog, and a short list of work that is genuinely ready to pull into a sprint.",
  },
  {
    slug: "sprint-performance-analyzer",
    category: "SDLC",
    title: "Sprint Performance Analyzer",
    summary: "Compares the current sprint with how the team has actually performed.",
    image: assetUrl(sprintPerformance),
    imageAlt: "Engraving of a stopwatch, hourglass and bar chart with running hares",
    role: "Architecture, metrics design",
    stack: ["Sprint data", "Historical team data", "Reporting"],
    problem:
      "Mid-sprint, it is hard to tell whether the team is on track or just hopeful. The answer is in the team's own history, but nobody has it to hand.",
    approach: [
      "Surfaces the current sprint's data as it stands today.",
      "Compares it with the team's history: points delivered over the last two to three sprints.",
      "Shows the gap plainly, so the conversation is about the work and not about the numbers.",
    ],
    outcome: "A sprint check-in grounded in what the team has really delivered before.",
  },
];

/** Projects that have a case study page. */
export const caseStudies = projects.filter((p) => !p.comingSoon);

export const experiments = [
  {
    title: "Prompt regression harness",
    status: "Active",
    note: "A tiny test bench that replays real cases whenever a prompt changes.",
  },
  {
    title: "Retrieval playground",
    status: "Active",
    note: "Side-by-side comparisons of chunking and ranking choices on the same questions.",
  },
  {
    title: "Rules-first agents",
    status: "Brewing",
    note: "How far can deterministic steps go before a model needs to step in?",
  },
  {
    title: "Explain-your-flag",
    status: "Shelved",
    note: "Forcing every AI decision to ship with a one-line reason a human can check.",
  },
];

export const essays = [
  {
    title: "Where rules end and AI judgment begins",
    status: "In progress",
    note: "A working line between what should be coded and what should be reasoned.",
  },
  {
    title: "Evaluation is the product",
    status: "Draft",
    note: "Why the test set matters more than the model you picked.",
  },
  {
    title: "Show your sources",
    status: "Draft",
    note: "Trust in AI tools is earned one citation at a time.",
  },
];

export const summary =
  "At Atlassian, I lead enterprise AI adoption engagements from discovery and success criteria through launch and enablement. I bring more than a decade of experience in solution architecture, enterprise integration, and hands-on implementation.";

export const highlights = [
  { figure: "175%", label: "average increase in AI consumption across engagements in H1 2026" },
  {
    figure: "7x",
    label: "AI consumption growth in four months at a 150,000-seat Fortune 500 customer",
  },
  { figure: "$6.9M", label: "bookings influenced through pre-sales architecture" },
  {
    figure: "36",
    label: "use cases in the engagement model I redesigned, across 4 solution markets",
  },
];

export const pillars = [
  {
    kind: "Customer delivery",
    title: "Scaling AI adoption",
    text: "I work with customers through use case discovery, prioritization, architecture, designing and building a proof of concept, iteration, testing, and deployment. I guide customers to anchor on business value, and drive adoption through enablement and training. One Fortune 500 customer grew AI consumption sevenfold in four months.",
  },
  {
    kind: "Agent design",
    title: "Building for real workflows",
    text: "My AI-powered workflow projects span SDLC, ITSM, strategy, and product development. Use cases include backlog cleanup, sprint risk analysis, release scope and dependency experts, work-to-goal strategic alignment, readiness checks, triage, and change-request review. I use guardrails and evaluation to check how agents behave in the workflows they support.",
  },
  {
    kind: "Delivery design",
    title: "Making engagements repeatable",
    text: "I lead the design of an AI adoption engagement model, including intake, delivery packages, and enablement that helps teams scope and run customer work consistently.",
  },
];

export const experience = [
  {
    role: "Senior Customer Success Architect (AI)",
    company: "Atlassian",
    period: "Nov 2025 — Present",
    points: [
      "Led 9 end-to-end enterprise AI adoption engagements in 2026, from scoping and success criteria through launch and enablement, driving a 175% average increase in AI consumption in H1 2026.",
      "Led AI adoption for a 150,000-seat Fortune 500 customer, growing AI consumption 7x in four months.",
      "Redesigned the team's global AI engagement model around a standard library of 36 use cases across ITSM, SDLC, Business Teams and Strategic Portfolio Management, so any architect can deliver consistent results.",
      "Partnered with Product leadership to turn field feedback into roadmap improvements, including identity and governance frameworks for autonomous agents.",
      "Partnered with ISVs, including SmartBear, to extend Rovo into new workflows, and wrote a reusable playbook for scaling ISV partnerships.",
    ],
  },
  {
    role: "Senior Partner Solutions Architect",
    company: "Atlassian",
    period: "Jan 2023 — Nov 2025",
    points: [
      "Influenced $6.9M in bookings and 27K+ Jira Service Management seats in H2 2024 with a 72% win rate, through partner co-selling, technical solution design and demand generation.",
      "Drove 121% year-over-year growth in H1 2025 by enabling partners at scale, and helped partner practices build AI-focused offerings.",
      "Architected a CMDB for a Fortune 500 pre-sales deal, designing for 5M+ records from 15+ data sources.",
      "Led customer and partner workshops on Jira Service Management, Rovo Agents and automation to speed up time-to-value.",
    ],
  },
  {
    role: "Principal Consultant",
    company: "T4S Partners",
    period: "Jul 2018 — Dec 2022",
    points: [
      "Led a $500K+, year-long ITSM engagement end to end: discovery workshops, solution architecture and line-by-line scoping.",
      "Built enterprise integrations for Cherwell Service Management, including REST APIs, a custom mobile app, identity provider integrations and direct SQL integrations.",
      "Led a team of implementation consultants and owned technical requirements strategy.",
    ],
  },
  {
    role: "Field Artillery Captain",
    company: "Texas Army National Guard",
    period: "Jul 2013 — Jul 2021",
    points: [
      "Led and developed 20+ personnel through coaching, evaluations and individual training plans.",
      "Designed and led team training programs, holding junior leaders accountable to performance standards.",
    ],
  },
  {
    role: "Principal Consultant",
    company: "Spark Synergy",
    period: "Jul 2017 — Jul 2018",
    points: [
      "Led an HR onboarding and offboarding implementation for a 40,000-employee food and vending company.",
    ],
  },
  {
    role: "Cherwell ITSM Consultant",
    company: "Flycast Partners",
    period: "Oct 2015 — Jul 2017",
    points: [
      "Implemented ITIL processes, workflow automation, data integrations and business logic for SMB through enterprise customers.",
    ],
  },
];

export const earlier = [
  "Systems Analyst, City of College Station (2012–2015)",
  "IT Analyst, Computer Task Group (2011–2012)",
];

export const skills = [
  {
    group: "AI & Agents",
    items: [
      "Enterprise AI adoption strategy",
      "AI agent design & multi-agent workflows",
      "Prompt engineering & structured outputs",
      "Model Context Protocol (MCP)",
      "Agent governance, identity & access",
      "AI use case discovery & prioritization",
    ],
  },
  {
    group: "Platforms & Tools",
    items: [
      "Rovo",
      "ChatGPT",
      "Codex",
      "Claude",
      "Jira",
      "Confluence",
      "Atlassian Analytics",
      "Jira Service Management",
      "Cherwell",
      "Ivanti",
      "GitHub",
      "Cursor",
      "n8n",
      "REST APIs",
      "SQL",
    ],
  },
  {
    group: "Domains",
    items: [
      "ITSM / ESM",
      "Software development lifecycle",
      "Business process automation",
      "Asset & configuration management (CMDB)",
      "Enterprise integration & identity",
    ],
  },
];

export const credentials = [
  "Applied AI Foundations — OpenAI (Nov 2026)",
  "AI Foundations — OpenAI (Nov 2026)",
  "AI Fluency: Framework & Foundations — Anthropic (2026)",
  "Rovo Fundamentals — Atlassian (2026)",
  "AI Expert — Section School (2025)",
  "B.S. Information Systems — Clarkson University",
];

export const howIWork = [
  "I'm a systems thinker. I like figuring out where a workflow gets stuck, what people need to move it forward, and how we'll know the change helped.",
  "Technical consulting taught me to stay close to how things get implemented. Leading teams in the Guard taught me to make expectations clear and give people room to take ownership. I bring both to how I work with customers and develop the people around me.",
  "Outside work, I paint special event banners and I'm learning how to play mahjong!",
];
