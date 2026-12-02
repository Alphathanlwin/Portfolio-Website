import type { ComponentType } from "react";
import { Brain, Database, Eye, MagnifyingGlass, PlugsConnected, Robot } from "@phosphor-icons/react";
import {
  SiCplusplus,
  SiDocker,
  SiFastapi,
  SiGithub,
  SiJavascript,
  SiJsonwebtokens,
  SiOpenjdk,
  SiPostgresql,
  SiPytorch,
  SiReact,
  SiScikitlearn,
  SiSpringboot,
  SiSupabase,
  SiTailwindcss,
  SiTypescript,
  SiVite,
  SiPython,
} from "react-icons/si";
import { skillGroups } from "@/data/skills";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

type SkillIcon = ComponentType<{ size?: number; className?: string; "aria-hidden"?: boolean }>;

const ICONS: Record<string, SkillIcon> = {
  Python: SiPython,
  Java: SiOpenjdk,
  "C++": SiCplusplus,
  TypeScript: SiTypescript,
  JavaScript: SiJavascript,
  SQL: Database,
  PyTorch: SiPytorch,
  "Scikit-learn": SiScikitlearn,
  "Computer Vision": Eye,
  LLMs: Brain,
  RAG: MagnifyingGlass,
  "AI Agents": Robot,
  FastAPI: SiFastapi,
  "Spring Boot": SiSpringboot,
  "REST APIs": PlugsConnected,
  JWT: SiJsonwebtokens,
  PostgreSQL: SiPostgresql,
  Supabase: SiSupabase,
  pgvector: Database,
  Docker: SiDocker,
  "Git / GitHub": SiGithub,
  React: SiReact,
  Vite: SiVite,
  "Tailwind CSS": SiTailwindcss,
};

export default function Skills() {
  return (
    <section id="skills" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading index="04" label="Technical foundation" title="What I build with" />

        <div className="mt-12 grid grid-cols-1 gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group, i) => (
            <Reveal key={group.domain} delay={(i % 3) * 0.04}>
              <h3 className="font-mono text-xs text-text-tertiary">{group.domain}</h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {group.items.map((item) => {
                  const Icon = ICONS[item];
                  return (
                    <span
                      key={item}
                      className="inline-flex items-center gap-2 rounded-md border border-line bg-surface px-3 py-2 text-sm text-text-secondary transition-colors hover-card"
                    >
                      {Icon && <Icon size={15} aria-hidden className="shrink-0 text-text-tertiary" />}
                      {item}
                    </span>
                  );
                })}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
