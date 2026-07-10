import type { Metadata } from "next";
import { ContactForm } from "@/components/contact-form";
import { Reveal } from "@/components/reveal";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Start a project with Novirell Studio — tell us about your brand, website, or product and we’ll reply within two business days.",
};

export default function ContactPage() {
  return (
    <section className="mx-auto max-w-6xl px-6 pb-24 pt-40 md:pb-32 md:pt-48">
      <div className="grid gap-16 lg:grid-cols-[1fr_1.2fr]">
        <Reveal>
          <p className="text-sm uppercase tracking-[0.2em] text-brass">Contact</p>
          <h1 className="font-display mt-6 text-4xl leading-[1.1] tracking-tight text-ivory md:text-6xl">
            Tell us what you’re building
          </h1>
          <p className="mt-6 max-w-md text-muted">
            A few honest sentences beat a formal RFP. Share where the project
            stands, what it should achieve, and when you’d like to launch —
            we’ll reply within two business days.
          </p>
          <dl className="mt-12 space-y-6">
            <div>
              <dt className="text-sm text-muted">Email</dt>
              <dd className="mt-1">
                <a
                  href={`mailto:${site.email}`}
                  className="text-lg text-ivory underline-offset-4 transition-colors hover:text-brass hover:underline"
                >
                  {site.email}
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-sm text-muted">Studio</dt>
              <dd className="mt-1 text-lg text-ivory">{site.location}</dd>
            </div>
            <div>
              <dt className="text-sm text-muted">Availability</dt>
              <dd className="mt-1 text-lg text-ivory">
                Taking on new projects this quarter
              </dd>
            </div>
          </dl>
        </Reveal>
        <Reveal delay={120}>
          <ContactForm />
        </Reveal>
      </div>
    </section>
  );
}
