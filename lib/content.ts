// All homepage copy and demo data in one place. Server-only by default.

export type Engineer = { title: string; sub: string; stack: string };
export type HeroCase = {
  label: string;
  tag: string;
  brief: string;
  desc: string;
  stack: string;
  engs: Engineer[];
  footer: string;
};

export const HERO_CASES: HeroCase[] = [
  {
    label: "New product",
    tag: "project · milestones",
    brief: "B2B SaaS web application MVP",
    desc: "Multi-tenant dashboard, role-based access, billing webhooks and admin reporting.",
    stack: "React · Node.js · PostgreSQL · AWS",
    engs: [
      { title: "Full-stack product engineer", sub: "SaaS architecture & APIs", stack: "React · Node.js · AWS" },
      { title: "Backend & cloud engineer", sub: "Multi-tenant systems", stack: "Node.js · PostgreSQL · REST" },
    ],
    footer: "NDA & scope of work ready for your review",
  },
  {
    label: "Fix bugs",
    tag: "co-worker · 12 hrs",
    brief: "Checkout & webhook stability fix",
    desc: "Resolve race conditions in payment confirmation and restore failed queue jobs.",
    stack: "Node.js · Python · Redis · AWS",
    engs: [
      { title: "Backend systems engineer", sub: "Distributed queues & payments", stack: "Node.js · Redis · AWS" },
      { title: "API & integration specialist", sub: "Webhook reliability & logging", stack: "Python · REST · CloudWatch" },
    ],
    footer: "Workspace & isolated credential vault prepared",
  },
  {
    label: "Stalled build",
    tag: "project · escrow protected",
    brief: "Mobile app handover & release",
    desc: "Audit the existing repository, finish pending user flows and prepare store builds.",
    stack: "Flutter · Firebase · Node.js",
    engs: [
      { title: "Cross-platform mobile engineer", sub: "Flutter codebase recovery", stack: "Flutter · Dart · Firebase" },
      { title: "Mobile backend engineer", sub: "Auth, sync & push APIs", stack: "Firebase · Node.js · REST" },
    ],
    footer: "Repository audit checklist & milestone plan aligned",
  },
];

export const PROOF = [
  "0% client fee",
  "25% upfront in escrow",
  "NDA before code access",
  "Aadhaar & PAN verified engineers",
  "Matched in ~2 hrs",
];

export const DIFF = [
  { a: "Search across multiple platforms", b: "AI-powered engineer recommendations" },
  { a: "Review applicants yourself", b: "Engineers screened and verified" },
  { a: "Prepare scope internally", b: "Structured scope of work" },
  { a: "Coordinate across many tools", b: "One shared project workspace" },
  { a: "Chase milestone updates separately", b: "Project chat and live tracking" },
  { a: "Arrange payment terms yourself", b: "Escrow and milestone payments" },
];

export const STEPS = [
  { n: "01", t: "Ship your requirement", d: "Plain English works fine." },
  { n: "02", t: "Get matched in 2 hours", d: "A verified engineer who already knows the stack." },
  { n: "03", t: "Build and test together", d: "Testing runs as the work moves." },
  { n: "04", t: "Approve and release", d: "Pay milestone by milestone." },
];

export const SESSION = [
  { t: "00:00", d: "Post the problem" },
  { t: "00:02", d: "Follow-up questions and brief" },
  { t: "00:05", d: "25% funded into escrow" },
  { t: "00:40", d: "Shortlist, with reasoning" },
  { t: "01:30", d: "Talk directly to the engineer" },
  { t: "02:00", d: "Work starts", last: true },
];

