import Link from "next/link";
import { ArrowRight, Wrench } from "lucide-react";
import Button from "@/components/ui/Button";
import SmartImage from "@/components/ui/SmartImage";
import { partsCategories } from "@/data/partsCategories";

const heroImage: string | null = null;
const featured = partsCategories.slice(0, 5);

export default function PartsPromo() {
  return (
    <section className="border-y border-carbon-700/50 bg-carbon-900">
      <div className="mx-auto max-w-content px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:items-center">
          {/* Metin */}
          <div>
            <p className="mb-3 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.25em] text-accent">
              <Wrench className="h-4 w-4" aria-hidden="true" />
              Motor Parçaları &amp; Aksesuarları
            </p>
            <h2 className="font-display text-3xl font-bold text-bone sm:text-4xl">
              Motosikletinizi Tamamlayın
            </h2>
            <p className="mt-4 max-w-lg text-base leading-relaxed text-bone-muted">
              Bakım ürünlerinden performans parçalarına, aydınlatmadan korumaya:
              motosikletinizin ihtiyacı olan her şey tek adreste.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button href="/motor-parcalari">
                Parçaları İncele
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
              <Link
                href="/motor-parcalari/parca-talebi"
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-carbon-700 bg-carbon-850 px-7 py-3.5 text-base font-semibold text-bone transition-all duration-300 hover:border-bone/40 hover:bg-carbon-800"
              >
                Uyumlu Parçayı Sor
              </Link>
            </div>
          </div>

          {/* Görsel */}
          <div className="relative aspect-[16/10] overflow-hidden rounded-xl border border-carbon-700/60">
            <SmartImage
              src={heroImage}
              alt="Motosiklet parçaları ve atölye görseli"
              sizes="(max-width: 1024px) 100vw, 50vw"
              placeholderLabel="Atölye / parça görseli eklenecek"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-carbon-950/50 to-transparent" />
          </div>
        </div>

        {/* Seçili kategoriler */}
        <div className="mt-14 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {featured.map((cat) => (
            <Link
              key={cat.slug}
              href={`/motor-parcalari#${cat.slug}`}
              className="group rounded-xl border border-carbon-700/70 bg-carbon-850 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-accent/50"
            >
              <h3 className="font-display text-sm font-bold text-bone transition-colors group-hover:text-accent">
                {cat.name}
              </h3>
              <p className="mt-2 text-xs leading-snug text-bone-muted line-clamp-2">
                {cat.description}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
