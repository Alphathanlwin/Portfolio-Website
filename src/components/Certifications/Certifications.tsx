import { certifications } from "@/data/certifications";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export default function Certifications() {
  return (
    <section id="certifications" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading index="05" label="Certifications" title="Formalizing what I've taught myself" />

        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2">
          {certifications.map((cert, i) => (
            <Reveal key={cert.name} delay={(i % 2) * 0.04} className="h-full">
              <article className="surface-card hover-card flex h-full flex-col overflow-hidden">
                <div className="aspect-[4/3] overflow-hidden bg-surface-2">
                  {cert.image ? (
                    <img
                      src={cert.image}
                      alt={`${cert.name} certificate`}
                      loading="lazy"
                      className="h-full w-full object-contain"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center text-sm text-text-tertiary">
                      {cert.issuer}
                    </div>
                  )}
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <h3 className="font-display text-lg font-medium leading-snug">{cert.name}</h3>
                  <div className="mt-auto flex items-center justify-between gap-3 border-t border-line-soft pt-4">
                    <p className="text-sm text-text-secondary">{cert.issuer}</p>
                    <p className="font-mono text-xs text-text-tertiary">{cert.date}</p>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
