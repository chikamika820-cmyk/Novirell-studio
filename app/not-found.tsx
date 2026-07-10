import Link from "next/link";

export default function NotFound() {
  return (
    <section className="mx-auto flex max-w-6xl flex-col items-start px-6 pb-24 pt-40 md:pt-56">
      <p className="text-sm uppercase tracking-[0.2em] text-brass">404</p>
      <h1 className="font-display mt-6 max-w-2xl text-4xl leading-[1.1] tracking-tight text-ivory md:text-6xl">
        This page moved on without leaving a redirect
      </h1>
      <p className="mt-6 max-w-md text-muted">
        The address may be mistyped, or the page has been retired. Everything
        current is one click away.
      </p>
      <Link
        href="/"
        className="mt-10 rounded-full bg-ivory px-8 py-3 font-medium text-ink transition-colors hover:bg-brass"
      >
        Back to the studio
      </Link>
    </section>
  );
}
