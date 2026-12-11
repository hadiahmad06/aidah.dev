import type { Lens } from "@/data/projects";
import { inLens, projectsFor } from "@/data/projects";
import { LENSES } from "@/data/profile";
import ProjectTile, { type TileSize } from "./ProjectTile";
import SectionHeading from "./SectionHeading";

// Tile size and grid span are set by rank, so re-sorting for a lens changes which projects lead.
// Two large tiles lead, medium tiles fill rows of three, and small tiles (rows of two) take
// whatever is left over, so every row is full for any number of projects.
type Slot = { size: TileSize; span: string };
const LG: Slot = { size: "lg", span: "md:col-span-6 lg:col-span-6" };
const MD: Slot = { size: "md", span: "md:col-span-2 lg:col-span-4" };
const SM: Slot = { size: "sm", span: "md:col-span-3 lg:col-span-6" };

function slots(count: number): Slot[] {
  const lead = Math.min(count, 2);
  const rest = count - lead;
  const small = rest % 3 === 0 ? 0 : rest % 3 === 2 ? 2 : Math.min(rest, 4);
  return [...Array(lead).fill(LG), ...Array(rest - small).fill(MD), ...Array(small).fill(SM)];
}

export default function ProjectGrid({ lens }: { lens: Lens }) {
  const ordered = projectsFor(lens);
  const layout = slots(ordered.length);

  return (
    <section id="projects" className="pt-20 lg:pt-28">
      <SectionHeading
        zone="A"
        title="Projects"
        meta={lens === "all" ? `${ordered.length} projects` : `Sorted for ${LENSES[lens].label.toLowerCase()}`}
      />
      <p className="label -mt-2 mb-6 flex flex-wrap items-center gap-x-4 gap-y-1">
        <span>Legend</span>
        <span className="tag-hw">■ HW hardware</span>
        <span className="tag-sw">■ SW software</span>
        {lens !== "all" && <span>┄ dashed outline = outside this lens</span>}
      </p>
      <ul className="sheet-enter grid grid-cols-1 gap-4 md:grid-cols-6 lg:grid-cols-12">
        {ordered.map((project, index) => (
          <li key={project.slug} className={layout[index].span}>
            <ProjectTile project={project} size={layout[index].size} muted={!inLens(project, lens)} />
          </li>
        ))}
      </ul>
    </section>
  );
}
