import type {Project, SocialLink, TimelineEntry} from "@/types/portfolio";

/** Replace only verified details here. Empty personal fields are intentional. */
export const profile = {
  brand: "AXIOM",
  name: "",
  role: "Developer portfolio",
  headlineLead: "Building",
  headlineTail: "what’s",
  headlineAccent: "next.",
  tagline: "Engineering thoughtful digital experiences at the intersection of code, design and real-time 3D.",
  about: "AXIOM is an exploration of what a developer portfolio can be: purposeful interfaces, expressive motion, and solid engineering. The experience is built to be as enjoyable to use as it is to explore under the hood.",
  email: "",
  location: "",
  // Supply a file such as /resume.pdf only after adding it under public/.
  resumeHref: "",
};
export const socials: SocialLink[] = [];

export const projects: Project[] = [
  {
    slug: "axiom",
    title: "AXIOM",
    category: "Featured build",
    subtitle: "Interactive developer portfolio",
    summary: "A performant and accessible portfolio combining a tactile real-time 3D scene with an editorial interface.",
    stack: ["Next.js", "TypeScript", "Three.js"],
    visual: "portfolio",
    highlights: ["Real-time interactive geometry rendered using React Three Fiber", "Responsive App Router architecture with shareable case-study pages", "Keyboard-accessible interactions, reduced-motion preference and a WebGL fallback"],
    notes: "This is the actual portfolio you are viewing, not a mock client engagement. Its visual design and source are included in this project.",
    demoHref: "/#home",
    demoLabel: "Explore the portfolio",
  },
  {
    slug: "orbit-lab",
    title: "Orbit Lab",
    category: "3D experiment",
    subtitle: "Real-time geometry & light",
    summary: "A procedural motion study with sculpted surfaces, layered orbits, depth and a responsive camera.",
    stack: ["Three.js", "R3F", "Drei"],
    visual: "orb",
    highlights: ["Switch between two original procedural geometries", "Pointer-responsive movement with a pause control", "Adaptive resolution and a lightweight particle field"],
    notes: "A built-in experiment from AXIOM’s interactive hero. No external models or third-party artwork are required.",
    demoHref: "/#home",
    demoLabel: "Try the 3D scene",
  },
  {
    slug: "interface-system",
    title: "Interface System",
    category: "Front-end study",
    subtitle: "A reusable UI language",
    summary: "A cohesive system of accessible navigation, responsive cards, motion and validated forms.",
    stack: ["React", "Tailwind CSS", "GSAP"],
    visual: "kit",
    highlights: ["Shared design tokens with an alternate accent theme", "Reusable cards, responsive sections and form controls", "Scroll entrances and intentional micro-interactions with Motion and GSAP"],
    notes: "A built-in design and engineering study based on AXIOM’s actual components, not a fabricated commercial project.",
    demoHref: "/#skills",
    demoLabel: "Explore the technical stack",
  },
];

export const skillGroups = [
  {name:"Frontend", caption:"Structure, interfaces & accessibility", technologies:["Next.js", "React", "TypeScript", "Tailwind CSS"]},
  {name:"3D & motion", caption:"Real-time graphics & interaction", technologies:["Three.js", "React Three Fiber", "Drei", "GSAP", "Framer Motion"]},
  {name:"Validation & tooling", caption:"Reliable application foundations", technologies:["React Hook Form", "Zod", "Node.js", "Git"]},
] as const;

/** Add real work and education, including dates, when ready. */
export const timeline: TimelineEntry[] = [
  {
    kind: "milestone",
    title: "AXIOM — portfolio build",
    organization: "Independent portfolio project",
    period: "Current project",
    description: "A complete real-time 3D portfolio with component architecture, responsive layouts, animation controls and contact validation.",
  },
];
