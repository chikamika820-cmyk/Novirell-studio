import Link from "next/link";
import { ContactForm } from "@/components/contact-form";
import { HeroScene } from "@/components/hero-scene";
import { ProductArt } from "@/components/product-art";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { TiltCard } from "@/components/tilt-card";
import { products, shades } from "@/lib/products";
import { treatments } from "@/lib/services";
import { site } from "@/lib/site";

const stats = [
  { value: "4.000+", label: "Behandlungen pro Jahr" },
  { value: "6", label: "Farbnuancen, endlos mischbar" },
  { value: "8", label: "Wochen Halt beim Lifting" },
  { value: "4,9★", label: "Durchschnitt aus 700 Bewertungen" },
];

const testimonials = [
  {
    quote:
      "Meine Brauen sehen aus wie gemalt — nur eben nicht gemalt. Die Beratung zur Farbnuance war die beste, die ich je hatte.",
    author: "Lena M., Stammkundin seit 2023",
  },
  {
    quote:
      "Lash Lifting bei Ouji ist mein fester Termin alle acht Wochen. Ich stehe morgens auf und bin fertig geschminkt.",
    author: "Aylin K., Lash-Lifting-Kundin",
  },
  {
    quote:
      "Endlich ein Studio, das Rot- und Beigetöne wirklich versteht. Die Henna Brows wirken weich statt hart — genau mein Look.",
    author: "Charlotte B., Henna-Brows-Kundin",
  },
];

