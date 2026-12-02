import { ArrowUpRight, GithubLogo } from "@phosphor-icons/react";
import type { Project } from "@/data/projects";

interface ProjectCardProps {
  project: Project;
}

export default function ProjectCard({ project }: ProjectCardProps) {
  const link = project.github ?? project.demo;

  return (
    <article className="surface-card hover-card flex h-full flex-col p-4">
      <div className="relative aspect-[16/10] overflow-hidden rounded-lg bg-surface-2">
        {project.image ? (
          <img
            src={project.image}
            alt={`${project.name} preview`}
            loading="lazy"
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="flex h-full items-center justify-center p-6 text-center font-mono text-xs text-text-tertiary">
            {project.type}
          </div>
        )}

        {link && (
          <a
            href={link}
            target="_blank"
            rel="noreferrer"
            aria-label={project.github ? `${project.name} on GitHub` : `${project.name} live demo`}
            className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-lg border border-line bg-overlay text-text-secondary transition-colors hover:text-text-primary"
          >
            {project.github ? (
              <GithubLogo size={17} weight="regular" />
            ) : (
              <ArrowUpRight size={17} />
            )}
          </a>
        )}
      </div>

      <div className="flex flex-1 flex-col px-2 pb-2 pt-5">
        <h3 className="font-display text-xl font-medium">{project.name}</h3>
        <p className="mt-2 text-sm leading-relaxed text-text-secondary">{project.description}</p>
        <p className="mt-auto pt-5 font-mono text-xs leading-relaxed text-text-tertiary">
          {project.stack.join(" · ")}
        </p>
      </div>
    </article>
  );
}
