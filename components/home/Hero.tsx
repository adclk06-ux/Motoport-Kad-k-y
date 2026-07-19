import { ArrowRight, MapPin } from "lucide-react";
import Button from "@/components/ui/Button";
import SmartImage from "@/components/ui/SmartImage";
import { siteConfig } from "@/config/site";

/**
 * Hero görseli: public/images/hero.jpg olarak eklendiğinde
 * heroImage değişkenine "/images/hero.jpg" verilmelidir.
 */
const heroImage: string | null = null;

export default function Hero() {
  return (
    <section className="relative flex min-h-[92svh] items-center overflow-hidden">
      {/* Arka plan görseli */}
      <div className="absolute inset-0" aria-hidden="true">
        <SmartImage
          src={heroImage}
          alt=""
          sizes="100vw"
          priority
          placeholderLabel="Sinematik Kadıköy / motosiklet görseli eklenecek"
        />
        {/* Okunabilirlik katmanı */}
        <div className="absolute inset-0 bg-gradient-to-b from-carbon-950/80 via-carbon-950/60 to-carbon-950" />
        <div className="absolute inset-0 bg-gradient-to-r from-carbon-950/70 to-transparent" />
      </div>

      <div className="relative mx-auto w-full max-w-content px-4 pb-20 pt-32 sm:px-6 lg:px-8">
        <div className="max-w-2xl animate-fade-up">
          <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-carbon-700 bg-carbon-900/60 px-4 py-1.5 text-xs font-medium tracking-wide text-bone-muted backdrop-blur-sm">
            <MapPin className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
            Kadıköy, İstanbul — Motosiklet Ekipmanı Mağazası
          </p>
          <h1 className="font-display text-5xl font-extrabold leading-[1.05] tracking-tight text-bone sm:text-6xl lg:text-7xl">
            Yola Güvenle Çık
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-bone-muted">
            Motosiklet ekipmanında kalite, güvenlik ve doğru seçim Motoport
            Kadıköy&apos;de.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:gap-4">
            <Button href="/urunler" size="lg">
              Ürünleri Keşfet
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
            <Button
              href={siteConfig.contact.directionsUrl}
              variant="secondary"
              size="lg"
              external
            >
              Mağazayı Ziyaret Et
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
