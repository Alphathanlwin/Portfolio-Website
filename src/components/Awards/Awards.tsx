import { awards } from "@/data/awards";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export default function Awards() {
  return (
    <section id="awards" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading index="08" label="Achievements" title="Awards and recognition" />

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {awards.map((award, i) => (
            <Reveal key={`${award.event}-${i}`} delay={(i % 4) * 0.04}>
              <figure className="surface-card hover-card flex h-full flex-col overflow-hidden">
                <div className="aspect-[3/4] overflow-hidden bg-surface-2">
                  {award.image ? (
                    <img
                      src={award.image}
                      alt={award.event}
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center p-6 text-center text-sm text-text-tertiary">
                      {award.event}
                    </div>
                  )}
                </div>
                <figcaption className="flex flex-1 flex-col p-4">
                  <h3 className="font-display text-base font-medium leading-snug">{award.title}</h3>
                  <p className="mt-1 text-sm leading-snug text-text-secondary">{award.event}</p>
                  <p className="mt-2 font-mono text-xs text-text-tertiary">{award.date}</p>
                  <p className="mt-3 text-xs leading-relaxed text-text-secondary">{award.detail}</p>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
