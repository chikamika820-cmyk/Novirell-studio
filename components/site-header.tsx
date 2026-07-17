"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { navigation, site } from "@/lib/site";

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.documentElement.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled || menuOpen
          ? "glass border-b border-line"
          : "border-b border-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6 md:h-20">
        <Link
          href="/"
          className="font-display text-xl tracking-tight text-ink"
          aria-label="Ouji — Startseite"
        >
          Ouji<span className="text-wine">.</span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Hauptnavigation">
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm text-muted transition-colors hover:text-ink"
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="/#kontakt"
            className="rounded-full bg-wine px-4 py-2 text-sm font-medium text-cream transition-colors hover:bg-wine-deep"
          >
            Termin buchen
          </Link>
        </nav>

        <button
          type="button"
          className="flex h-10 w-10 items-center justify-center text-ink md:hidden"
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span className="sr-only">{menuOpen ? "Menü schließen" : "Menü öffnen"}</span>
          <span aria-hidden className="relative block h-3 w-5">
            <span
              className={`absolute left-0 top-0 h-px w-full bg-current transition-transform duration-300 ${
                menuOpen ? "translate-y-[5.5px] rotate-45" : ""
              }`}
            />
            <span
              className={`absolute bottom-0 left-0 h-px w-full bg-current transition-transform duration-300 ${
                menuOpen ? "-translate-y-[5.5px] -rotate-45" : ""
              }`}
            />
          </span>
        </button>
      </div>

      {menuOpen && (
        <nav
          id="mobile-menu"
          aria-label="Hauptnavigation"
          className="flex h-[calc(100dvh-4rem)] flex-col justify-between border-t border-line bg-cream px-6 py-10 md:hidden"
        >
          <ul className="space-y-2">
            {navigation.map((item, index) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="font-display block py-3 text-4xl text-ink"
                  style={{ transitionDelay: `${index * 40}ms` }}
                  onClick={() => setMenuOpen(false)}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <p className="text-sm text-muted">
            Termine —{" "}
            <a
              href={`mailto:${site.email}`}
              className="text-ink underline underline-offset-4"
            >
              {site.email}
            </a>
          </p>
        </nav>
      )}
    </header>
  );
}
