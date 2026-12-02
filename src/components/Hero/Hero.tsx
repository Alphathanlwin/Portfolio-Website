import { motion, useReducedMotion } from "motion/react";
import { ArrowUpRight } from "@phosphor-icons/react";
import HeroPreview from "./HeroPreview";

export default function Hero() {
  const reduced = useReducedMotion();

  return (
    <section id="top" className="relative flex min-h-screen items-center py-28 sm:py-32">
      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-16 px-6 lg:grid-cols-[1fr_1fr] lg:gap-12">
        <motion.div
          initial={reduced ? false : { opacity: 0, y: 12 }}
          animate={reduced ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="section-index">01 — Introduction</p>

          <h1 className="mt-6 font-display text-4xl font-medium leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
            Applied AI for farms, health, and civic systems
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-text-secondary sm:text-lg">
            Computer Science student at UIT. I turn models into APIs and interfaces people can
            actually use — from crop intelligence to dental screening.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-lg bg-text-primary px-5 py-3 text-sm font-medium text-void transition-colors hover:opacity-85"
            >
              View work
              <ArrowUpRight size={16} />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-lg border border-line bg-surface px-5 py-3 text-sm font-medium transition-colors hover-card"
            >
              Get in touch
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={reduced ? false : { opacity: 0, y: 12 }}
          animate={reduced ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: reduced ? 0 : 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="flex justify-center lg:justify-end"
        >
          <HeroPreview />
        </motion.div>
      </div>
    </section>
  );
}
