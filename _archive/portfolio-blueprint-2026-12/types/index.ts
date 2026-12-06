export type LabId = "gateway" | "cascade" | "reservation" | "outbreak" | "swarm";
export type DiagramId = "mesh" | "cascade" | "solar" | "records" | "agents";

export interface LinkItem {
  label: string;
  href: string;
}

export interface CaseStudy {
  id: string;
  title: string;
  kind: string;
  year: string;
  problem: string;
  myPart: string[];
  stack: string[];
  links: LinkItem[];
  lab: LabId;
  labTitle: string;
  labHint: string;
  /** Title broken for narrow screens. */
  narrow: string[];
  diagram: DiagramId;
  shots?: { src: string; alt: string; caption: string; w: number; h: number }[];
}

export type BuildKind = "Mobile" | "Web" | "Microservices";

export interface Build {
  name: string;
  kind: BuildKind;
  year: string;
  summary: string;
  stack: string[];
  href: string;
  role?: string;
}

export interface GithubSnapshot {
  takenOn: string;
  publicRepos: number;
  since: string;
  languages: { name: string; repos: number }[];
  recent: { name: string; url: string; language: string | null; pushed: string }[];
}
