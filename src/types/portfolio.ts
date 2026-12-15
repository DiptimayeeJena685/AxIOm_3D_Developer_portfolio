export type Project = {
  slug: string;
  title: string;
  category: string;
  subtitle: string;
  summary: string;
  stack: string[];
  visual: "portfolio" | "orb" | "kit";
  highlights: string[];
  notes: string;
  demoHref: string;
  demoLabel: string;
};
export type TimelineEntry = {
  kind: "work" | "education" | "milestone";
  title: string;
  organization: string;
  period: string;
  description: string;
};
export type SocialLink = {label: string; href: string};
