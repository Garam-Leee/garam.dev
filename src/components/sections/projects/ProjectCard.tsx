import { ArrowUpRight } from "lucide-react";

import { ListItemLink } from "@/components/ui/Primitives";
import type { Project } from "@/types/project";

import { ProjectDiagram } from "./ProjectDiagram";

export function ProjectCard({ project, index }: { project: Project; index: number }) {
  const highlights = project.highlights ?? (project.highlight ? [project.highlight] : []);

  return (
    <ListItemLink href={"/projects/" + project.slug} className="work-card">
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2 sm:block">
        <p className="work-category">{project.categories?.join(" / ") ?? project.domain}</p>
        <span className="work-index">{String(index + 1).padStart(2, "0")}</span>
        <p className="text-ds-14 font-medium text-body sm:mt-4">{project.company}</p>
      </div>
      <div className="work-content">
        {project.diagram && <ProjectDiagram type={project.diagram} />}
        <h3 className="work-title">{project.title}</h3>
        <p className="mt-2 max-w-[650px] break-keep text-ds-16 leading-7 text-body">
          {project.description}
        </p>
        {highlights.length > 0 && (
          <p className="work-results">
            {highlights.map((highlight) => (
              <strong key={highlight}>{highlight}</strong>
            ))}
          </p>
        )}
        <p className="mt-3 text-ds-13 font-medium leading-6 text-muted">
          {project.tools.slice(0, 5).join(" / ")}
        </p>
      </div>
      <span className="work-action" aria-hidden="true">
        <ArrowUpRight size={21} />
      </span>
    </ListItemLink>
  );
}
