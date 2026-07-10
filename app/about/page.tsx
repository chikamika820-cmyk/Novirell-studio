import type { Metadata } from "next";
import Link from "next/link";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "Novirell Studio is a small, independent web design studio in Vienna, working with clients worldwide.",
};

const values = [
  {
    name: "Craft over volume",
    description:
      "We take on a handful of projects at a time. Fewer clients means every detail gets the attention a launch deserves.",
  },
  {
    name: "Clarity over decoration",
    description:
      "A website is something people read. We design for comprehension first, and let the beauty come from restraint.",
  },
  {
    name: "Longevity over trend",
    description:
      "Trends date faster than domains expire. We aim for work that looks deliberate in five years, not just this quarter.",
  },
  {
    name: "Partnership over handoff",
    description:
      "The best sites are tended, not shipped. Most of our clients stay with us long after launch — that is the model working.",
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="mx-auto max-w-6xl px-6 pb-24 pt-40 md:pt-48">
        <Reveal>
          <p className="text-sm uppercase tracking-[0.2em] text-brass">About</p>
          <h1 className="font-display mt-6 max-w-3xl text-4xl leading-[1.1] tracking-tight text-ivory md:text-6xl">
            A small studio, on purpose
          </h1>
        </Reveal>
        <div className="mt-12 grid gap-12 md:grid-cols-[1fr_20rem]">
          <Reveal delay={80}>
            <div className="max-w-2xl space-y-6 text-lg text-ivory/85">
              <p>
                Novirell began as a simple frustration: too many capable
                companies represented online by websites that undersold them —
                loud where they should be confident, generic where they should
                be distinct.
              </p>
              <p>
                So we built a studio around the opposite instinct. Small teams,
                long attention spans, and an insistence that design and
                engineering happen at the same table. The designers who set the
                type are in the room when it ships.
              </p>
              <p>
                Today we work from {site.location.toLowerCase()}, with clients
                ranging from single-partner practices to funded product teams.
                The common thread is never industry — it is a client who cares
                how things are made.
              </p>
            </div>
          </Reveal>
          <Reveal delay={160}>
            <dl className="space-y-6 border-l border-line pl-8">
              <div>
                <dt className="text-sm text-muted">Founded</dt>
                <dd className="font-display mt-1 text-2xl text-ivory">2017</dd>
              </div>
              <div>
                <dt className="text-sm text-muted">Based in</dt>
                <dd className="font-display mt-1 text-2xl text-ivory">Vienna</dd>
              </div>
              <div>
                <dt className="text-sm text-muted">Projects shipped</dt>
                <dd className="font-display mt-1 text-2xl text-ivory">60+</dd>
              </div>
              <div>
                <dt className="text-sm text-muted">Client retention</dt>
                <dd className="font-display mt-1 text-2xl text-ivory">4+ yrs avg.</dd>
              </div>
            </dl>
          </Reveal>
        </div>
      </section>

      <section className="border-t border-line">
        <div className="mx-auto max-w-6xl px-6 py-24 md:py-32">
          <SectionHeading
            eyebrow="What we believe"
            title="The principles behind every project"
          />
          <div className="mt-14 grid gap-x-8 gap-y-12 md:grid-cols-2">
            {values.map((value, index) => (
              <Reveal key={value.name} delay={(index % 2) * 80}>
                <h3 className="font-display text-2xl tracking-tight text-ivory">
                  {value.name}
                </h3>
                <p className="mt-3 max-w-prose text-muted">{value.description}</p>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-16">
            <Link
              href="/contact"
              className="inline-block rounded-full border border-line px-8 py-3 text-ivory transition-colors hover:border-brass hover:text-brass"
            >
              Work with us
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
