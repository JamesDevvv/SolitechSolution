import Link from "next/link";

const steps = [
  {
    slug: "discover",
    title: "Discover",
    summary:
      "We align on goals, audience, and success metrics. Audits and strategy set the foundation.",
    points: [
      "Stakeholder workshop",
      "Tech + content audit",
      "Requirements & scope",
      "Roadmap & success metrics",
    ],
  },
  {
    slug: "design",
    title: "Design",
    summary:
      "We map user journeys and produce high-fidelity interfaces with component systems.",
    points: [
      "Wireframes & flows",
      "Design system & tokens",
      "Interactive prototypes",
      "Content & SEO planning",
    ],
  },
  {
    slug: "build",
    title: "Build",
    summary:
      "We ship production-grade code with CI, analytics, and performance baked in.",
    points: [
      "Next.js + Tailwind",
      "Automations & integrations",
      "QA, a11y, perf checks",
      "Staging + launch plan",
    ],
  },
  {
    slug: "scale",
    title: "Scale",
    summary:
      "We iterate with data. Add features, optimize conversions, and support growth.",
    points: [
      "Analytics & insights",
      "A/B testing & CRO",
      "SLA & maintenance",
      "Feature roadmap",
    ],
  },
];

export default function HowWeWork() {
  return (
    <section className="relative py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <header className="max-w-3xl">
          <h2
            className="text-2xl sm:text-3xl font-semibold neon-text"
            style={{ fontFamily: "var(--font-orbitron)" }}
          >
            How We Work
          </h2>
          <p className="mt-3 text-[color:rgb(210_214_255_/_0.85)]">
            A proven, collaborative process to deliver outcomes — not just features.
          </p>
        </header>

        <ol className="mt-10 grid gap-6 sm:gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, idx) => (
            <li key={s.slug} className="card p-6 sm:p-7 flex flex-col">
              <div className="text-sm text-[color:rgb(210_214_255_/_0.7)]">Step {idx + 1}</div>
              <h3 className="mt-1 text-lg sm:text-xl font-semibold text-white">{s.title}</h3>
              <p className="mt-2 text-sm text-[color:rgb(210_214_255_/_0.8)]">{s.summary}</p>
              <ul className="mt-4 space-y-2 text-sm text-[color:rgb(210_214_255_/_0.75)]">
                {s.points.map((p) => (
                  <li key={p} className="flex items-start gap-2">
                    <span className="mt-[6px] h-1.5 w-1.5 rounded-full" style={{ background: "var(--neon-violet)" }} />
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-6">
                <Link href={`/process/${s.slug}`} className="btn-secondary inline-flex items-center">
                  Learn More
                </Link>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
