import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact | Solitech Solutions",
  description:
    "Get in touch to discuss your project. Schedule a call or send a message about websites, AI automations, or SaaS development.",
};

export default function ContactPage() {
  return (
    <div className="relative">
      <div className="ai-grid" aria-hidden />
      <section className="relative mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 pt-16 pb-8">
        <h1
          className="text-3xl sm:text-4xl font-bold neon-text"
          style={{ fontFamily: "var(--font-orbitron)" }}
        >
          Contact
        </h1>
        <p className="mt-3 text-[color:rgb(210_214_255_/_0.85)]">
          Ready to build? Tell us about your goals — websites, automations, or SaaS. We’ll follow up within 1 business day.
        </p>

        <div className="mt-6 flex flex-wrap gap-4">
          <a href="/contact" className="btn-primary inline-flex items-center">
            Schedule a Call
          </a>
          <a href="/services" className="btn-secondary inline-flex items-center">
            Explore Services
          </a>
        </div>
      </section>

      <section className="relative mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 pb-20">
        <ContactForm />
      </section>
    </div>
  );
}
