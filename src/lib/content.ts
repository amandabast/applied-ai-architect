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

export type EssayBlock =
  | { kind: "link"; text: string; href: string }
  | { kind: "paragraph"; text: string; emphasis?: "bold" }
  | { kind: "heading"; text: string }
  | { kind: "list"; items: string[] }
  | { kind: "steps"; items: { label: string; text: string }[] }
  | { kind: "table"; headers: [string, string]; rows: [string, string][] };

export type Essay = {
  slug: string;
  title: string;
  status: "Published" | "In progress" | "Draft";
  note: string;
  subtitle?: string;
  body?: EssayBlock[];
};

export const essays: Essay[] = [
  {
    slug: "why-i-built-social-story-writer",
    title: "Why I Built Social Story Writer",
    status: "Published",
    note: "How a story about wearing a jacket shaped the way I built a ChatGPT plugin for families · 4 min read",
    subtitle:
      "What writing social stories for my son taught me about the questions I want AI to ask.",
    body: [
      {
        kind: "paragraph",
        text: "One of the things I’ve used AI to help me explain to my son is why we wear a jacket.",
      },
      {
        kind: "paragraph",
        text: "Which, candidly, sounds pretty simple. It’s cold outside. A jacket helps keep you warm.",
      },
      {
        kind: "paragraph",
        text: "But if the sleeves are bothering you, how helpful is it for someone to keep telling you that it’s cold outside?",
      },
      {
        kind: "paragraph",
        text: "That’s where this project started for me. I wanted to write a story I could read with my son that explained why we wear a jacket and gave him the words to tell me if something about wearing it bothered him.",
      },
      {
        kind: "heading",
        text: "Writing a story from my son’s perspective",
      },
      {
        kind: "paragraph",
        text: "For those unfamiliar, a social story is a short narrative that walks a child through a situation, what they might experience and what they can do along the way.",
      },
      {
        kind: "paragraph",
        text: "One of the other stories I worked on was about taking a first airplane ride. I think most of us could come up with a pretty lengthy list of things we’d want to prepare a child for before flying for the first time. There’s the security line, the noise of the airplane taking off, the way your ears might feel and all of the waiting in between.",
      },
      {
        kind: "paragraph",
        text: "What I found interesting was how much thought I put into a story about a jacket.",
      },
      {
        kind: "paragraph",
        text: "Consider how differently you could write the same page.",
      },
      {
        kind: "paragraph",
        text: "*“When it’s cold outside, I’ll listen to my mom and keep my jacket on.”*",
      },
      {
        kind: "paragraph",
        text: "Here’s how I’d approach it.",
      },
      {
        kind: "paragraph",
        text: "*“My jacket helps keep me warm outside. Sometimes the sleeves feel too tight. I can tell Mom, ‘It’s too tight.’ Mom can help me fix my sleeves.”*",
      },
      {
        kind: "paragraph",
        text: "In the first version, I’ve described what I’d like my son to do. In the second, I’ve given him a way to tell me what’s happening and explained what he can expect me to do about it.",
      },
      {
        kind: "paragraph",
        text: "That last part was particularly important to me. I have a role in this story, too.",
      },
      {
        kind: "heading",
        text: "Couldn’t I just ask ChatGPT to write a social story?",
      },
      {
        kind: "paragraph",
        text: "Absolutely. I could also include everything I just shared with you in my prompt and iterate on the story until I was happy with it.",
      },
      {
        kind: "paragraph",
        text: "But when I went from writing about a jacket to writing about an airplane ride, quite a few of my instructions were going to stay the same.",
      },
      {
        kind: "paragraph",
        text: "I wanted short, literal sentences. I wanted the story to account for what a child might hear, see or feel without deciding for them how they’d feel about it. And I wanted any help the story offered to be something a grown-up could actually provide.",
      },
      {
        kind: "paragraph",
        text: "So I built *Social Story Writer*, a ChatGPT plugin that lets me reuse those instructions each time I write, revise or adapt a story.",
      },
      {
        kind: "heading",
        text: "What I put in the instructions",
      },
      {
        kind: "paragraph",
        text: "The technical implementation is fairly simple. The plugin uses a single skill, and I maintain the instructions in a Markdown file.",
      },
      {
        kind: "paragraph",
        text: "One of the more interesting design decisions was figuring out when I wanted ChatGPT to stop writing and ask me a question.",
      },
      {
        kind: "paragraph",
        text: "Take a story about a loud school assembly. It would be easy enough to write, *“If it gets too loud, I can go to the quiet room.”*",
      },
      {
        kind: "paragraph",
        text: "Does the school have a quiet room? Can the child leave the assembly? Who goes with them?",
      },
      {
        kind: "paragraph",
        text: "As a parent, I’d much rather answer a question about what’s available at school than read a story with my child that promises an option they won’t have when they get there.",
      },
      {
        kind: "paragraph",
        text: "If I know the child uses a communication device with a button labeled “break,” and a grown-up can walk with them into the hallway, we can use those exact details.",
      },
      {
        kind: "paragraph",
        text: "*“If the music is too loud, I can press ‘break.’ A grown-up can walk with me into the hallway.”*",
      },
      {
        kind: "paragraph",
        text: "I can then review the wording, ask for changes and, once I’m happy with the story, use ChatGPT to turn it into an illustrated booklet.",
      },
      {
        kind: "heading",
        text: "The question I keep coming back to",
      },
      {
        kind: "paragraph",
        text: "In my work as an AI architect, I spend a lot of time asking customers how they’d evaluate the quality of an AI-generated response.",
      },
      {
        kind: "paragraph",
        text: "With this project, I get to answer that question as a mom.",
      },
      {
        kind: "paragraph",
        text: "When I read a draft, I try to picture us in the middle of the situation we’re reading about. Would my son recognize the words? Could he ask for the help I’ve described? And if he did, could I follow through?",
      },
      {
        kind: "paragraph",
        text: "I started out wanting to explain to my son why he needed a jacket. I ended up spending just as much time thinking about how he could explain something to me.",
      },
      {
        kind: "link",
        text: "Explore Social Story Writer on GitHub ↗",
        href: "https://github.com/amandabast/social_story_writer",
      },
    ],
  },
  {
    slug: "where-rules-end-and-ai-judgment-begins",
    title: "Where Rules End and AI Judgment Begins",
    status: "Published",
    note: "A working line between what should be coded and what should be reasoned.",
    subtitle:
      "Designing AI-powered workflows is as much about knowing where not to use AI as it is about knowing where to use it.",
    body: [
      {
        kind: "paragraph",
        text: "One of the first questions I ask myself when architecting an AI-powered workflow is:",
      },
      {
        kind: "paragraph",
        emphasis: "bold",
        text: "Which parts of the workflow require judgment, and which can be resolved through established rules?",
      },
      {
        kind: "paragraph",
        text: "As AI becomes more capable, it's tempting to hand an entire business process over to an agent. But when you begin decomposing that process, you'll often find that a significant portion of the work involves retrieving information, evaluating established conditions, and preparing the context needed to make a decision.",
      },
      { kind: "paragraph", text: "Not all of that requires AI." },
      {
        kind: "paragraph",
        text: "By separating the work that informs a decision from the work that requires judgment, we can be much more intentional about how we architect AI-powered solutions.",
      },
      { kind: "heading", text: "Not everything is an AI problem" },
      {
        kind: "paragraph",
        text: "I was working with a customer on an agent designed to proactively identify delivery risks within an active engineering sprint.",
      },
      { kind: "paragraph", text: "Some of the risk indicators were relatively straightforward:" },
      {
        kind: "list",
        items: [
          "Work items with overdue commitments",
          "Work items blocking another team",
          "Changes to story point estimates",
          "Work items moving backward in a workflow",
        ],
      },
      {
        kind: "paragraph",
        text: "None of these conditions inherently required AI to identify them. They could be retrieved through structured queries and evaluated against predefined criteria.",
      },
      {
        kind: "paragraph",
        text: "When a business rule is already well-defined, implementing it deterministically removes unnecessary variability and provides a predictable foundation for AI to reason from.",
      },
      {
        kind: "paragraph",
        text: "I could have built the agent to retrieve and surface all of this information exclusively through a conversational interface. Instead, I also built filters that could power a dashboard, ensuring the customer could access these insights independently of the agent.",
      },
      {
        kind: "paragraph",
        text: "The AI wasn't the only means of accessing the information. It was an additional layer of intelligence on top of it.",
      },
      { kind: "heading", text: "Identifying a condition versus understanding its significance" },
      { kind: "paragraph", text: "Consider two overdue work items:" },
      {
        kind: "list",
        items: [
          "An internal documentation update with no downstream dependencies.",
          "A critical engineering deliverable blocking multiple teams ahead of a release.",
        ],
      },
      {
        kind: "paragraph",
        text: "Both meet the same deterministic condition, but their implications are vastly different.",
      },
      {
        kind: "paragraph",
        text: "While deterministic logic can establish that a commitment was missed, AI can evaluate the surrounding context to help determine its significance.",
      },
      {
        kind: "paragraph",
        text: "Rather than asking AI to establish facts that our systems can already provide, we can ask it to interpret those facts in relation to one another, evaluate their collective impact, and recommend where human attention is needed.",
      },
      {
        kind: "paragraph",
        text: "The value isn't simply in retrieving information faster. It's in reducing the cognitive burden of interpreting it.",
      },
      { kind: "heading", text: "More context isn't necessarily better context" },
      {
        kind: "paragraph",
        text: "Determining where AI judgment is needed is only half of the challenge. The other half is determining what information the AI actually needs to exercise that judgment effectively.",
      },
      {
        kind: "paragraph",
        text: "Consider an agent evaluating release readiness. It could retrieve every work item, comment, status change, dependency, and associated document within a project.",
      },
      {
        kind: "paragraph",
        text: "But does it need all of that information to answer the question at hand?",
      },
      {
        kind: "paragraph",
        text: "Context management should be an intentional architectural decision. I consider:",
      },
      {
        kind: "list",
        items: [
          "What information is relevant to the decision?",
          "What can be filtered, aggregated, or calculated before it reaches the model?",
          "What additional context should the agent retrieve when information is insufficient?",
          "What evidence should be preserved to support its conclusions?",
        ],
      },
      {
        kind: "paragraph",
        text: "By establishing some of these inputs deterministically, we can reduce unnecessary token consumption, latency, and opportunities for irrelevant information to influence the agent's conclusions.",
      },
      {
        kind: "paragraph",
        emphasis: "bold",
        text: "The goal isn't to give AI everything it could possibly know. It's to give it what it needs to make a well-informed decision.",
      },
      { kind: "heading", text: "Code, subagents, and the art of task decomposition" },
      {
        kind: "paragraph",
        text: "As workflows become more complex, there are opportunities to decompose responsibilities further.",
      },
      {
        kind: "paragraph",
        text: "Not every responsibility needs to be handled by the primary agent, and not every responsibility needs to be implemented in code.",
      },
      {
        kind: "paragraph",
        text: "Code is particularly effective when the logic is stable, explicit, and repeatable. A specialized subagent can be valuable when a particular responsibility requires contextual interpretation or reasoning.",
      },
      {
        kind: "paragraph",
        text: "For example, consider how I might architect a release risk assessment solution:",
      },
      {
        kind: "table",
        headers: ["Component", "Responsibility"],
        rows: [
          [
            "Deterministic functions",
            "Retrieve work items, calculate scope volatility, and map dependencies.",
          ],
          [
            "Scope analysis subagent",
            "Evaluate the significance of scope changes and their impact on delivery.",
          ],
          [
            "Dependency analysis subagent",
            "Interpret cross-team dependencies and potential downstream risks.",
          ],
          [
            "Orchestrating agent",
            "Coordinate specialized analyses and synthesize overall release risk.",
          ],
        ],
      },
      {
        kind: "paragraph",
        text: "This also creates an opportunity to manage context at a more granular level. The scope analysis subagent doesn't necessarily need the same context as the dependency analysis subagent.",
      },
      {
        kind: "paragraph",
        text: "Each can operate with focused instructions, relevant information, and a clearly defined responsibility, returning structured findings to the orchestrator.",
      },
      {
        kind: "paragraph",
        text: "This separation makes individual components easier to evaluate, refine, and maintain.",
      },
      {
        kind: "paragraph",
        text: "However, introducing additional agents also introduces additional model calls, latency, and orchestration complexity. A subagent should serve a distinct purpose, not simply exist because a workflow has multiple steps.",
      },
      {
        kind: "paragraph",
        text: "The objective is to distribute responsibilities intentionally, not to maximize the number of agents within a solution.",
      },
      { kind: "heading", text: "Judgment doesn't automatically warrant autonomy" },
      {
        kind: "paragraph",
        text: "There is another important distinction between trusting AI to make a recommendation and trusting AI to act on that recommendation.",
      },
      {
        kind: "paragraph",
        text: "An AI-powered triage solution may be capable of recommending the appropriate team, priority, and next steps for an incoming request. But that doesn't mean I would immediately implement autonomous routing across an enterprise.",
      },
      { kind: "paragraph", text: "I prefer to introduce autonomy intentionally:" },
      {
        kind: "steps",
        items: [
          { label: "Inform", text: "Surface relevant information and contextual analysis." },
          { label: "Recommend", text: "Allow humans to validate the AI's judgment." },
          {
            label: "Execute with oversight",
            text: "Introduce actions with appropriate approval mechanisms.",
          },
          {
            label: "Automate",
            text: "Grant greater autonomy where evaluations demonstrate sufficient reliability and the business risk is acceptable.",
          },
        ],
      },
      {
        kind: "paragraph",
        text: "Errors at scale don't just erode trust in an individual solution. They can erode organizational trust in AI altogether.",
      },
      {
        kind: "paragraph",
        text: "Building that trust is part of the architecture, not something to address after deployment.",
      },
      { kind: "heading", text: "Start with the workflow, not the agent" },
      {
        kind: "paragraph",
        text: "I believe some of the most effective enterprise AI solutions are hybrid systems that combine the predictability of deterministic logic with AI's ability to interpret ambiguity and reason across context.",
      },
      {
        kind: "paragraph",
        text: 'This requires us to move beyond asking, *"How can we build an agent for this?"*',
      },
      {
        kind: "paragraph",
        text: "Instead, we should be asking where intelligence is actually needed within the workflow, what context is necessary to support it, and how much autonomy we're willing to give it.",
      },
      {
        kind: "paragraph",
        text: "The measure of a successful AI solution isn't how much of the workflow uses AI. It's how effectively the solution solves the underlying business problem.",
      },
      {
        kind: "paragraph",
        emphasis: "bold",
        text: "Use rules where logic is well-defined. Curate context intentionally. Apply AI where judgment creates value. Introduce autonomy where trust has been earned.",
      },
    ],
  },
  {
    slug: "evaluation-is-the-product",
    title: "Evaluation is the product",
    status: "Draft",
    note: "Why the test set matters more than the model you picked.",
  },
  {
    slug: "show-your-sources",
    title: "Show your sources",
    status: "Draft",
    note: "Trust in AI tools is earned one citation at a time.",
  },
];

export const publishedEssays = essays.filter((essay) => essay.status === "Published" && essay.body);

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
