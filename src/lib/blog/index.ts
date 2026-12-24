import socialStoryWriter from "./why-i-built-social-story-writer/post";
import rulesAndAiJudgment from "./where-rules-end-and-ai-judgment-begins/post";
import evaluation from "./evaluation-is-the-product/post";
import showYourSources from "./show-your-sources/post";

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

// The homepage features the first published post. Add new posts at the top.
export const essays: Essay[] = [socialStoryWriter, rulesAndAiJudgment, evaluation, showYourSources];

export const publishedEssays = essays.filter((essay) => essay.status === "Published" && essay.body);
