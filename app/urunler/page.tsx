import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import SmartImage from "@/components/ui/SmartImage";
import { categories } from "@/data/categories";
import { products } from "@/data/products";

export const metadata: Metadata = {
  title: "Ürünler",
  description:
    "Motoport Kadıköy ürün kategorileri: motosiklet kaskı, mont, eldiven, bot, koruma ekipmanları ve aksesuarlar. Kadıköy'de deneyerek satın alın.",
};

export default function ProductsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Ürünler"
        title="Ekipman ve Aksesuarlar"
        description="Tüm kategorilerdeki ürünlerimizi mağazamızda deneyerek inceleyebilirsiniz. Aşağıdaki liste düzenli olarak güncellenmektedir."
      />

      <div className="mx-auto max-w-content px-4 py-16 sm:px-6 lg:px-8">
        {categories.map((cat) => {
          const catProducts = products.filter(
            (p) => p.categorySlug === cat.slug
          );
          return (
            <section
              key={cat.slug}
              id={cat.slug}
              className="scroll-mt-28 border-b border-carbon-700/40 py-12 first:pt-0 last:border-0"
              aria-labelledby={`baslik-${cat.slug}`}
            >
              <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
                <div>
                  <h2
                    id={`baslik-${cat.slug}`}
                    className="font-display text-2xl font-bold text-bone"
                  >
                    {cat.name}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-bone-muted">
                    {cat.description}
                  </p>
                  <Link
                    href="/iletisim"
                    className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-accent transition-colors hover:text-accent-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                  >
                    Stok ve model bilgisi için ulaşın
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>

                <div className="lg:col-span-2">
                  {catProducts.length > 0 ? (
                    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
                      {catProducts.map((product) => (
                        <article
                          key={product.id}
                          className="group overflow-hidden rounded-xl border border-carbon-700/70 bg-carbon-850 transition-all duration-300 ease-smooth hover:-translate-y-1 hover:border-accent/50"
                        >
                          <div className="relative aspect-square overflow-hidden">
                            <SmartImage
                              src={product.image}
                              alt={product.name}
                              className="object-cover transition-transform duration-500 ease-smooth group-hover:scale-105"
                              sizes="(max-width: 640px) 50vw, 25vw"
                              placeholderLabel="Ürün görseli eklenecek"
                            />
                          </div>
                          <div className="p-4">
                            <h3 className="text-sm font-semibold text-bone">
                              {product.name}
                            </h3>
                            {product.brand && (
                              <p className="mt-1 text-xs text-bone-faint">
                                {product.brand}
                              </p>
                            )}
                          </div>
                        </article>
                      ))}
                    </div>
                  ) : (
                    <div className="flex min-h-[160px] items-center justify-center rounded-xl border border-dashed border-carbon-700 bg-carbon-900/50 p-8 text-center">
                      <p className="text-sm text-bone-faint">
                        Bu kategorideki ürünler yakında eklenecek. Güncel model
                        ve stok bilgisi için mağazamıza ulaşabilirsiniz.
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </section>
          );
        })}
      </div>
    </>
  );
}
