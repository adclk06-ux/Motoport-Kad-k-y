import Link from "next/link";
import { ArrowRight } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import SmartImage from "@/components/ui/SmartImage";
import Button from "@/components/ui/Button";
import { featuredProducts } from "@/data/products";
import { brands } from "@/data/brands";

export default function FeaturedProducts() {
  return (
    <section className="mx-auto max-w-content px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
      <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
        <SectionHeading
          eyebrow="Öne Çıkanlar"
          title="Öne Çıkan Ürünler"
          description="Seçili ürünler mağazamızda sizi bekliyor. Detaylı bilgi ve deneme için bize ulaşın."
        />
        <Button href="/urunler" variant="secondary" className="shrink-0">
          Tüm Ürünler
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Button>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {featuredProducts.map((product) => (
          <article
            key={product.id}
            className="group overflow-hidden rounded-xl border border-carbon-700/70 bg-carbon-850 transition-all duration-300 ease-smooth hover:-translate-y-1 hover:border-accent/50"
          >
            <div className="relative aspect-square overflow-hidden">
              <SmartImage
                src={product.image}
                alt={product.name}
                className="object-cover transition-transform duration-500 ease-smooth group-hover:scale-105"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                placeholderLabel="Ürün görseli eklenecek"
              />
            </div>
            <div className="p-5">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
                {product.category}
              </p>
              <h3 className="mt-2 font-display text-base font-bold text-bone">
                {product.name}
              </h3>
              <Link
                href="/iletisim"
                className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-bone-muted transition-colors duration-300 hover:text-bone focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                Detay Al
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </article>
        ))}
      </div>

      {/* Markalar şeridi */}
      <div className="mt-20">
        <p className="text-center text-xs font-semibold uppercase tracking-[0.25em] text-bone-faint">
          Çalıştığımız Markalar
        </p>
        <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {brands.map((brand) => (
            <Link
              key={brand.slug}
              href="/markalar"
              className="flex h-20 items-center justify-center rounded-xl border border-carbon-700/60 bg-carbon-900 px-6 text-sm font-medium text-bone-faint transition-all duration-300 hover:border-bone/30 hover:text-bone-muted focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              {brand.name}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
