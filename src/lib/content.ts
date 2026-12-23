import flask from "@/assets/lab-flask.jpg.asset.json";
import moth from "@/assets/moth.jpg.asset.json";
import releaseRisk from "@/assets/release-risk.jpg.asset.json";
import supportTriage from "@/assets/support-triage.jpg.asset.json";

export const site = {
  name: "Amanda Bast",
  role: "Applied AI Architect",
  tagline: "I build AI tools for real work and write about what I learn.",
  location: "College Station, TX",
  github: "https://github.com/amandabast",
  linkedin: "https://www.linkedin.com/in/rankinab/",
};

export const images = { flask: flask.url, moth: moth.url };

export type Project = {
  slug: string;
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
};

export const projects: Project[] = [
  {
    slug: "intelligent-support-triage",
    title: "Intelligent Support Triage",
    summary: "Helps technicians find the next step using guides and past tickets.",
    image: supportTriage.url,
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
    slug: "release-risk-and-dependencies",
    title: "Release Risk & Dependencies",
    summary: "Flags scope changes and blockers before release.",
    image: releaseRisk.url,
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
  },
];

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
  "AI architect who guides enterprises from use case discovery to production adoption with measurable results. At Atlassian, I own the technical path to value for enterprise AI deployments. I bring 10+ years of customer-facing solution architecture, enterprise integration, and hands-on platform building.";

export const highlights = [
  { figure: "7x", label: "AI consumption growth in four months at a 150,000-seat Fortune 500 customer" },
  { figure: "175%", label: "average increase in AI consumption across engagements, H1 2026" },
  { figure: "36", label: "use cases in the standard library I designed, across 4 solution markets" },
  { figure: "10+", label: "years of customer-facing solution architecture" },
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
      "Enterprise AI adoption",
      "AI agent design",
      "Prompt engineering",
      "MCP",
      "AI governance & agent identity",
      "Use case discovery",
    ],
  },
  {
    group: "Architecture & Integration",
    items: ["Solution & enterprise architecture", "REST APIs", "SQL", "Identity & RBAC", "CMDB design", "n8n"],
  },
  {
    group: "Platforms",
    items: ["Jira", "Confluence", "Jira Service Management", "Rovo", "Atlassian Analytics", "Cherwell", "Ivanti"],
  },
  {
    group: "Customer & Delivery",
    items: ["Executive workshops", "Proofs of concept", "Technical scoping & SOWs", "Adoption planning", "ITSM / ESM"],
  },
];

export const credentials = [
  "AI Expert — Section School (2025)",
  "AI Fluency: Framework & Foundations — Anthropic (2026)",
  "Rovo Fundamentals — Atlassian (2026)",
  "B.S. Information Systems — Clarkson University (2011)",
];

export const principles = [
  { title: "Real work first", text: "Start from the job someone is trying to finish, not from the model." },
  { title: "Rules where possible", text: "If it can be known for certain, code it. Save judgment for what is left." },
  { title: "Always show sources", text: "A suggestion without its evidence is just a guess with good grammar." },
];
