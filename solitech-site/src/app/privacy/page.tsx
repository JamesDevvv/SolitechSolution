export const metadata = {
  title: "Privacy Policy | Solitech Solutions",
  description:
    "Learn how Solitech Solutions collects, uses, and protects your information.",
};

export default function PrivacyPage() {
  return (
    <article className="relative">
      <div className="ai-grid" aria-hidden />
      <div className="relative mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 pt-16 pb-20">
        <header>
          <h1
            className="text-3xl sm:text-4xl font-bold neon-text"
            style={{ fontFamily: "var(--font-orbitron)" }}
          >
            Privacy Policy
          </h1>
          <p className="mt-3 text-[color:rgb(210_214_255_/_0.85)]">
            Your trust matters. This page outlines the data we collect and how we use it.
          </p>
        </header>

        <section className="mt-8 prose prose-invert prose-headings:text-white prose-p:opacity-90 max-w-none">
          <h2>Information We Collect</h2>
          <p>
            We may collect personal information you provide (such as name, email, company, and message details)
            when you submit forms. We may also collect basic analytics data (e.g., page views, device and
            browser type) to improve the site.
          </p>

          <h2>How We Use Information</h2>
          <ul>
            <li>Responding to inquiries and providing services</li>
            <li>Improving site performance, content, and usability</li>
            <li>Security, diagnostics, and preventing abuse</li>
          </ul>

          <h2>Data Sharing</h2>
          <p>
            We do not sell your information. We may share data with service providers who help us operate the
            site or deliver services, under appropriate data protection terms.
          </p>

          <h2>Security</h2>
          <p>
            We implement reasonable safeguards to protect your information. No method of transmission or storage
            is 100% secure; we continuously work to improve our practices.
          </p>

          <h2>Your Choices</h2>
          <p>
            You may request access, correction, or deletion of your personal information. Contact us for requests
            or questions regarding privacy.
          </p>

          <h2>Updates</h2>
          <p>
            We may update this policy from time to time. Changes will be posted on this page with an updated
            effective date.
          </p>

          <h2>Contact</h2>
          <p>
            For privacy questions, please reach out via our contact page.
          </p>
        </section>
      </div>
    </article>
  );
}
