import { useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "motion/react";
import emailjs from "@emailjs/browser";
import { ArrowUpRight, EnvelopeSimple, GithubLogo, LinkedinLogo } from "@phosphor-icons/react";
import { socials } from "@/data/nav";
import { Reveal } from "@/components/ui/Reveal";

type Status = "idle" | "sending" | "sent" | "error";

const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;
const configured = Boolean(SERVICE_ID && TEMPLATE_ID && PUBLIC_KEY);

const inputClass =
  "w-full rounded-lg border border-line bg-surface-2 px-4 py-3 text-sm text-text-primary outline-none transition-colors placeholder:text-text-tertiary focus:border-accent-line";

export default function Contact() {
  const [status, setStatus] = useState<Status>("idle");

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;

    if (!configured) {
      const data = new FormData(form);
      const subject = encodeURIComponent(`Portfolio message from ${data.get("name")}`);
      const body = encodeURIComponent(
        `${data.get("message")}\n\nReply to: ${data.get("email")}`
      );
      window.location.href = `mailto:${socials.email}?subject=${subject}&body=${body}`;
      return;
    }

    setStatus("sending");
    try {
      await emailjs.sendForm(SERVICE_ID, TEMPLATE_ID, form, { publicKey: PUBLIC_KEY });
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  };

  return (
    <section id="contact" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-5xl px-6">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
          <div>
            <Reveal>
              <p className="section-index">10 — Contact</p>
            </Reveal>
            <Reveal delay={0.04}>
              <h2 className="mt-5 font-display text-3xl font-medium leading-tight tracking-tight sm:text-4xl">
                Open to AI engineering roles and collaborations
              </h2>
            </Reveal>
            <Reveal delay={0.08}>
              <p className="mt-5 max-w-sm text-base leading-relaxed text-text-secondary">
                Internships, graduate roles, and projects where applied AI has to work end to end.
              </p>
            </Reveal>

            <Reveal delay={0.12} className="mt-10 flex flex-col gap-3">
              <a
                href={`mailto:${socials.email}`}
                className="flex items-center gap-3 text-sm text-text-secondary transition-colors hover:text-text-primary"
              >
                <EnvelopeSimple size={16} /> {socials.email}
              </a>
              <a
                href={socials.github}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 text-sm text-text-secondary transition-colors hover:text-text-primary"
              >
                <GithubLogo size={16} /> GitHub
              </a>
              <a
                href={socials.linkedin}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 text-sm text-text-secondary transition-colors hover:text-text-primary"
              >
                <LinkedinLogo size={16} /> LinkedIn
              </a>
            </Reveal>
          </div>

          <Reveal delay={0.08}>
            <form onSubmit={handleSubmit} className="surface-card p-6 sm:p-8">
              <div className="space-y-6">
                <div>
                  <label htmlFor="name" className="mb-2 block text-xs text-text-secondary">
                    Name
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    autoComplete="name"
                    className={inputClass}
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="mb-2 block text-xs text-text-secondary">
                    Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    className={inputClass}
                    placeholder="you@email.com"
                  />
                </div>
                <div>
                  <label htmlFor="message" className="mb-2 block text-xs text-text-secondary">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={4}
                    className={`${inputClass} resize-none`}
                    placeholder="What are you building?"
                  />
                </div>

                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-text-primary px-6 py-3.5 text-sm font-medium text-void transition-opacity hover:opacity-85 disabled:opacity-60"
                >
                  {status === "sending" ? (
                    "Sending..."
                  ) : (
                    <>
                      Send message
                      <ArrowUpRight size={15} />
                    </>
                  )}
                </button>

                <AnimatePresence>
                  {status === "sent" && (
                    <motion.p
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      role="status"
                      className="text-xs text-accent-ink"
                    >
                      Message sent — I'll get back to you soon
                    </motion.p>
                  )}
                  {status === "error" && (
                    <motion.p
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      role="alert"
                      className="text-xs text-danger"
                    >
                      Couldn't send right now — email me directly at{" "}
                      <a href={`mailto:${socials.email}`} className="underline">
                        {socials.email}
                      </a>
                    </motion.p>
                  )}
                </AnimatePresence>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