export type AiCase = { label: string; input: string; stack: string; signals: string[]; outputs: string[] };
export const AI_CASES: AiCase[] = [
  {
    label: "SaaS application",
    input: "Customer portal with billing workflows and analytics reporting",
    stack: "React · Node.js · AWS",
    signals: [
      "Maps frontend and backend stack overlap",
      "Evaluates multi-tenant architecture experience",
      "Reviews delivered SaaS project track records",
    ],
    outputs: [
      "Full-stack production engineering background",
      "Hands-on SaaS architecture & deployment experience",
      "Curated profile details ready for direct review",
    ],
  },
  {
    label: "API & integrations",
    input: "Connect ERP, payment gateways and automated webhook pipelines",
    stack: "Python · Node.js · PostgreSQL",
    signals: [
      "Cross-checks backend runtime and integration stack",
      "Matches error handling and queue resilience skills",
      "Checks track record on third-party API work",
    ],
    outputs: [
      "Backend integration specialist expertise",
      "Documented work across payment and ERP connectors",
      "Structured profile overview for your evaluation",
    ],
  },
  {
    label: "Mobile continuation",
    input: "Stabilize a stalled cross-platform app and complete the checkout module",
    stack: "Flutter · Firebase · REST API",
    signals: [
      "Matches mobile framework and cloud backend stack",
      "Identifies engineers experienced in codebase handovers",
      "Reviews shipped mobile delivery history",
    ],
    outputs: [
      "Cross-platform mobile engineering expertise",
      "Experience taking over existing repositories",
      "Complete profile breakdown for final selection",
    ],
  },
];

export const MATCH_STEPS = [
  { n: "01", t: "It understands the problem", d: "Reads the title, description, stack and the skills the work needs." },
  { n: "02", t: "It shows its reasoning", d: "Every match comes with why this engineer fits." },
  { n: "03", t: "It matches on track record", d: "Ranks on verified finished work, not on who's free." },
  { n: "04", t: "Then a human takes over", d: "Nashedi doesn't write code. A verified engineer does." },
];

export const WS_MODULES = [
  { title: "Live progress", hint: "activity & milestone status", head: "Live project progress", desc: "Milestone sequence and engineering activity, updated as work moves.", meta: "milestones completed: 1 of 4" },
  { title: "Milestone reviews", hint: "approve or report an issue", head: "Milestone reviews", desc: "Check each deliverable before escrow is released, or report an issue.", meta: "1 awaiting you" },
  { title: "Project chat", hint: "engineer + Tech Engi admin", head: "Project chat", desc: "One thread with your engineer and Tech Engi admin.", meta: "3 messages today" },
  { title: "Assets", hint: "docs, designs, deliverables", head: "Project assets", desc: "Scope, design files, docs and deliverables, tagged by milestone.", meta: "4 files" },
  { title: "Credentials", hint: "keys kept apart from files", head: "Isolated credentials vault", desc: "Private keys, API keys and logins kept apart from ordinary project files.", meta: "separated access zone" },
] as const;

export const COVER = [
  { t: "Code & software", d: "Bugs, half-finished builds, broken APIs, new products.", href: "/start?category=software" },
  { t: "Mechanical design", d: "CAD, enclosures, DFM reviews, drawings.", href: "/start?category=hardware" },
  { t: "Product design & PCB", d: "Industrial design, prototyping, PCB layout.", href: "/start?category=design" },
  { t: "Custom business software", d: "Built to fit, and you own it outright.", href: "/start?category=software" },
  { t: "Student & capstone projects", d: "Reviews and clear explanations for your viva.", href: "/start?category=software&mode=review" },
];

export const PROTECTION = [
  { t: "NDA included", d: "Signed before you share code, repos or logins." },
  { t: "You own the work", d: "100% IP is yours once the milestone is paid." },
  { t: "Verified engineers", d: "Aadhaar, PAN, experience and skills checked." },
  { t: "Still broken?", d: "The same engineer reopens it." },
];

export const TAKE_HOME = [
  { l: "Platform taking 20%", v: "₹40,000" },
  { l: "Platform taking 10%", v: "₹45,000" },
  { l: "Tech Engi (5%)", v: "₹47,500", strong: true },
  { l: "First project on Tech Engi (3%)", v: "₹48,500", best: true },
];

export const FAQS = [
  { q: "How are engineers verified?", a: "Aadhaar, PAN, experience and skills checks. Unverified users get no matches." },
  { q: "How fast can work start?", a: "Most projects are matched within 2 hours, with 24 hours as the outside limit." },
  { q: "What does it cost me?", a: "Your budget, nothing more. Clients pay a 0% platform fee." },
  { q: "How does escrow work?", a: "25% goes into escrow to start. The rest is released milestone by milestone, only when you approve the work." },
  { q: "Is my code safe, and who owns it?", a: "An NDA is signed before anyone sees your code, and credentials stay in a separate vault. You keep 100% ownership once the milestone is paid." },
  { q: "Can you finish a half-built project?", a: "Yes. The engineer audits the codebase and gives a completion plan before you commit." },
  { q: "What is a Co-Worker?", a: "A verified engineer on your task for 12 hours, for ₹3,480. Book more days if you need them." },
];

