import Link from "next/link";

const posts = [
  {
    slug: "ai-automations-save-time",
    title: "Why AI Automations Save Businesses 30+ Hours Weekly",
    excerpt:
      "From lead scoring to invoice processing, see how automation compounds time savings and reduces errors.",
  },
  {
    slug: "nextjs-vs-traditional",
    title: "Next.js vs Traditional Websites — Which is Better?",
    excerpt:
      "Explore performance, SEO, and developer velocity differences to decide what fits your roadmap.",
  },
  {
    slug: "saas-recurring-revenue",
    title: "How SaaS Can Unlock Recurring Revenue Models",
    excerpt:
      "Turn services into productized revenue with multi-tenant architectures, usage-based pricing, and more.",
  },
];

export const metadata = {
  title: "Learning Hub | Solitech Solutions",
  description: "Insights on AI, web engineering, and SaaS strategy for modern teams.",
};

export default function LearnPage() {
  return (
    <div className="relative">
      <div className="ai-grid" aria-hidden />
      <section className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-16 pb-10">
        <h1
          className="text-3xl sm:text-4xl font-bold neon-text"
          style={{ fontFamily: "var(--font-orbitron)" }}
        >
          Learning Hub
        </h1>
        <p className="mt-3 max-w-3xl text-[color:rgb(210_214_255_/_0.85)]">
          Practical articles that help you plan, ship, and grow with AI and modern web stacks.
        </p>
      </section>

      <section className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-20">
        <div className="grid gap-6 sm:gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((p) => (
            <article key={p.slug} className="card p-6 sm:p-7 flex flex-col">
              <h2 className="text-lg sm:text-xl font-semibold text-white">{p.title}</h2>
              <p className="mt-2 text-sm text-[color:rgb(210_214_255_/_0.8)]">{p.excerpt}</p>
              <div className="mt-6">
                <Link href={`/learn/${p.slug}`} className="btn-secondary inline-flex items-center">
                  Read Article
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
