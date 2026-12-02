import { Brain, Database, HardDrives, Network, PuzzlePiece, Sparkle } from "@phosphor-icons/react";
import { identityCards, type IdentityCard } from "@/data/identity";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

const ICONS: Record<IdentityCard["icon"], typeof Brain> = {
  brain: Brain,
  sparkle: Sparkle,
  server: HardDrives,
  database: Database,
  network: Network,
  puzzle: PuzzlePiece,
};

export default function Identity() {
  return (
    <section className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading index="03" label="Engineering focus" title="Where I spend my engineering effort" />

        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {identityCards.map((card, i) => {
            const Icon = ICONS[card.icon];
            return (
              <Reveal key={card.title} delay={(i % 3) * 0.04}>
                <div className="surface-card hover-card flex h-full flex-col p-6">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-line bg-surface-2 text-text-tertiary">
                    <Icon size={18} />
                  </div>
                  <h3 className="mt-5 font-display text-base font-medium">{card.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                    {card.description}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
