import Link from "next/link";
import { ProjectCard } from "@/components/project-card";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { featuredProjects } from "@/lib/projects";
import { process, services } from "@/lib/services";

const stats = [
  { value: "9+", label: "Years in practice" },
  { value: "60+", label: "Projects shipped" },
  { value: "14", label: "Industries served" },
  { value: "100", label: "Performance, as a habit" },
];

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="mx-auto max-w-6xl px-6 pb-24 pt-40 md:pb-32 md:pt-56">
        <Reveal>
          <p className="text-sm uppercase tracking-[0.2em] text-brass">
            Independent web design studio
          </p>
        </Reveal>
        <Reveal delay={80}>
          <h1 className="font-display mt-6 max-w-4xl text-5xl leading-[1.05] tracking-tight text-ivory md:text-7xl">
            Websites built to be read, remembered, and returned to.
          </h1>
        </Reveal>
        <Reveal delay={160}>
          <p className="mt-8 max-w-xl text-lg text-muted">
            Novirell is a small studio for companies that care about the
            details. We design brand identities, websites, and digital products
            — then build them properly.
          </p>
        </Reveal>
        <Reveal delay={240}>
          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              href="/contact"
              className="rounded-full bg-ivory px-8 py-3 font-medium text-ink transition-colors hover:bg-brass"
            >
              Start a project
            </Link>
            <Link
              href="/work"
              className="rounded-full border border-line px-8 py-3 text-ivory transition-colors hover:border-brass hover:text-brass"
            >
              See the work
            </Link>
          </div>
        </Reveal>
      </section>

      {/* Stats */}
      <section className="border-y border-line">
        <div className="mx-auto grid max-w-6xl grid-cols-2 divide-line px-6 md:grid-cols-4 md:divide-x">
          {stats.map((stat, index) => (
            <Reveal key={stat.label} delay={index * 60} className="py-10 md:px-8 md:first:pl-0">
              <p className="font-display text-4xl text-ivory">{stat.value}</p>
              <p className="mt-2 text-sm text-muted">{stat.label}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Selected work */}
      <section className="mx-auto max-w-6xl px-6 py-24 md:py-32">
        <SectionHeading
          eyebrow="Selected work"
          title="A few projects we’re proud to put our name under"
          description="Every engagement is different, but the standard is the same: work that still looks considered years after launch."
        />
        <div className="mt-14 grid gap-x-8 gap-y-16 md:grid-cols-2">
          {featuredProjects.map((project, index) => (
            <Reveal key={project.slug} delay={(index % 2) * 80}>
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-14">
          <Link
            href="/work"
            className="text-brass underline-offset-4 transition-colors hover:text-ivory hover:underline"
          >
            View all work →
          </Link>
        </Reveal>
      </section>

      {/* Services */}
      <section className="border-t border-line">
        <div className="mx-auto max-w-6xl px-6 py-24 md:py-32">
          <SectionHeading
            eyebrow="What we do"
            title="Four disciplines, one standard of craft"
          />
          <div className="mt-14 divide-y divide-line border-y border-line">
            {services.map((service) => (
              <Reveal key={service.number}>
                <div className="grid gap-4 py-8 md:grid-cols-[6rem_16rem_1fr] md:gap-8">
                  <span className="text-sm text-brass">{service.number}</span>
                  <h3 className="font-display text-2xl tracking-tight text-ivory">
                    {service.name}
                  </h3>
                  <p className="max-w-xl text-muted">{service.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-14">
            <Link
              href="/services"
              className="text-brass underline-offset-4 transition-colors hover:text-ivory hover:underline"
            >
              Explore services →
            </Link>
          </Reveal>
        </div>
      </section>

      {/* Process */}
      <section className="border-t border-line">
        <div className="mx-auto max-w-6xl px-6 py-24 md:py-32">
          <SectionHeading
            eyebrow="How we work"
            title="A process without surprises"
            description="Clear phases, written briefs, and real pages early — so the final site is a confirmation, not a reveal."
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

      {/* Testimonial */}
      <section className="border-t border-line">
        <div className="mx-auto max-w-6xl px-6 py-24 md:py-32">
          <Reveal>
            <figure className="mx-auto max-w-3xl text-center">
              <blockquote className="font-display text-2xl leading-snug tracking-tight text-ivory md:text-4xl">
                “They treated our website like a product, not a poster. Two
                years on, it still feels ahead of everyone else in our
                industry.”
              </blockquote>
              <figcaption className="mt-8 text-sm text-muted">
                Managing partner, Meridian — private equity
              </figcaption>
            </figure>
          </Reveal>
        </div>
      </section>
    </>
  );
}