export type Testimonial = {
  title: string;
  quote: string;
  name: string;
  role: string;
  initial: string;
  tag: string;
  avatarTone: string;
};

export const TESTIMONIALS: Testimonial[] = [
  {
    title: "Overnight bug fix at 5% fee",
    quote:
      "Posted a backend bug at 11pm. Woke up to a pull request. Paid 5% fee on a project that would’ve cost 20% anywhere else.",
    initial: "S",
    name: "Sowjanya",
    role: "Founder · D2D E-commerce",
    tag: "Overnight PR",
    avatarTone: "bg-amber-100 text-amber-800",
  },
  {
    title: "Payment gateway fixed in 40 mins",
    quote:
      "Our payment gateway broke on a Friday deploy. Matched with an engineer in 40 minutes — fixed before the weekend even started.",
    initial: "D",
    name: "Diikshitha V",
    role: "Engineering Manager · Fintech",
    tag: "40 min match",
    avatarTone: "bg-blue-100 text-blue-800",
  },
  {
    title: "Backlog cleared before client demo",
    quote:
      "Our team was overloaded before a client demo. Tech Engi matched a verified engineer who cleared the backlog in two days.",
    initial: "R",
    name: "Ranjhana T",
    role: "Product Lead · SaaS",
    tag: "2-day sprint",
    avatarTone: "bg-emerald-100 text-emerald-800",
  },
  {
    title: "Matched to our stack immediately",
    quote:
      "We needed quick technical support for a prototype. The matching process was fast and we got someone who understood the requirements right away.",
    initial: "A",
    name: "Ankit Sharma",
    role: "Product Manager",
    tag: "Prototype",
    avatarTone: "bg-indigo-100 text-indigo-800",
  },
  {
    title: "Clear briefs & smooth handovers",
    quote:
      "From an engineer’s perspective, the platform is well-structured. Requirements are clear, and it’s easy to collaborate without unnecessary confusion.",
    initial: "SK",
    name: "Sarah Khan",
    role: "Verified Software Engineer",
    tag: "Verified Dev",
    avatarTone: "bg-rose-100 text-rose-800",
  },
  {
    title: "Reliable milestone payouts",
    quote:
      "I’ve worked on multiple projects here. The client expectations are clear, and milestone payments and communication are handled smoothly.",
    initial: "NV",
    name: "Neha Verma",
    role: "Full-Stack Developer",
    tag: "Milestones",
    avatarTone: "bg-purple-100 text-purple-800",
  },
  {
    title: "Smooth client-engineer workflow",
    quote:
      "The web interface is simple and straightforward. Communication stayed clear throughout the build and the final delivery arrived right on time.",
    initial: "B",
    name: "Baisakhi",
    role: "Startup Founder",
    tag: "On-time delivery",
    avatarTone: "bg-teal-100 text-teal-800",
  },
  {
    title: "Saved hours of back-and-forth",
    quote:
      "I collaborated on a simulation project and the requirements were very well explained from day one. Everything from scope to delivery was structured.",
    initial: "RM",
    name: "Rohit Mehta",
    role: "Mechanical Engineer",
    tag: "CAD & Sim",
    avatarTone: "bg-orange-100 text-orange-800",
  },
];

export const NAV = [
  { href: "#how", label: "How it works" },
  { href: "#nashedi", label: "Nashedi AI" },
  { href: "#workspace", label: "Workspace" },
  { href: "#coworker", label: "Co-Worker" },
  { href: "#pricing", label: "Pricing" },
  { href: "/blog", label: "Blog" },
  { href: "#faq", label: "FAQ" },
];

// Real routes: change these to your app's URLs.
export const LINKS = {
  shipRequirement: "/start",
  joinEngineer: "/login",
  coworker: "/co-worker",
  login: "/login",
  signup: "/register",
};
