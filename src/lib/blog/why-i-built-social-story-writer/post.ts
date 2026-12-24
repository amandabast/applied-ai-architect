import jacketStory from "./my-jacket-story.pdf?url";
import planeRide from "./my-first-plane-ride.pdf?url";
import type { Essay } from "../index";

const post: Essay = {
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
      kind: "paragraph",
      text: "Here are the two stories I wrote with my Social Story Writer workspace agent in ChatGPT.",
    },
    {
      kind: "link",
      text: "My Jacket Story (PDF, 8 pages)",
      href: jacketStory,
    },
    {
      kind: "link",
      text: "My First Plane Ride (PDF, 14 pages)",
      href: planeRide,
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
};

export default post;
