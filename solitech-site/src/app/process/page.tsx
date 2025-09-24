import Link from "next/link";

const steps = [
  {
    slug: "discover",
    title: "Discover",
    summary:
      "We align on goals, audience, and success metrics. Audits and strategy set the foundation.",
  },
  {
    slug: "design",
    title: "Design",
    summary:
      "We map user journeys and produce high-fidelity interfaces with component systems.",
  },
  {
    slug: "build",
    title: "Build",
    summary:
      "We ship production-grade code with CI, analytics, and performance baked in.",
  },
  {
    slug: "scale",
    title: "Scale",
    summary:
      "We iterate with data. Add features, optimize conversions, and support growth.",
  },
];

export const metadata = {
  title: "Process | Solitech Solutions",
  description:
    "Our delivery process: Discover, Design, Build, and Scale. A proven, collaborative way to ship results.",
};

export default function ProcessPage() {
  return (
    <div className="relative">
      <div className="ai-grid" aria-hidden />
      <section className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-16 pb-10">
        <h1
          className="text-3xl sm:text-4xl font-bold neon-text"
          style={{ fontFamily: "var(--font-orbitron)" }}
        >
          Our Process
        </h1>
        <p className="mt-3 max-w-3xl text-[color:rgb(210_214_255_/_0.85)]">
          A transparent, collaborative approach that keeps momentum high and outcomes clear.
        </p>
      </section>

      <section className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-20">
        <ol className="grid gap-6 sm:gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <li key={s.slug} className="card p-6 sm:p-7">
              <div className="text-sm text-[color:rgb(210_214_255_/_0.7)]">Step {i + 1}</div>
              <h2 className="mt-1 text-lg sm:text-xl font-semibold text-white">{s.title}</h2>
              <p className="mt-2 text-sm text-[color:rgb(210_214_255_/_0.8)]">{s.summary}</p>
              <div className="mt-6">
                <Link href={`/process/${s.slug}`} className="btn-secondary inline-flex items-center">
                  Learn More
                </Link>
              </div>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}
