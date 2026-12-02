import { Reveal } from "@/components/ui/Reveal";

const INTERESTS = [
  "Machine Learning",
  "Generative AI",
  "LLM Applications",
  "Computer Vision",
  "RAG Systems",
  "AI Agents",
  "Backend Engineering",
  "Data & Intelligent Systems",
];

export default function About() {
  return (
    <section id="about" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div>
            <Reveal>
              <p className="section-index">02 — About</p>
            </Reveal>
            <Reveal delay={0.04}>
              <h2 className="mt-5 font-display text-3xl font-medium leading-tight tracking-tight sm:text-4xl">
                I turn AI concepts into working software
              </h2>
            </Reveal>
          </div>

          <div className="space-y-6">
            <Reveal>
              <p className="text-base leading-relaxed text-text-secondary sm:text-lg">
                I'm a Computer Science student at the University of Information Technology
                focused on AI engineering. Most of my time goes into taking models, retrieval, and
                agents and turning them into full-stack products rather than isolated notebooks.
              </p>
            </Reveal>
            <Reveal delay={0.04}>
              <p className="text-base leading-relaxed text-text-secondary sm:text-lg">
                I like understanding systems end to end — how a model's output becomes an API
                response, and that response becomes an interface someone can use. That pull toward
                the whole stack keeps me building instead of just studying theory.
              </p>
            </Reveal>

            <Reveal delay={0.08}>
              <p className="flex flex-wrap gap-x-3 gap-y-2 pt-2 text-sm text-text-secondary">
                {INTERESTS.map((interest, i) => (
                  <span key={interest}>
                    {i > 0 && <span className="mr-3 text-text-tertiary">·</span>}
                    {interest}
                  </span>
                ))}
              </p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
