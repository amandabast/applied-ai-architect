import jacketStory from "./my-jacket-story.pdf?url";
import planeRide from "./my-first-plane-ride.pdf?url";
import kindergarten from "./my-new-kindergarten-school.pdf?url";
import type { Essay } from "../index";

const post: Essay = {
  slug: "why-i-built-social-story-writer",
  title: "Why I Built Social Story Writer",
  status: "Published",
  note: "How my son’s first flight to LEGOLAND inspired a ChatGPT workspace agent we’ve used for everything from jackets to kindergarten · 4 min read",
  subtitle: "What a trip to LEGOLAND taught me about writing social stories for my son.",
  body: [
    {
      kind: "paragraph",
      text: "Last spring, we were going to LEGOLAND! And to get there, our guy was going to ride on an airplane for the first time.",
    },
    {
      kind: "paragraph",
      text: "How do you explain airport security to a child who’s never been through it?",
    },
    {
      kind: "paragraph",
      text: "I could tell my son we’d put our things in a bin. But if I were watching my bag disappear into a machine, I’d be pretty interested in what happened to my bag.",
    },
    {
      kind: "paragraph",
      text: "In the book I made for him, “Going through security” gets a page. So does “Getting our things back.”",
    },
    {
      kind: "paragraph",
      text: "*“After the check, we will collect our things. My grown-up can help me find my bag.”*",
    },
    {
      kind: "paragraph",
      text: "That trip is why I built *Social Story Writer*, a workspace agent in ChatGPT. I wanted to write a book we could read together before we ever set foot in the airport.",
    },
    {
      kind: "link",
      text: "My First Plane Ride (PDF, 14 pages)",
      href: planeRide,
    },
    {
      kind: "heading",
      text: "Writing the trip from his perspective",
    },
    {
      kind: "paragraph",
      text: "A social story is a short narrative that walks a child through a situation, what they might experience and what they can do along the way.",
    },
    {
      kind: "paragraph",
      text: "For a first flight, it’s pretty easy to come up with a list of things to cover. Checking bags. Waiting at the gate. Buckling a seat belt. Taking off.",
    },
    {
      kind: "paragraph",
      text: "Where I spent more time was figuring out what I could say about how all of that would feel to him.",
    },
    {
      kind: "paragraph",
      text: "I knew the engines might sound loud. I had no idea whether he’d find that exciting, worrying or just plain loud. So here’s what the page about taking off says.",
    },
    {
      kind: "paragraph",
      text: "*“The plane will move along the ground, then go up into the sky. The engines may sound loud, and I may feel the plane move.”*",
    },
    {
      kind: "paragraph",
      text: "A couple of pages later, there’s a whole page about getting help.",
    },
    {
      kind: "paragraph",
      text: "*“I might feel excited, worried, tired, or something else. I can tell or show my grown-up how I feel and ask for help.”*",
    },
    {
      kind: "paragraph",
      text: "I’m the grown-up in that story. I have a job to do, too.",
    },
    {
      kind: "heading",
      text: "Couldn’t I just ask ChatGPT to write a social story?",
    },
    {
      kind: "paragraph",
      text: "Absolutely. But I knew I’d want to keep some of those instructions for the next book, whatever it turned out to be about.",
    },
    {
      kind: "paragraph",
      text: "Use short, literal sentences. Describe what a child might see, hear or feel. Leave room for them to decide how they feel about it. And if the story offers help, make sure it’s help a grown-up can actually provide.",
    },
    {
      kind: "paragraph",
      text: "I keep those instructions in a Markdown file and use them to configure the workspace agent. I review the wording with ChatGPT, ask for changes and, once I’m happy with the story, have it turn the pages into an illustrated booklet.",
    },
    {
      kind: "heading",
      text: "From an airplane to a jacket",
    },
    {
      kind: "paragraph",
      text: "Since our trip to LEGOLAND, I’ve used the same agent to write a story for our guy about why we wear a jacket.",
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
      text: "In this book, he can point to the part that bothers him. He doesn’t have to come up with the words for what’s wrong with a sleeve before I can help him fix it.",
    },
    {
      kind: "link",
      text: "My Jacket Story (PDF, 8 pages)",
      href: jacketStory,
    },
    {
      kind: "heading",
      text: "A new kindergarten classroom",
    },
    {
      kind: "paragraph",
      text: "Most recently, I used the agent to make a book about his move to a new kindergarten class. We could talk about things he might recognize from his Montessori classroom, like the shelves and the materials. There was also quite a bit I couldn’t tell him yet.",
    },
    {
      kind: "paragraph",
      text: "That’s where one of the more interesting design decisions came in. When should the agent stop writing and ask me a question?",
    },
    {
      kind: "paragraph",
      text: "It would be easy enough to write, *“If it gets too loud, I can go to the quiet room.”*",
    },
    {
      kind: "paragraph",
      text: "Does the school have a quiet room? Can he go there during class? Who goes with him?",
    },
    {
      kind: "paragraph",
      text: "I’d much rather have the agent ask me those questions than read my son a promise I don’t know his teacher can keep. Here’s where we landed in his kindergarten book.",
    },
    {
      kind: "paragraph",
      text: "*“I can ask for a quieter place or a break. A teacher can help me find out what is available.”*",
    },
    {
      kind: "link",
      text: "My New Kindergarten School (PDF, 9 pages)",
      href: kindergarten,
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
      text: "If you’d asked me last spring what I needed to explain to my son before we flew to LEGOLAND, I’d have said airport security. These days, the page I’d show you first is “Getting our things back.”",
    },
    {
      kind: "link",
      text: "Explore Social Story Writer on GitHub ↗",
      href: "https://github.com/amandabast/social_story_writer",
    },
  ],
};

export default post;