const values = [
  {
    title: "Farbberatung zuerst",
    description:
      "Jede Behandlung beginnt mit Vermessung und Farbabstimmung auf Hautunterton und Haarfarbe — nie von der Stange.",
  },
  {
    title: "Sanfte Rezepturen",
    description:
      "Wir färben ausschließlich mit dermatologisch getesteten, ammoniakarmen Pigmenten und pflegen nach jeder Anwendung nach.",
  },
  {
    title: "Präzision im Detail",
    description:
      "Symmetrie, Härchenrichtung, Übergänge: Wir arbeiten mit der Sorgfalt, mit der man Dinge macht, die man täglich im Spiegel sieht.",
  },
];

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div
          aria-hidden
          className="pointer-events-none absolute -top-32 right-[-10rem] h-[32rem] w-[32rem] rounded-full bg-beige/30 blur-3xl"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute left-[-12rem] top-40 h-[28rem] w-[28rem] rounded-full bg-wine/10 blur-3xl"
        />
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 pb-20 pt-32 md:grid-cols-2 md:pb-28 md:pt-44">
          <div>
            <Reveal>
              <p className="text-sm uppercase tracking-[0.2em] text-wine">
                Studio für Brauen, Wimpern &amp; Farbe
              </p>
            </Reveal>
            <Reveal delay={80}>
              <h1 className="font-display mt-6 text-5xl leading-[1.05] tracking-tight text-ink md:text-7xl">
                Dein Blick.
                <br />
                In <span className="text-wine">Rotwein</span> und{" "}
                <span className="text-beige-deep">Beige</span> perfektioniert.
              </h1>
            </Reveal>
            <Reveal delay={160}>
              <p className="mt-8 max-w-xl text-lg text-muted">
                Ouji färbt, formt und pflegt Augenbrauen und Wimpern — mit
                hautschonenden Pigmenten, präzisem Handwerk und Produkten, die
                den Look zuhause weitertragen.
              </p>
            </Reveal>
            <Reveal delay={240}>
              <div className="mt-10 flex flex-wrap gap-4">
                <Link
                  href="/#kontakt"
                  className="rounded-full bg-wine px-8 py-3 font-medium text-cream transition-colors hover:bg-wine-deep"
                >
                  Termin buchen
                </Link>
                <Link
                  href="/#leistungen"
                  className="rounded-full border border-line bg-card/60 px-8 py-3 text-ink transition-colors hover:border-wine hover:text-wine"
                >
                  Leistungen ansehen
                </Link>
              </div>
            </Reveal>
          </div>
          <Reveal delay={200}>
            <HeroScene />
          </Reveal>
        </div>
      </section>

      {/* Stats */}
      <section className="border-y border-line bg-shell/60">
        <div className="mx-auto grid max-w-6xl grid-cols-2 px-6 md:grid-cols-4 md:divide-x md:divide-line">
          {stats.map((stat, index) => (
            <Reveal key={stat.label} delay={index * 60} className="py-10 md:px-8 md:first:pl-0">
              <p className="font-display text-4xl text-ink">{stat.value}</p>
              <p className="mt-2 text-sm text-muted">{stat.label}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Leistungen */}
      <section id="leistungen" className="scroll-mt-24">
        <div className="mx-auto max-w-6xl px-6 py-24 md:py-32">
          <SectionHeading
            eyebrow="Leistungen"
            title="Färben, Liften, Formen — alles für den Rahmen deiner Augen"
            description="Jede Behandlung beginnt mit einer Farb- und Formberatung. Die Preise gelten inklusive Nachpflege."
          />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {treatments.map((treatment, index) => (
              <Reveal key={treatment.number} delay={(index % 3) * 80}>
                <TiltCard className="h-full rounded-3xl border border-line bg-card p-8 shadow-sm hover:shadow-xl">
                  <div className="tilt-inner flex h-full flex-col">
                    <span className="text-sm text-beige-deep">{treatment.number}</span>
                    <h3 className="font-display mt-4 text-2xl tracking-tight text-ink">
                      {treatment.name}
                    </h3>
                    <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">
                      {treatment.description}
                    </p>
                    <div className="mt-6 flex items-center justify-between border-t border-line pt-4">
                      <span className="text-sm text-muted">{treatment.duration}</span>
                      <span className="font-medium text-wine">{treatment.price}</span>
                    </div>
                  </div>
                </TiltCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Produkte */}
      <section id="produkte" className="scroll-mt-24 border-t border-line bg-shell/60">
        <div className="mx-auto max-w-6xl px-6 py-24 md:py-32">
          <SectionHeading
            eyebrow="Produkte"
            title="Der Look zum Mitnehmen"
            description="Unsere Studio-Linie für zuhause — entwickelt für Farbe, Halt und Pflege zwischen zwei Terminen."
          />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((product, index) => (
              <Reveal key={product.slug} delay={(index % 3) * 80}>
                <TiltCard className="h-full rounded-3xl border border-line bg-card shadow-sm hover:shadow-xl">
                  <div className="tilt-inner flex h-full flex-col p-6">
                    <div className="flex items-center justify-center rounded-2xl bg-gradient-to-b from-shell to-cream py-8">
                      <ProductArt
                        variant={product.variant}
                        tone={product.tone}
                        id={product.slug}
                        className="h-36 w-auto drop-shadow-lg"
                      />
                    </div>
                    <p className="mt-6 text-xs uppercase tracking-[0.2em] text-beige-deep">
                      {product.category}
                    </p>
                    <h3 className="mt-2 text-lg font-medium text-ink">{product.name}</h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">
                      {product.description}
                    </p>
                    <p className="mt-4 font-medium text-wine">{product.price}</p>
                  </div>
                </TiltCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Farbwelten */}
      <section id="farbwelten" className="scroll-mt-24 border-t border-line">
        <div className="mx-auto max-w-6xl px-6 py-24 md:py-32">
          <SectionHeading
            eyebrow="Farbwelten"
            title="Sechs Nuancen, ein Anspruch: Es muss zu dir passen"
            description="Von Tiefschwarz bis Dunkelbeige — alle Töne lassen sich mischen, bis die Nuance sitzt."
          />
          <div className="mt-14 grid grid-cols-2 gap-6 md:grid-cols-3 lg:grid-cols-6">
            {shades.map((shade, index) => (
              <Reveal key={shade.name} delay={index * 60}>
                <TiltCard className="h-full rounded-3xl border border-line bg-card p-5 text-center shadow-sm hover:shadow-xl">
                  <div className="tilt-inner">
                    <div
                      className="mx-auto h-20 w-20 rounded-full shadow-inner"
                      style={{
                        background: `radial-gradient(circle at 35% 30%, ${shade.tone[0]}, ${shade.tone[1]})`,
                      }}
                    />
                    <p className="mt-4 text-sm font-medium text-ink">{shade.name}</p>
                    <p className="mt-1 text-xs leading-relaxed text-muted">
                      {shade.description}
                    </p>
                  </div>
                </TiltCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Über uns */}
      <section id="ueber-uns" className="scroll-mt-24 border-t border-line bg-shell/60">
        <div className="mx-auto grid max-w-6xl gap-12 px-6 py-24 md:grid-cols-2 md:py-32">
          <SectionHeading
            eyebrow="Über Ouji"
            title="Ein kleines Studio mit einer großen Schwäche für Details"
            description="Ouji wurde 2021 in Berlin gegründet — aus der Überzeugung, dass Brauen und Wimpern kein Nebenbei sind, sondern das, was ein Gesicht rahmt."
          />
          <div className="space-y-8 md:pt-4">
            {values.map((value, index) => (
              <Reveal key={value.title} delay={index * 80}>
                <div className="flex gap-5">
                  <span
                    aria-hidden
                    className="mt-1 h-9 w-9 shrink-0 rounded-full bg-gradient-to-br from-wine to-wine-deep"
                  />
                  <div>
                    <h3 className="text-lg font-medium text-ink">{value.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">
                      {value.description}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Kundenstimmen */}
      <section className="border-t border-line">
        <div className="mx-auto max-w-6xl px-6 py-24 md:py-32">
          <SectionHeading eyebrow="Kundenstimmen" title="Was nach dem Blick in den Spiegel bleibt" />
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {testimonials.map((testimonial, index) => (
              <Reveal key={testimonial.author} delay={index * 80}>
                <figure className="flex h-full flex-col rounded-3xl border border-line bg-card p-8 shadow-sm">
                  <blockquote className="flex-1 text-lg leading-relaxed text-ink">
                    „{testimonial.quote}“
                  </blockquote>
                  <figcaption className="mt-6 text-sm text-muted">
                    {testimonial.author}
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Kontakt */}
      <section id="kontakt" className="scroll-mt-24 border-t border-line bg-shell/60">
        <div className="mx-auto grid max-w-6xl gap-12 px-6 py-24 md:grid-cols-[1fr_20rem] md:py-32 lg:grid-cols-[1fr_24rem]">
          <div>
            <SectionHeading
              eyebrow="Kontakt"
              title="Buch dir deinen Termin"
              description="Sag uns, was du dir wünschst — wir antworten innerhalb eines Werktags mit einem Terminvorschlag."
            />
            <Reveal className="mt-12">
              <ContactForm />
            </Reveal>
          </div>
          <Reveal delay={120}>
            <aside className="rounded-3xl border border-line bg-card p-8 shadow-sm">
              <h3 className="text-lg font-medium text-ink">Studio</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                {site.location}
                <br />
                {site.phone}
              </p>
              <h3 className="mt-8 text-lg font-medium text-ink">Öffnungszeiten</h3>
              <ul className="mt-3 space-y-2">
                {site.hours.map((entry) => (
                  <li
                    key={entry.days}
                    className="flex items-baseline justify-between gap-4 text-sm"
                  >
                    <span className="text-muted">{entry.days}</span>
                    <span className="text-ink">{entry.time}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-8 rounded-2xl bg-shell px-4 py-3 text-xs leading-relaxed text-muted">
                Kurzfristige Termine sind oft möglich — ruf einfach an oder
                schreib uns eine Nachricht.
              </p>
            </aside>
          </Reveal>
        </div>
      </section>
    </>
  );
}
