import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

interface SectionHeadingProps {
  index: string;
  label: string;
  title: string;
  description?: ReactNode;
}

export function SectionHeading({ index, label, title, description }: SectionHeadingProps) {
  return (
    <div>
      <Reveal>
        <p className="section-index">{index} — {label}</p>
      </Reveal>
      <Reveal delay={0.04}>
        <h2 className="mt-5 max-w-2xl font-display text-3xl font-medium leading-tight tracking-tight sm:text-4xl">
          {title}
        </h2>
      </Reveal>
      {description && (
        <Reveal delay={0.08}>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-text-secondary sm:text-lg">
            {description}
          </p>
        </Reveal>
      )}
    </div>
  );
}
