import { useState } from "react";
import { Medal, Pause, Play } from "@phosphor-icons/react";
import { useReducedMotion } from "motion/react";
import { awards, type Award } from "@/data/awards";
import { Reveal } from "@/components/ui/Reveal";

const years = awards.map((a) => Number(a.date)).filter(Number.isFinite);
const span = years.length
  ? `${Math.min(...years)}/${String(Math.max(...years)).slice(-2)}`
  : "";

function AwardCard({ award, index, duplicate }: { award: Award; index: number; duplicate: boolean }) {
  return (
    <figure
      tabIndex={duplicate ? -1 : 0}
      aria-hidden={duplicate || undefined}
      aria-label={`${award.title}, ${award.event}, ${award.date}. ${award.detail}`}
      className="award-card group"
    >
      {award.image ? (
        <img
          src={award.image}
          alt={award.event}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04] group-focus-within:scale-[1.04]"
        />
      ) : (
        <div className="bg-grid flex h-full w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-surface-2 via-surface to-abyss p-6 text-center">
          <Medal size={40} weight="duotone" className="text-accent/80" />
          <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-text-tertiary">
            Photo coming soon
          </span>
        </div>
      )}

      <span className="absolute left-4 top-4 font-mono text-[10px] tracking-[0.18em] text-slate-300/80">
        {String(index + 1).padStart(2, "0")}
      </span>
      <span className="absolute right-4 top-3 rounded-full border border-white/15 bg-black/45 px-2.5 py-1 font-mono text-[10px] text-slate-200 backdrop-blur">
        {award.date}
      </span>

      <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#05070d] via-[#05070d]/85 to-transparent px-5 pb-5 pt-14">
        <h3 className="font-display text-base font-medium leading-snug text-white">{award.title}</h3>
        <p className="mt-1 text-xs leading-snug text-slate-300">{award.event}</p>
        <p className="mt-0 max-h-0 -translate-y-2 overflow-hidden text-xs leading-relaxed text-slate-400 opacity-0 transition-all duration-500 group-hover:mt-2 group-hover:max-h-24 group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:mt-2 group-focus-within:max-h-24 group-focus-within:translate-y-0 group-focus-within:opacity-100">
          {award.detail}
        </p>
      </figcaption>
    </figure>
  );
}

export default function Awards() {
  const [paused, setPaused] = useState(false);
  const reduced = useReducedMotion();

  return (
    <section id="awards" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <Reveal>
            <p className="section-index">08 — Achievements</p>
            <h2 className="mt-5 font-display text-3xl font-medium leading-tight tracking-tight sm:text-4xl">
              Proof, not promises.
            </h2>
          </Reveal>

          <Reveal delay={0.04}>
            <div className="flex flex-col items-start gap-1 sm:items-end">
              <span className="font-mono text-xs tracking-[0.14em] text-text-secondary">
                {String(awards.length).padStart(2, "0")} — {span}
              </span>
              {reduced ? (
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-text-tertiary">
                  Motion reduced
                </span>
              ) : (
                <button
                  type="button"
                  onClick={() => setPaused((v) => !v)}
                  aria-pressed={paused}
                  className="group flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-text-tertiary transition-colors hover:text-accent"
                >
                  {paused ? <Play size={12} aria-hidden="true" /> : <Pause size={12} aria-hidden="true" />}
                  {paused ? "Resume" : "Hover to pause"}
                </button>
              )}
            </div>
          </Reveal>
        </div>
      </div>

      <Reveal delay={0.06}>
        <div className="awards-viewport relative mt-12 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)]">
          <div className={`awards-track ${paused ? "is-paused" : ""}`}>
            <div className="awards-group">
              {awards.map((award, i) => (
                <AwardCard key={`${award.event}-a`} award={award} index={i} duplicate={false} />
              ))}
            </div>
            <div className="awards-group" aria-hidden="true">
              {awards.map((award, i) => (
                <AwardCard key={`${award.event}-b`} award={award} index={i} duplicate />
              ))}
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
