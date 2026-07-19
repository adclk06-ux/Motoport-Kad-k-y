"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Phone, MapPin } from "lucide-react";
import Logo from "@/components/Logo";
import { siteConfig, phoneLink } from "@/config/site";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ease-smooth ${
        scrolled
          ? "border-b border-carbon-700/60 bg-carbon-950/90 backdrop-blur-md"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-content items-center justify-between px-4 sm:px-6 lg:h-20 lg:px-8">
        <Logo />

        {/* Masaüstü menü */}
        <nav aria-label="Ana menü" className="hidden lg:block">
          <ul className="flex items-center gap-8">
            {siteConfig.nav.map((item) => {
              const active =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={`relative py-2 text-sm font-medium tracking-wide transition-colors duration-300 hover:text-bone focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent ${
                      active ? "text-bone" : "text-bone-muted"
                    }`}
                    aria-current={active ? "page" : undefined}
                  >
                    {item.label}
                    <span
                      className={`absolute -bottom-0.5 left-0 h-px bg-accent transition-all duration-300 ease-smooth ${
                        active ? "w-full" : "w-0"
                      }`}
                      aria-hidden="true"
                    />
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Masaüstü aksiyonlar */}
        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={siteConfig.contact.directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg border border-carbon-700 px-4 py-2 text-sm font-medium text-bone-muted transition-all duration-300 hover:border-bone/40 hover:text-bone focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            <MapPin className="h-4 w-4" aria-hidden="true" />
            Yol Tarifi Al
          </a>
          <a
            href={phoneLink()}
            className="inline-flex items-center gap-2 rounded-lg bg-accent px-4 py-2 text-sm font-semibold text-bone transition-all duration-300 hover:bg-accent-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
            Bizi Ara
          </a>
        </div>

        {/* Mobil menü butonu */}
        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-bone transition-colors hover:bg-carbon-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent lg:hidden"
          aria-expanded={open}
          aria-controls="mobil-menu"
          aria-label={open ? "Menüyü kapat" : "Menüyü aç"}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? (
            <X className="h-6 w-6" aria-hidden="true" />
          ) : (
            <Menu className="h-6 w-6" aria-hidden="true" />
          )}
        </button>
      </div>

      {/* Mobil menü */}
      <div
        id="mobil-menu"
        className={`lg:hidden ${open ? "block" : "hidden"} border-t border-carbon-700/60 bg-carbon-950/95 backdrop-blur-md`}
      >
        <nav aria-label="Mobil menü" className="px-4 py-6 sm:px-6">
          <ul className="flex flex-col gap-1">
            {siteConfig.nav.map((item) => {
              const active =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={`block rounded-lg px-4 py-3 text-base font-medium transition-colors duration-300 ${
                      active
                        ? "bg-carbon-800 text-bone"
                        : "text-bone-muted hover:bg-carbon-850 hover:text-bone"
                    }`}
                    aria-current={active ? "page" : undefined}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
          <div className="mt-6 flex flex-col gap-3">
            <a
              href={siteConfig.contact.directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-carbon-700 px-4 py-3 text-sm font-medium text-bone transition-colors hover:border-bone/40"
            >
              <MapPin className="h-4 w-4" aria-hidden="true" />
              Yol Tarifi Al
            </a>
            <a
              href={phoneLink()}
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-accent px-4 py-3 text-sm font-semibold text-bone transition-colors hover:bg-accent-hover"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              Bizi Ara
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}
