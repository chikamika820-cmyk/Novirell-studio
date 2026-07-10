import Link from "next/link";
import { navigation, site } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto max-w-6xl px-6 py-20 md:py-28">
        <p className="text-sm uppercase tracking-[0.2em] text-muted">
          New business
        </p>
        <a
          href={`mailto:${site.email}`}
          className="font-display mt-4 inline-block text-3xl tracking-tight text-ivory transition-colors hover:text-brass sm:text-5xl md:text-6xl"
        >
          {site.email}
        </a>
        <p className="mt-6 max-w-md text-muted">
          Tell us where your brand should be in a year — we’ll reply within two
          business days with honest thoughts on how to get there.
        </p>

        <div className="mt-16 flex flex-col justify-between gap-8 border-t border-line pt-8 md:flex-row md:items-end">
          <div>
            <p className="font-display text-lg text-ivory">
              Novirell<span className="text-brass">.</span>
            </p>
            <p className="mt-2 text-sm text-muted">{site.location}</p>
          </div>
          <nav aria-label="Footer">
            <ul className="flex flex-wrap gap-x-8 gap-y-2">
              {navigation.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-muted transition-colors hover:text-ivory"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <p className="text-sm text-muted">
            © {new Date().getFullYear()} {site.name}
          </p>
        </div>
      </div>
    </footer>
  );
}
