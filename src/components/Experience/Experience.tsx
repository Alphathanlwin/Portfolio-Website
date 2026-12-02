import { milestones } from "@/data/experience";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export default function Experience() {
  return (
    <section id="experience" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-4xl px-6">
        <SectionHeading index="07" label="Timeline" title="My journey so far" />

        <div className="relative mt-12">
          <div className="absolute bottom-2 left-[5px] top-2 w-px bg-line sm:left-[7px]" />

          <ol className="space-y-10">
            {milestones.map((m, i) => (
              <li key={`${m.org}-${m.date}`} className="relative pl-8">
                <span className="absolute left-0 top-1.5 h-[11px] w-[11px] rounded-full border border-accent-line bg-surface" />
                <Reveal delay={(i % 3) * 0.04}>
                  <p className="font-mono text-xs text-text-tertiary">{m.date}</p>
                  <h3 className="mt-2 font-display text-lg font-medium sm:text-xl">{m.org}</h3>
                  <p className="mt-1 text-sm text-text-secondary">{m.role}</p>
                  <p className="mt-2 max-w-xl text-sm leading-relaxed text-text-secondary">
                    {m.description}
                  </p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
