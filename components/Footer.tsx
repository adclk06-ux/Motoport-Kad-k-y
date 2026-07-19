import Link from "next/link";
import { Instagram, Facebook, Youtube, Twitter, MapPin, Phone, Mail, Clock } from "lucide-react";
import Logo from "@/components/Logo";
import { siteConfig, phoneLink } from "@/config/site";

const socialItems = [
  { key: "instagram", label: "Instagram", Icon: Instagram },
  { key: "facebook", label: "Facebook", Icon: Facebook },
  { key: "youtube", label: "YouTube", Icon: Youtube },
  { key: "x", label: "X", Icon: Twitter },
] as const;

export default function Footer() {
  return (
    <footer className="border-t border-carbon-700/60 bg-carbon-900 pb-24 lg:pb-0">
      <div className="mx-auto max-w-content px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Marka */}
          <div>
            <Logo />
            <p className="mt-4 text-sm leading-relaxed text-bone-muted">
              Kadıköy&apos;de motosiklet ekipmanı ve aksesuarında güvenilir
              adres. Doğru ekipman, doğru beden ve uzman danışmanlık.
            </p>
            <ul className="mt-5 flex items-center gap-3">
              {socialItems.map(({ key, label, Icon }) => {
                const href = siteConfig.social[key];
                if (!href) return null;
                return (
                  <li key={key}>
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={label}
                      className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-carbon-700 text-bone-muted transition-all duration-300 hover:border-accent hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                    >
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Hızlı bağlantılar */}
          <nav aria-label="Hızlı bağlantılar">
            <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-bone">
              Hızlı Bağlantılar
            </h3>
            <ul className="mt-4 space-y-2.5">
              {siteConfig.nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-bone-muted transition-colors duration-300 hover:text-bone focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* İletişim */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-bone">
              İletişim
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-bone-muted">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                <span>{siteConfig.contact.address}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                <a
                  href={phoneLink()}
                  className="transition-colors hover:text-bone"
                >
                  {siteConfig.contact.phone}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="transition-colors hover:text-bone"
                >
                  {siteConfig.contact.email}
                </a>
              </li>
            </ul>
          </div>

          {/* Çalışma saatleri */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-bone">
              Çalışma Saatleri
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-bone-muted">
              {siteConfig.hours.map((h) => (
                <li key={h.days} className="flex items-start gap-2.5">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                  <span>
                    <span className="block text-bone">{h.days}</span>
                    {h.hours}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Alt satır */}
        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-carbon-700/60 pt-6 sm:flex-row sm:items-center">
          <p className="text-xs text-bone-faint">
            © {new Date().getFullYear()} {siteConfig.name}. Tüm hakları saklıdır.
          </p>
          <nav aria-label="Yasal bağlantılar">
            <ul className="flex flex-wrap items-center gap-x-5 gap-y-2">
              {siteConfig.legalNav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-xs text-bone-faint transition-colors duration-300 hover:text-bone-muted"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
    </footer>
  );
}
