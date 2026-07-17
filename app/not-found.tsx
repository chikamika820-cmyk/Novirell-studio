import Link from "next/link";

export default function NotFound() {
  return (
    <section className="mx-auto flex max-w-6xl flex-col items-start px-6 pb-24 pt-40 md:pt-56">
      <p className="text-sm uppercase tracking-[0.2em] text-wine">404</p>
      <h1 className="font-display mt-6 max-w-2xl text-4xl leading-[1.1] tracking-tight text-ink md:text-6xl">
        Diese Seite gibt es nicht — dein Blick verdient trotzdem das Beste
      </h1>
      <p className="mt-6 max-w-md text-muted">
        Die Adresse ist vielleicht vertippt oder die Seite wurde entfernt.
        Alles Aktuelle findest du auf der Startseite.
      </p>
      <Link
        href="/"
        className="mt-10 rounded-full bg-wine px-8 py-3 font-medium text-cream transition-colors hover:bg-wine-deep"
      >
        Zurück zum Studio
      </Link>
    </section>
  );
}
