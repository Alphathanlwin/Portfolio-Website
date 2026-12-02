import { ArrowUpRight, EnvelopeSimple, GithubLogo, LinkedinLogo } from "@phosphor-icons/react";
import { socials } from "@/data/nav";

export default function Footer() {
  return (
    <footer className="relative border-t border-line py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-6 sm:flex-row sm:items-end">
        <div>
          <p className="font-display text-base font-medium">Aung Thanlwin Oo</p>
          <p className="mt-1 text-xs text-text-tertiary">Computer Science student, UIT · Applied AI</p>
        </div>

        <div className="flex items-center gap-5">
          <a
            href={socials.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="text-text-secondary transition-colors hover:text-text-primary"
          >
            <GithubLogo size={18} />
          </a>
          <a
            href={socials.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="text-text-secondary transition-colors hover:text-text-primary"
          >
            <LinkedinLogo size={18} />
          </a>
          <a
            href={`mailto:${socials.email}`}
            aria-label="Email"
            className="text-text-secondary transition-colors hover:text-text-primary"
          >
            <EnvelopeSimple size={18} />
          </a>
          <a
            href={socials.resume}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-1 text-sm text-text-secondary transition-colors hover:text-text-primary"
          >
            Resume <ArrowUpRight size={13} />
          </a>
        </div>
      </div>
    </footer>
  );
}
