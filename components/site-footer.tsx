import Link from "next/link";
import { navigation, site } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="border-t border-line bg-shell/60">
      <div className="mx-auto max-w-6xl px-6 py-20 md:py-28">
        <p className="text-sm uppercase tracking-[0.2em] text-muted">
          Termine &amp; Fragen
        </p>
        <a
          href={`mailto:${site.email}`}
          className="font-display mt-4 inline-block text-3xl tracking-tight text-ink transition-colors hover:text-wine sm:text-5xl md:text-6xl"
        >
          {site.email}
        </a>
        <p className="mt-6 max-w-md text-muted">
          Schreib uns, welcher Look dir vorschwebt — wir melden uns innerhalb
          eines Werktags mit einem Terminvorschlag zurück.
        </p>

        <div className="mt-16 flex flex-col justify-between gap-8 border-t border-line pt-8 md:flex-row md:items-end">
          <div>
            <p className="font-display text-lg text-ink">
              Ouji<span className="text-wine">.</span>
            </p>
            <p className="mt-2 text-sm text-muted">{site.location}</p>
            <p className="mt-1 text-sm text-muted">{site.phone}</p>
          </div>
          <nav aria-label="Fußzeile">
            <ul className="flex flex-wrap gap-x-8 gap-y-2">
              {navigation.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-muted transition-colors hover:text-ink"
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
