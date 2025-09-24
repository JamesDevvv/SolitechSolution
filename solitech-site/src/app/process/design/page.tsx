export const metadata = {
  title: "Process — Design | Solitech Solutions",
  description:
    "Design systems, high-fidelity UI, content strategy, and interactive prototypes that bring your product to life.",
};

export default function DesignProcess() {
  return (
    <div className="relative">
      <div className="ai-grid" aria-hidden />
      <section className="relative mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 pt-16 pb-10">
        <h1
          className="text-3xl sm:text-4xl font-bold neon-text"
          style={{ fontFamily: "var(--font-orbitron)" }}
        >
          Design
        </h1>
        <p className="mt-3 text-[color:rgb(210_214_255_/_0.85)]">
          We translate strategy into a premium user experience. From design tokens to polished flows,
          every screen serves a clear purpose.
        </p>
      </section>

      <section className="relative mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 pb-16">
        <div className="grid gap-6 md:grid-cols-2">
          <article className="card p-6 sm:p-7">
            <h2 className="text-xl font-semibold text-white">Design System</h2>
            <ul className="mt-3 space-y-2 text-sm text-[color:rgb(210_214_255_/_0.8)]">
              <li>Tokens: color, type, spacing, radii, shadows</li>
              <li>Reusable components and guidelines</li>
              <li>Dark‑mode and accessibility baked in</li>
            </ul>
          </article>
          <article className="card p-6 sm:p-7">
            <h2 className="text-xl font-semibold text-white">High‑Fidelity UI</h2>
            <ul className="mt-3 space-y-2 text-sm text-[color:rgb(210_214_255_/_0.8)]">
              <li>Pixel‑perfect layouts and states</li>
              <li>Microinteractions and motion design</li>
              <li>Responsive breakpoints and variants</li>
            </ul>
          </article>
          <article className="card p-6 sm:p-7">
            <h2 className="text-xl font-semibold text-white">Content &amp; SEO</h2>
            <ul className="mt-3 space-y-2 text-sm text-[color:rgb(210_214_255_/_0.8)]">
              <li>Information architecture and page mapping</li>
              <li>Copywriting and on‑page SEO best practices</li>
              <li>Blog/article templates and governance</li>
            </ul>
          </article>
          <article className="card p-6 sm:p-7">
            <h2 className="text-xl font-semibold text-white">Prototyping &amp; Testing</h2>
            <ul className="mt-3 space-y-2 text-sm text-[color:rgb(210_214_255_/_0.8)]">
              <li>Interactive prototypes for feedback</li>
              <li>User tests and acceptance reviews</li>
              <li>Design handoff with annotations</li>
            </ul>
          </article>
        </div>
      </section>
    </div>
  );
}
