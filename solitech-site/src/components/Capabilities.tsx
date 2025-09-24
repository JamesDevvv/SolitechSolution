import Link from "next/link";

const services = [
  {
    title: "Custom Business Websites",
    description:
      "Responsive, modern, and conversion-focused websites tailored to your business.",
    href: "/services/websites",
    points: [
      "Corporate Website (Next.js, Tailwind, SEO-ready)",
      "E‑commerce Store (Shopify + custom checkout)",
      "Portfolio Website (minimal, animated)",
    ],
  },
  {
    title: "AI Automations",
    description:
      "Save time with smart automations across workflows, CRM, and data operations.",
    href: "/services/automations",
    points: [
      "Automated Lead Scoring (HubSpot + AI)",
      "Invoice Processing Bot (Zapier + OpenAI)",
      "Chatbot for Customer Support",
    ],
  },
  {
    title: "SaaS Development",
    description:
      "We design and build scalable SaaS apps powered by Next.js and APIs.",
    href: "/services/saas",
    points: [
      "Analytics Dashboard SaaS",
      "Project Management Tool",
      "Custom API‑driven Platform",
    ],
  },
];

export default function Capabilities() {
  return (
    <section className="relative py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <header className="max-w-3xl">
          <h2
            className="text-2xl sm:text-3xl font-semibold neon-text"
            style={{ fontFamily: "var(--font-orbitron)" }}
          >
            Capabilities
          </h2>
          <p className="mt-3 text-[color:rgb(210_214_255_/_0.85)]">
            From premium websites to AI automations and full SaaS platforms, we help you move faster with reliable engineering and thoughtful design.
          </p>
        </header>

        <div className="mt-10 grid gap-6 sm:gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <div key={s.title} className="card p-6 sm:p-7 flex flex-col justify-between">
              <div>
                <h3 className="text-lg sm:text-xl font-semibold text-white">{s.title}</h3>
                <p className="mt-2 text-sm text-[color:rgb(210_214_255_/_0.8)]">{s.description}</p>
                <ul className="mt-4 space-y-2 text-sm text-[color:rgb(210_214_255_/_0.75)]">
                  {s.points.map((p) => (
                    <li key={p} className="flex items-start gap-2">
                      <span className="mt-[6px] h-1.5 w-1.5 rounded-full" style={{ background: "var(--neon-blue)" }} />
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-6">
                <Link href={s.href} className="btn-secondary inline-flex items-center">
                  Learn More
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
