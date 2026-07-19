import { Phone, MessageCircle, MapPin } from "lucide-react";
import { siteConfig, phoneLink, whatsappLink } from "@/config/site";

/** Mobil cihazlarda ekranın altına sabitlenen iletişim çubuğu. */
export default function MobileContactBar() {
  return (
    <div
      className="fixed inset-x-0 bottom-0 z-40 border-t border-carbon-700/60 bg-carbon-950/95 backdrop-blur-md lg:hidden"
      role="navigation"
      aria-label="Hızlı iletişim"
    >
      <div className="grid grid-cols-3 divide-x divide-carbon-700/60">
        <a
          href={phoneLink()}
          className="flex flex-col items-center gap-1 py-3 text-bone-muted transition-colors hover:text-bone focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-accent"
        >
          <Phone className="h-5 w-5 text-accent" aria-hidden="true" />
          <span className="text-[11px] font-medium tracking-wide">Ara</span>
        </a>
        <a
          href={whatsappLink("Merhaba, ürünleriniz hakkında bilgi almak istiyorum.")}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center gap-1 py-3 text-bone-muted transition-colors hover:text-bone focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-accent"
        >
          <MessageCircle className="h-5 w-5 text-accent" aria-hidden="true" />
          <span className="text-[11px] font-medium tracking-wide">WhatsApp</span>
        </a>
        <a
          href={siteConfig.contact.directionsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center gap-1 py-3 text-bone-muted transition-colors hover:text-bone focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-accent"
        >
          <MapPin className="h-5 w-5 text-accent" aria-hidden="true" />
          <span className="text-[11px] font-medium tracking-wide">Yol Tarifi</span>
        </a>
      </div>
    </div>
  );
}
