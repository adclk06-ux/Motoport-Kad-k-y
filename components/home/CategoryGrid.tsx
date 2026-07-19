import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import SmartImage from "@/components/ui/SmartImage";
import { categories } from "@/data/categories";

export default function CategoryGrid() {
  return (
    <section className="mx-auto max-w-content px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
      <SectionHeading
        eyebrow="Ürün Kategorileri"
        title="İhtiyacın Olan Her Ekipman"
        description="Kasktan bota, korumadan aksesuara — sürüşünüzü güvenle tamamlayan ekipmanların tamamı tek adreste."
      />

      <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {categories.map((cat, i) => (
          <Link
            key={cat.slug}
            href={`/urunler#${cat.slug}`}
            className="group relative overflow-hidden rounded-xl border border-carbon-700/70 bg-carbon-850 transition-all duration-300 ease-smooth hover:-translate-y-1 hover:border-accent/50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            style={{ animationDelay: `${i * 60}ms` }}
          >
            <div className="relative aspect-[16/10] overflow-hidden">
              <SmartImage
                src={cat.image}
                alt={cat.name}
                className="object-cover transition-transform duration-500 ease-smooth group-hover:scale-105"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                placeholderLabel={`${cat.name} görseli eklenecek`}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-carbon-950/70 to-transparent" />
            </div>
            <div className="p-6">
              <div className="flex items-center justify-between">
                <h3 className="font-display text-lg font-bold text-bone">
                  {cat.name}
                </h3>
                <ArrowUpRight
                  className="h-5 w-5 text-bone-faint transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent"
                  aria-hidden="true"
                />
              </div>
              <p className="mt-2 text-sm leading-relaxed text-bone-muted">
                {cat.description}
              </p>
              <span className="mt-4 inline-block text-sm font-semibold text-accent transition-colors duration-300 group-hover:text-accent-hover">
                İncele
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
