import { MapPin, Phone, Clock, MessageCircle, Navigation } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import { siteConfig, phoneLink, whatsappLink } from "@/config/site";
import { getGooglePlaceData } from "@/lib/google-place";

export default async function ContactSection() {
  const place = await getGooglePlaceData();
  const hasGoogleMap =
    !!process.env.GOOGLE_MAPS_API_KEY && !!process.env.GOOGLE_PLACE_ID;

  return (
    <section className="border-t border-carbon-700/50 bg-carbon-900">
      <div className="mx-auto max-w-content px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <SectionHeading
          eyebrow="İletişim"
          title="Kadıköy'deyiz — Bekleriz"
          description="Sorularınız için arayın, yazın ya da doğrudan mağazamıza uğrayın."
        />

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-2">
          {/* Bilgiler */}
          <div className="space-y-5">
            <div className="flex items-start gap-4 rounded-xl border border-carbon-700/70 bg-carbon-850 p-5">
              <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
              <div>
                <h3 className="text-sm font-semibold text-bone">Adres</h3>
                <p className="mt-1 text-sm leading-relaxed text-bone-muted">
                  {siteConfig.contact.address}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 rounded-xl border border-carbon-700/70 bg-carbon-850 p-5">
              <Phone className="mt-0.5 h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
              <div>
                <h3 className="text-sm font-semibold text-bone">Telefon</h3>
                <a
                  href={phoneLink()}
                  className="mt-1 block text-sm text-bone-muted transition-colors hover:text-bone"
                >
                  {siteConfig.contact.phone}
                </a>
              </div>
            </div>

            <div className="rounded-xl border border-carbon-700/70 bg-carbon-850 p-5">
              <div className="flex items-start gap-4">
                <Clock className="mt-0.5 h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
                <div className="flex-1">
                  <h3 className="text-sm font-semibold text-bone">
                    Çalışma Saatleri
                  </h3>
                  {place?.weekdayHours && place.weekdayHours.length > 0 ? (
                    <>
                      {place.isOpen !== null && (
                        <div className="mt-3 flex flex-wrap items-center gap-2 text-sm">
                          <span
                            className={`inline-flex h-2.5 w-2.5 rounded-full ${
                              place.isOpen ? "bg-emerald-500" : "bg-red-500"
                            }`}
                            aria-hidden="true"
                          />
                          <strong
                            className={
                              place.isOpen ? "text-emerald-400" : "text-red-400"
                            }
                          >
                            {place.isOpen ? "Şu anda açık" : "Şu anda kapalı"}
                          </strong>
                          {!place.isOpen && place.nextOpenAt && (
                            <span className="text-bone-muted">
                              — {place.nextOpenAt}
                            </span>
                          )}
                        </div>
                      )}
                      <ul className="mt-4 space-y-2 text-sm text-bone-muted">
                        {place.weekdayHours.map((line) => {
                          const isToday = line
                            .toLowerCase()
                            .startsWith(place.todayName.toLowerCase());
                          return (
                            <li
                              key={line}
                              className={`flex items-start justify-between gap-4 ${
                                isToday ? "text-accent" : ""
                              }`}
                            >
                              <span className={isToday ? "font-semibold" : ""}>
                                {line.split(":")[0]}
                              </span>
                              <span>
                                {line.includes(":")
                                  ? line.split(":").slice(1).join(":").trim()
                                  : ""}
                              </span>
                            </li>
                          );
                        })}
                      </ul>
                    </>
                  ) : (
                    <div className="mt-3 space-y-3">
                      <p className="text-sm text-bone-muted">
                        Güncel çalışma saatleri için bizi arayın.
                      </p>
                      <a
                        href={phoneLink()}
                        className="inline-flex items-center justify-center gap-2 rounded-lg bg-accent px-5 py-2.5 text-sm font-semibold text-bone transition-all duration-300 hover:bg-accent-hover"
                      >
                        <Phone className="h-4 w-4" aria-hidden="true" />
                        Ara
                      </a>
                    </div>
                  )}
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <a
                href={phoneLink()}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg bg-accent px-5 py-3 text-sm font-semibold text-bone transition-all duration-300 hover:bg-accent-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                Ara
              </a>
              <a
                href={whatsappLink("Merhaba, bilgi almak istiyorum.")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg border border-carbon-700 bg-carbon-850 px-5 py-3 text-sm font-semibold text-bone transition-all duration-300 hover:border-bone/40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                WhatsApp
              </a>
              <a
                href={siteConfig.contact.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg border border-carbon-700 bg-carbon-850 px-5 py-3 text-sm font-semibold text-bone transition-all duration-300 hover:border-bone/40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                <Navigation className="h-4 w-4" aria-hidden="true" />
                Yol Tarifi
              </a>
            </div>
          </div>

          {/* Harita */}
          <div className="overflow-hidden rounded-xl border border-carbon-700/70">
            {hasGoogleMap ? (
              <iframe
                src={siteConfig.contact.mapsEmbedUrl}
                title="Motoport Kadıköy konumu — Google Maps"
                className="h-full min-h-[380px] w-full grayscale-[40%]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            ) : (
              <div className="flex h-full min-h-[380px] w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-carbon-800 to-carbon-900 p-8 text-center">
                <MapPin className="h-8 w-8 text-bone-faint" aria-hidden="true" />
                <p className="text-sm text-bone-faint">
                  Google Maps haritası gösterimi için ortam değişkenlerini
                  ayarlayın.
                  <br />
                  <span className="text-xs">(GOOGLE_MAPS_API_KEY, GOOGLE_PLACE_ID)</span>
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
