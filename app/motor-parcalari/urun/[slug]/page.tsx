import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  ArrowRight,
  MessageCircle,
  MapPin,
  Package,
  CheckCircle,
  AlertTriangle,
  Box,
} from "lucide-react";
import Link from "next/link";
import SmartImage from "@/components/ui/SmartImage";
import Button from "@/components/ui/Button";
import { partsProducts } from "@/data/partsProducts";
import { siteConfig, whatsappLink } from "@/config/site";

export function generateStaticParams() {
  return partsProducts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = partsProducts.find((p) => p.slug === slug);
  if (!product) return {};
  return {
    title: `${product.name} | Motor Parçaları`,
    description: `${product.category} kategorisinde ${product.name} parça detayları ve uyumluluk bilgisi.`,
  };
}

export default async function PartDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = partsProducts.find((p) => p.slug === slug);
  if (!product) notFound();

  const related = partsProducts.filter((p) =>
    product.relatedProductIds.includes(p.id)
  );

  const specs = product.specs ? Object.entries(product.specs) : [];

  return (
    <section className="mx-auto max-w-content px-4 pb-20 pt-28 sm:px-6 lg:pb-28 lg:pt-36">
      {/* Breadcrumb */}
      <nav className="mb-6 text-sm text-bone-faint" aria-label="Breadcrumb">
        <ol className="flex flex-wrap items-center gap-2">
          <li>
            <Link href="/" className="transition-colors hover:text-bone">
              Ana Sayfa
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li>
            <Link
              href="/motor-parcalari"
              className="transition-colors hover:text-bone"
            >
              Motor Parçaları
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li className="text-bone" aria-current="page">
            {product.name}
          </li>
        </ol>
      </nav>

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
        {/* Görsel */}
        <div className="relative aspect-square overflow-hidden rounded-2xl border border-carbon-700/70">
          <SmartImage
            src={product.image}
            alt={product.name}
            sizes="(max-width: 1024px) 100vw, 50vw"
            placeholderLabel="Ürün görseli eklenecek"
          />
        </div>

        {/* Bilgiler */}
        <div className="flex flex-col">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-accent">
            {product.category}
          </p>
          <h1 className="mt-2 font-display text-3xl font-bold text-bone sm:text-4xl">
            {product.name}
          </h1>
          {product.brand && (
            <p className="mt-2 text-sm text-bone-muted">
              Marka: <span className="text-bone">{product.brand}</span>
            </p>
          )}
          {product.partNumber && (
            <p className="mt-1 text-sm text-bone-muted">
              Ürün Kodu: <span className="text-bone">{product.partNumber}</span>
            </p>
          )}

          <div className="mt-6 rounded-xl border border-accent/30 bg-accent/5 p-4 text-sm text-bone-muted">
            <div className="flex items-start gap-2.5">
              <AlertTriangle
                className="mt-0.5 h-5 w-5 shrink-0 text-accent"
                aria-hidden="true"
              />
              <p>
                Ürün uyumluluğu, teknik özellikler ve stok/fiyat bilgisi
                doğrulandıktan sonra yönetim panelinden güncellenecektir.
                Sipariş ve uyumluluk için mağazamızdan teyit almanızı
                öneririz.
              </p>
            </div>
          </div>

          {product.price !== null && (
            <p className="mt-6 font-display text-3xl font-bold text-bone">
              {product.price.toLocaleString("tr-TR")} ₺
            </p>
          )}

          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <a
              href={whatsappLink(
                `Merhaba, ${product.name} ürünü hakkında bilgi almak istiyorum.`
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-accent px-7 py-3.5 text-base font-semibold text-bone transition-all duration-300 hover:bg-accent-hover"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              WhatsApp’tan Bilgi Al
            </a>
            <Button href="/iletisim" variant="secondary">
              Mağazada Sor
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
            <button
              type="button"
              disabled
              title="Stok ve fiyat bilgisi doğrulandıktan sonra sepete ekleme özelliği aktif olacaktır."
              className="inline-flex cursor-not-allowed items-center justify-center gap-2 rounded-lg border border-carbon-700 px-7 py-3.5 text-base font-semibold text-bone-faint opacity-60"
            >
              <Package className="h-4 w-4" aria-hidden="true" />
              Sepete Ekle
            </button>
          </div>

          {/* Stok */}
          <div className="mt-6 flex items-center gap-3 text-sm text-bone-muted">
            <Box className="h-5 w-5 text-accent" aria-hidden="true" />
            <span>
              Stok Durumu:{" "}
              <strong className="text-bone">{product.stockStatus}</strong>
            </span>
          </div>
        </div>
      </div>

      {/* Detaylar */}
      <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <h2 className="font-display text-xl font-bold text-bone">
            Teknik Özellikler
          </h2>
          {specs.length > 0 ? (
            <dl className="mt-5 divide-y divide-carbon-700/60 rounded-xl border border-carbon-700/70 bg-carbon-850">
              {specs.map(([k, v]) => (
                <div
                  key={k}
                  className="flex items-start justify-between gap-4 px-5 py-3"
                >
                  <dt className="text-sm text-bone-faint">{k}</dt>
                  <dd className="text-sm font-medium text-bone">{v}</dd>
                </div>
              ))}
            </dl>
          ) : (
            <p className="mt-5 rounded-xl border border-dashed border-carbon-700 bg-carbon-900/50 p-6 text-sm text-bone-faint">
              Teknik özellikler eklenecektir.
            </p>
          )}

          {product.installInfo && (
            <div className="mt-8">
              <h2 className="font-display text-xl font-bold text-bone">
                Montaj ve Kullanım Bilgileri
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-bone-muted">
                {product.installInfo}
              </p>
            </div>
          )}

          {product.boxContent && (
            <div className="mt-8">
              <h2 className="font-display text-xl font-bold text-bone">
                Kutu İçeriği
              </h2>
              <div className="mt-3 flex items-start gap-2 text-sm text-bone-muted">
                <CheckCircle
                  className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                  aria-hidden="true"
                />
                <p>{product.boxContent}</p>
              </div>
            </div>
          )}

          {/* Uyumluluk */}
          <div className="mt-8">
            <h2 className="font-display text-xl font-bold text-bone">
              Uyumlu Modeller
            </h2>
            {product.compatibleBrands.length ? (
              <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-bone-muted">
                <li>
                  Markalar: {product.compatibleBrands.join(", ")}
                </li>
                {product.compatibleModels.length > 0 && (
                  <li>Modeller: {product.compatibleModels.join(", ")}</li>
                )}
                {product.compatibleYears.length > 0 && (
                  <li>
                    Yıllar:{" "}
                    {product.compatibleYears.sort((a, b) => a - b).join(", ")}
                  </li>
                )}
              </ul>
            ) : (
              <p className="mt-3 text-sm text-bone-faint">
                Uyumlu modeller yönetimden eklenecektir.
              </p>
            )}
          </div>
        </div>

        {/* Yardım kutusu */}
        <aside className="h-fit rounded-2xl border border-carbon-700/70 bg-carbon-850 p-6">
          <h3 className="font-display text-lg font-bold text-bone">
            Uyumlu Olduğundan Emin Misiniz?
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-bone-muted">
            Yanlış parça almamak için motosikletinizin marka, model ve yıl
            bilgisiyle bize ulaşın. Kadıköy mağazamızda uzman ekibimiz yardımcı
            olur.
          </p>
          <div className="mt-5 space-y-2">
            <a
              href={whatsappLink("Merhaba, motosikletime uygun parça sormak istiyorum.")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-accent px-4 py-3 text-sm font-semibold text-bone transition-all duration-300 hover:bg-accent-hover"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              WhatsApp’tan Sor
            </a>
            <a
              href={siteConfig.contact.directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-carbon-700 px-4 py-3 text-sm font-semibold text-bone transition-all duration-300 hover:border-bone/40"
            >
              <MapPin className="h-4 w-4" aria-hidden="true" />
              Mağazaya Gel
            </a>
          </div>
        </aside>
      </div>

      {/* Benzer ürünler */}
      {related.length > 0 && (
        <div className="mt-16">
          <h2 className="font-display text-2xl font-bold text-bone">
            Benzer Ürünler
          </h2>
          <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((p) => (
              <Link
                key={p.id}
                href={`/motor-parcalari/urun/${p.slug}`}
                className="group overflow-hidden rounded-xl border border-carbon-700/70 bg-carbon-850 transition-all duration-300 hover:-translate-y-1 hover:border-accent/50"
              >
                <div className="relative aspect-square overflow-hidden">
                  <SmartImage
                    src={p.image}
                    alt={p.name}
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="25vw"
                    placeholderLabel="Ürün görseli eklenecek"
                  />
                </div>
                <div className="p-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
                    {p.category}
                  </p>
                  <h3 className="mt-2 text-sm font-bold text-bone">{p.name}</h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
