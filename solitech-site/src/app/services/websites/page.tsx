import Link from "next/link";

export const metadata = {
  title: "Custom Business Websites | Solitech Solutions",
  description:
    "Responsive, modern, conversion-focused business websites. Corporate sites with Next.js & Tailwind, Shopify e‑commerce with custom checkout, and animated portfolios.",
};

export default function WebsitesService() {
  return (
    <div className="relative">
      <div className="ai-grid" aria-hidden />
      <section className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-16 pb-8">
        <h1
          className="text-3xl sm:text-4xl font-bold neon-text"
          style={{ fontFamily: "var(--font-orbitron)" }}
        >
          Custom Business Websites
        </h1>
        <p className="mt-3 max-w-3xl text-[color:rgb(210_214_255_/_0.85)]">
          Fast, accessible, and designed to convert. We build premium websites using Next.js and
          TailwindCSS with SEO and analytics baked in from day one.
        </p>
        <div className="mt-6 flex flex-wrap gap-3 text-sm">
          <span className="px-3 py-1 rounded-full border border-white/10 bg-white/5">
            Next.js (App Router)
          </span>
          <span className="px-3 py-1 rounded-full border border-white/10 bg-white/5">TailwindCSS</span>
          <span className="px-3 py-1 rounded-full border border-white/10 bg-white/5">Vercel</span>
          <span className="px-3 py-1 rounded-full border border-white/10 bg-white/5">SEO + Analytics</span>
          <span className="px-3 py-1 rounded-full border border-white/10 bg-white/5">CMS (Sanity/Contentful)</span>
        </div>
      </section>

      <section className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-16">
        <div className="grid gap-6 lg:grid-cols-3">
          <article className="card p-6 sm:p-7">
            <h2 className="text-xl font-semibold text-white">Corporate Website</h2>
            <p className="mt-2 text-sm text-[color:rgb(210_214_255_/_0.82)]">
              Built with Next.js + Tailwind and optimized for SEO, performance, and accessibility.
              Flexible content blocks enable fast publishing.
            </p>
            <ul className="mt-4 space-y-2 text-sm text-[color:rgb(210_214_255_/_0.75)]">
              <li className="flex items-start gap-2">
                <span className="mt-[6px] h-1.5 w-1.5 rounded-full" style={{ background: "var(--neon-blue)" }} />
                <span>SEO-ready metadata, schema, and sitemaps</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-[6px] h-1.5 w-1.5 rounded-full" style={{ background: "var(--neon-blue)" }} />
                <span>Blog/news with CMS integration (Sanity/Contentful)</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-[6px] h-1.5 w-1.5 rounded-full" style={{ background: "var(--neon-blue)" }} />
                <span>Analytics and privacy-friendly tracking</span>
              </li>
            </ul>
          </article>

          <article className="card p-6 sm:p-7">
            <h2 className="text-xl font-semibold text-white">E‑commerce Store</h2>
            <p className="mt-2 text-sm text-[color:rgb(210_214_255_/_0.82)]">
              Shopify foundation with a custom storefront, optimized product discovery, and bespoke
              checkout UX.
            </p>
            <ul className="mt-4 space-y-2 text-sm text-[color:rgb(210_214_255_/_0.75)]">
              <li className="flex items-start gap-2">
                <span className="mt-[6px] h-1.5 w-1.5 rounded-full" style={{ background: "var(--neon-blue)" }} />
                <span>Headless Shopify + Next.js storefront</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-[6px] h-1.5 w-1.5 rounded-full" style={{ background: "var(--neon-blue)" }} />
                <span>Custom checkout and upsell flows</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-[6px] h-1.5 w-1.5 rounded-full" style={{ background: "var(--neon-blue)" }} />
                <span>AI recommendations &amp; search integrations</span>
              </li>
            </ul>
          </article>

          <article className="card p-6 sm:p-7">
            <h2 className="text-xl font-semibold text-white">Portfolio Website</h2>
            <p className="mt-2 text-sm text-[color:rgb(210_214_255_/_0.82)]">
              Sleek, minimal, and animated. Put your work front-and-center with delightful motion and
              microinteractions.
            </p>
            <ul className="mt-4 space-y-2 text-sm text-[color:rgb(210_214_255_/_0.75)]">
              <li className="flex items-start gap-2">
                <span className="mt-[6px] h-1.5 w-1.5 rounded-full" style={{ background: "var(--neon-blue)" }} />
                <span>Scroll-based animations and 3D accents</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-[6px] h-1.5 w-1.5 rounded-full" style={{ background: "var(--neon-blue)" }} />
                <span>Case-study templates and CMS control</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-[6px] h-1.5 w-1.5 rounded-full" style={{ background: "var(--neon-blue)" }} />
                <span>Optimized images and video embeds</span>
              </li>
            </ul>
          </article>
        </div>

        <div className="mt-10 flex flex-wrap gap-4">
          <Link href="/contact" className="btn-primary inline-flex items-center">Start Your Project</Link>
          <Link href="/projects" className="btn-secondary inline-flex items-center">See Related Projects</Link>
        </div>
      </section>
    </div>
  );
}
