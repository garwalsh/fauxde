export type RecentChat = {
  id: string;
  title: string;
  group: string;
};

export type Project = {
  id: string;
  name: string;
  desc: string;
  chats: number;
  files: number;
  updated: string;
  color: string;
};

export type MessageBodyNode =
  | { type: "text"; text: string }
  | { type: "mark"; id: string; text: string };

export type Message =
  | { id: string; role: "user"; text: string }
  | { id: string; role: "assistant"; text: string; body?: undefined }
  | { id: string; role: "assistant"; body: MessageBodyNode[]; text?: undefined };

export type Sidequest = {
  id: string;
  messageId: string;
  anchorId: string;
  quote: string;
  question: string;
  answer: string;
  streaming: boolean;
};

export type PendingQuote = {
  text: string;
  messageId: string;
  anchorId: string;
};

export const RECENT_CHATS: RecentChat[] = [
  { id: "c1", title: "Drafting Q3 launch comms plan", group: "Today" },
  { id: "c2", title: "Refactoring the auth middleware", group: "Today" },
  { id: "c3", title: "Editorial calendar for blog rebrand", group: "Yesterday" },
  { id: "c4", title: "Postgres index migration strategy", group: "Yesterday" },
  { id: "c5", title: "Naming options for the metrics service", group: "Last 7 days" },
  { id: "c6", title: "Outlining onboarding empty states", group: "Last 7 days" },
  { id: "c7", title: "Cold-start performance investigation", group: "Last 7 days" },
];

export const PROJECTS: Project[] = [
  {
    id: "p1",
    name: "Q3 Product Launch",
    desc: "Comms, brief, and rollout plan for the v4 release in late August.",
    chats: 12,
    files: 4,
    updated: "2h ago",
    color: "#d97757",
  },
  {
    id: "p2",
    name: "Platform refactor",
    desc: "Tracking the gradual migration off the legacy service mesh.",
    chats: 28,
    files: 9,
    updated: "yesterday",
    color: "#c9b387",
  },
  {
    id: "p3",
    name: "Editorial / blog",
    desc: "Posts in flight, pitches, style guide, and draft archive.",
    chats: 8,
    files: 12,
    updated: "3 days ago",
    color: "#7a9e8e",
  },
  {
    id: "p4",
    name: "Personal — research notes",
    desc: "Untagged thinking, papers I'm reading, half-formed ideas.",
    chats: 17,
    files: 2,
    updated: "1 week ago",
    color: "#9489c4",
  },
];

export const DEMO_CONVERSATION: { title: string; messages: Message[] } = {
  title: "Designing a saved-questions sidebar",
  messages: [
    {
      id: "m1",
      role: "user",
      text: "I want to design a feature for our chat app where users can highlight any text in an answer and ask a follow-up question about it without cluttering the main thread. Walk me through how you'd approach the IA and the interactions.",
    },
    {
      id: "m2",
      role: "assistant",
      body: [
        {
          type: "text",
          text: "Good question — there's a real tension here between depth and signal-to-noise. I'd separate the problem into three layers: ",
        },
        {
          type: "mark",
          id: "s1",
          text: "the anchor (what passage of the answer the question is bound to)",
        },
        {
          type: "text",
          text: ", the question itself, and the surface where the answer lives. The first is the one most products get wrong: if the anchor is just a free-floating quote, users lose context fast.\n\n",
        },
        {
          type: "text",
          text: "For the interaction, I'd start with a selection-driven entry point. When the user selects 8+ characters in an assistant message, a small floating affordance appears near the selection — ",
        },
        {
          type: "mark",
          id: "s2",
          text: "a single 'Ask about this' pill, not a full toolbar",
        },
        {
          type: "text",
          text: ". Toolbars feel like Word; pills feel like reading. On click, the selection becomes a persistent visual mark in the original message and a side panel slides in with a focused composer prefilled with the quoted span as a chip.\n\n",
        },
        {
          type: "text",
          text: "The IA decision I'd push hardest on: ",
        },
        {
          type: "mark",
          id: "s3",
          text: "follow-ups should never live in the main scroll",
        },
        {
          type: "text",
          text: ". They go in a separate rail or panel — call it Sidequests, threads, footnotes, whatever — that's collapsible, scannable as a list, and pinned to the message they came from. The main chat stays a clean record of the spine of the conversation; the rail holds the branch knowledge.\n\n",
        },
        {
          type: "text",
          text: "For wayfinding back from the answer, each marked span in the original message gets a tiny numbered badge. Hovering the rail item highlights its anchor in the main thread; clicking scrolls to it. That two-way link is what makes the feature feel like reading a marked-up book rather than fighting a tree of nested replies.",
        },
      ],
    },
  ],
};

export const CANNED_RESPONSES: string[] = [
  "That's a reasonable framing. A few angles worth pulling on: the fidelity required of the prototype, where the friction lives in the current flow, and which decisions you actually want this artifact to drive. If you can share which of those is the bottleneck I can go deeper on it.",
  "I'd start by listing the constraints — both real (engineering cost, existing surfaces) and aspirational (the interaction quality you want). From there, sketch two or three options that sit at different points on the cost/fidelity curve, and pick the one whose tradeoffs you can defend.",
  "There are a couple of ways to slice this. The simplest is to keep the existing structure and add a single new affordance; the more ambitious is to rethink the surface entirely. Both are valid — which one matches the level of disruption you can afford right now?",
  "Worth separating the question of what to build from the question of how to validate it. A small clickable prototype answers the second cheaply; a full implementation answers it expensively. If you can get away with the prototype, do.",
];

export const SIDEQUEST_ANSWERS: string[] = [
  "Good follow-up. The short version: anchoring the question to the passage is what gives the rail its shape. Without an anchor, you've got a free-form notes panel — useful, but it doesn't compose with the main thread. With an anchor, the rail item becomes a footnote that knows where it came from, and you can do things like 'show me all sidequests for this section' or 'collapse all answered'.",
  "Two things matter here. First, the anchor should be visually quiet — a soft underline or background tint, not a hard border, so it doesn't fight the rest of the message. Second, the badge that links it to the rail entry should be small (8–10px) and positioned at the end of the span, not in the margin, so it stays attached to the text on reflow.",
  "The cleanest model: each sidequest is its own mini-thread. Question, answer, optional follow-ups within that thread. Don't try to merge them back into the main scroll automatically — users have already told you (by branching) that this is a side investigation. Keep it separate unless they explicitly promote it.",
];
