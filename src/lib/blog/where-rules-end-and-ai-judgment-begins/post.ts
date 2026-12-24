import type { Essay } from "../index";

const post: Essay = {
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
};

export default post;
