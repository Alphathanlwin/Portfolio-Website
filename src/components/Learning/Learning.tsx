import { currentlyLearning } from "@/data/skills";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export default function Learning() {
  return (
    <section className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading index="09" label="Currently exploring" title="Still building, still learning" />

        <Reveal delay={0.04}>
          <div className="mt-10 flex flex-wrap gap-2">
            {currentlyLearning.map((tag) => (
              <span
                key={tag}
                className="rounded-md border border-line bg-surface px-3 py-2 text-sm text-text-secondary"
              >
                {tag}
              </span>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
