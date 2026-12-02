import { motion, useReducedMotion } from "motion/react";
import {
  ArrowDown,
  ArrowUpRight,
  Envelope,
  GithubLogo,
  LinkedinLogo,
} from "@phosphor-icons/react";
import { socials } from "@/data/nav";
import HeroPreview from "./HeroPreview";
import HeroScene from "./HeroScene";

const SOCIALS = [
  { label: "GitHub", href: socials.github, icon: GithubLogo },
  { label: "LinkedIn", href: socials.linkedin, icon: LinkedinLogo },
  { label: "Email", href: `mailto:${socials.email}`, icon: Envelope },
];

export default function Hero() {
  const reduced = useReducedMotion();

  return (
    <section id="top" className="hero-shell relative isolate flex min-h-[100svh] items-center overflow-hidden">
      <div className="hero-glow absolute inset-0 -z-20" aria-hidden="true" />
      <div className="hero-grid absolute inset-0 -z-20" aria-hidden="true" />
      <div className="absolute inset-0 -z-10 opacity-95" aria-hidden="true">
        <HeroScene />
      </div>
      <div className="hero-vignette absolute inset-0 -z-10" aria-hidden="true" />

      <div className="mx-auto w-full max-w-6xl px-6 pb-28 pt-36 sm:pt-40">
        <motion.div
          initial={reduced ? false : { opacity: 0, y: 16 }}
          animate={reduced ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-2xl"
        >
          <p className="hero-eyebrow">
            <span className="live-dot" aria-hidden="true" />
            AI Engineer <span className="opacity-40">·</span> Builder <span className="opacity-40">·</span> CS @ UIT
          </p>

          <h1 className="mt-7 font-display text-[clamp(2.6rem,6.6vw,5.25rem)] font-medium leading-[0.98] tracking-[-0.045em]">
            <span className="block">I build intelligent</span>
            <span className="block">systems for the</span>
            <span className="block text-gradient">real world.</span>
          </h1>

          <p className="mt-7 max-w-xl text-base leading-relaxed text-slate-300/90 sm:text-lg">
            Computer Science student at the University of Information Technology, building
            AI-powered products across machine learning, LLMs, computer vision, and full-stack systems.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <a href="#projects" className="btn-glow group">
              View my work
              <ArrowUpRight size={17} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
            <a href="#contact" className="btn-glass">
              Let&apos;s connect
            </a>
            <a href={socials.resume} target="_blank" rel="noreferrer" className="btn-plain">
              Resume <ArrowUpRight size={14} />
            </a>
          </div>

          <div className="mt-10 flex items-center gap-2">
            {SOCIALS.map(({ label, href, icon: Icon }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel={href.startsWith("http") ? "noreferrer" : undefined}
                aria-label={label}
                className="icon-btn"
              >
                <Icon size={17} weight="regular" aria-hidden="true" />
              </a>
            ))}
            <span className="ml-3 hidden font-mono text-[11px] uppercase tracking-[0.18em] text-slate-500 sm:inline">
              Open to collaborations
            </span>
          </div>
        </motion.div>
      </div>

      <div className="pointer-events-none absolute bottom-14 right-6 hidden w-72 xl:block" aria-hidden="true">
        <HeroPreview />
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-7 flex justify-center" aria-hidden="true">
        <span className="scroll-cue flex flex-col items-center gap-2 font-mono text-[10px] uppercase tracking-[0.3em] text-slate-500">
          Scroll
          <ArrowDown size={13} />
        </span>
      </div>
    </section>
  );
}
