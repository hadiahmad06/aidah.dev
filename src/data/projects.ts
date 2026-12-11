import { projectRecords, order } from "./generated/projects.data";

export type Domain = "hw" | "sw";
export type Lens = "all" | Domain;

export type Metric = { value: string; label: string };

export type DiagramNode = {
  id: string;
  col: number;
  row: number;
  label: string;
  sub?: string;
  // io: something outside the system; wip: designed but not built yet
  kind?: "block" | "io" | "wip";
};

export type DiagramEdge = {
  from: string;
  to: string;
  dashed?: boolean;       // Leads to something not built yet
};

export type Diagram = {
  caption: string;
  nodes: DiagramNode[];
  edges: DiagramEdge[];
};

export type Project = {
  slug: string;
  ref: string;              // Reference designator; stays with the project in every lens
  title: string;
  tagline: string;
  context: string;          // Personal project, hackathon, club, course
  period: string;
  inProgress?: boolean;
  primary: Domain;          // Sets the accent colour
  domains: Domain[];        // Lenses the project belongs to
  link?: { href: string; label: string };
  stack: string[];
  metrics: Metric[];        // First one is the headline shown on small tiles
  chain: string[];          // Signal path in a few words, for the tile
  diagram: Diagram;
  problem: string[];
  constraint: string[];
  decision: string[];
  result: string[];
  video?: { src: string; poster: string };
};

// Project content is generated from portfolio-ledger; edit it there, not here
export const projects: Project[] = projectRecords;
const ORDER: Record<Lens, string[]> = order;

export function getProject(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

export function projectsFor(lens: Lens): Project[] {
  return ORDER[lens].map((slug) => getProject(slug)!);
}

export function inLens(project: Project, lens: Lens): boolean {
  return lens === "all" || project.domains.includes(lens);
}
