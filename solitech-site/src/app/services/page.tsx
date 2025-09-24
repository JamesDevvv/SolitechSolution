import Link from "next/link";

const services = [
  {
    slug: "websites",
    title: "Custom Business Websites",
    description:
      "Responsive, modern, and conversion-focused websites tailored to your business.",
    bullets: [
      "Corporate Website (Next.js, Tailwind, SEO-ready)",
      "E‑commerce Store (Shopify + custom checkout)",
      "Portfolio Website (minimal, animated)",
    ],
  },
  {
    slug: "automations",
    title: "AI Automations",
    description:
      "Save time with smart automations for workflows, CRM, and data processes.",
    bullets: [
      "Automated Lead Scoring (HubSpot + AI)",
      "Invoice Processing Bot (Zapier + OpenAI)",
      "Chatbot for Customer Support",
    ],
  },
  {
    slug: "saas",
    title: "SaaS Development",
    description:
      "We design and build scalable SaaS apps powered by Next.js and APIs.",
    bullets: [
      "Analytics Dashboard SaaS",
      "Project Management Tool",
      "Custom API‑driven Platform",
    ],
  },
];

export default function ServicesPage() {
  return (
    <div className="relative">
      <div className="ai-grid" aria-hidden />
      <section className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-16 pb-10">
        <h1
          className="text-3xl sm:text-4xl font-bold neon-text"
          style={{ fontFamily: "var(--font-orbitron)" }}
        >
          Services
        </h1>
        <p className="mt-3 max-w-3xl text-[color:rgb(210_214_255_/_0.85)]">
          We combine premium UI with reliable engineering and AI capabilities to ship websites,
          automations, and full SaaS products that drive growth.
        </p>
      </section>

      <section className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-20">
        <div className="grid gap-6 sm:gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <article key={s.slug} className="card p-6 sm:p-7 flex flex-col">
              <h2 className="text-lg sm:text-xl font-semibold text-white">
                {s.title}
              </h2>
              <p className="mt-2 text-sm text-[color:rgb(210_214_255_/_0.82)]">
                {s.description}
              </p>
              <ul className="mt-4 space-y-2 text-sm text-[color:rgb(210_214_255_/_0.75)]">
                {s.bullets.map((b) => (
                  <li key={b} className="flex items-start gap-2">
                    <span
                      className="mt-[6px] h-1.5 w-1.5 rounded-full"
                      style={{ background: "var(--neon-blue)" }}
                    />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-6">
                <Link href={`/services/${s.slug}`} className="btn-secondary inline-flex items-center">
                  Learn More
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
