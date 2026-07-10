import type { Metadata } from "next";
import Link from "next/link";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { process, services } from "@/lib/services";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Brand identity, web design, development, and product design — the services Novirell Studio offers and how each engagement runs.",
};

const engagements = [
  {
    name: "Fixed scope",
    description:
      "A defined project with a written brief, a fixed price, and a launch date we commit to. Best for new sites, rebrands, and product launches.",
  },
  {
    name: "Monthly partnership",
    description:
      "A retained slice of the studio each month for design and development — for teams that want the site to keep improving after launch.",
  },
];

export default function ServicesPage() {
  return (
    <>
      <section className="mx-auto max-w-6xl px-6 pb-24 pt-40 md:pt-48">
        <Reveal>
          <p className="text-sm uppercase tracking-[0.2em] text-brass">Services</p>
          <h1 className="font-display mt-6 max-w-3xl text-4xl leading-[1.1] tracking-tight text-ivory md:text-6xl">
            Everything a considered web presence needs
          </h1>
          <p className="mt-6 max-w-xl text-muted">
            We keep the studio deliberately small and the offer deliberately
            focused. Four disciplines, practised together, so nothing gets lost
            between a brand and its build.
          </p>
        </Reveal>

        <div className="mt-20 grid gap-8 md:grid-cols-2">
          {services.map((service, index) => (
            <Reveal key={service.number} delay={(index % 2) * 80}>
              <div className="h-full rounded-lg border border-line bg-raised p-8">
                <span className="text-sm text-brass">{service.number}</span>
                <h2 className="font-display mt-4 text-3xl tracking-tight text-ivory">
                  {service.name}
                </h2>
                <p className="mt-4 text-muted">{service.description}</p>
                <ul className="mt-6 space-y-2 border-t border-line pt-6">
                  {service.deliverables.map((deliverable) => (
                    <li key={deliverable} className="text-sm text-ivory/80">
                      — {deliverable}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="border-t border-line">
        <div className="mx-auto max-w-6xl px-6 py-24 md:py-32">
          <SectionHeading
            eyebrow="Process"
            title="Four phases, no surprises"
            description="The same rhythm on every project, whatever the size — you always know which phase we’re in and what comes next."
          />
          <div className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {process.map((step, index) => (
              <Reveal key={step.number} delay={index * 60}>
                <p className="font-display text-5xl text-ivory/15">{step.number}</p>
                <h3 className="mt-4 text-lg font-medium text-ivory">{step.name}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {step.description}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-line">
        <div className="mx-auto max-w-6xl px-6 py-24 md:py-32">
          <SectionHeading
            eyebrow="Working together"
            title="Two ways to engage the studio"
          />
          <div className="mt-14 grid gap-8 md:grid-cols-2">
            {engagements.map((engagement, index) => (
              <Reveal key={engagement.name} delay={index * 80}>
                <div className="h-full rounded-lg border border-line p-8">
                  <h3 className="font-display text-2xl tracking-tight text-ivory">
                    {engagement.name}
                  </h3>
                  <p className="mt-4 text-muted">{engagement.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-14">
            <Link
              href="/contact"
              className="inline-block rounded-full bg-ivory px-8 py-3 font-medium text-ink transition-colors hover:bg-brass"
            >
              Discuss your project
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
