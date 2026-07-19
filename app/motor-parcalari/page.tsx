import type { Metadata } from "next";
import { ArrowRight, MessageCircle, Wrench } from "lucide-react";
import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import SmartImage from "@/components/ui/SmartImage";
import Button from "@/components/ui/Button";
import { partsCategories } from "@/data/partsCategories";
import { partsProducts } from "@/data/partsProducts";
import PartsFilter from "@/components/parts/PartsFilter";
import { whatsappLink } from "@/config/site";

export const metadata: Metadata = {
  title: "Motor Parçaları & Aksesuarları",
  description:
    "Motoport Kadıköy'de motosiklet parçaları ve aksesuarları. Bakım, fren, zincir, filtre, akü, aydınlatma, egzoz ve performans ürünleri. Uyumlu parça için bize ulaşın.",
};

const heroImage: string | null = null;

export default function PartsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Motor Parçaları & Aksesuarları"
        title="Motosikletiniz İçin Doğru Parça"
        description="Bakım, performans ve kişiselleştirme ihtiyaçlarınız için güvenilir motosiklet parçaları ve aksesuarları."
      />

      {/* Hero altı */}
      <section className="relative border-b border-carbon-700/50">
        <div className="absolute inset-0">
          <SmartImage
            src={heroImage}
            alt="Motosiklet parçaları ve atölye görseli"
            sizes="100vw"
            priority
            placeholderLabel="Atölye / parça görseli eklenecek"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-carbon-950/95 via-carbon-950/80 to-carbon-950/50" />
        </div>
        <div className="relative mx-auto max-w-content px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <div className="max-w-2xl">
            <p className="mt-4 text-base leading-relaxed text-bone-muted">
              Aradığınız parçayı bulamıyorsanız veya uyumluluğundan emin
              değilseniz uzman ekibimiz size yardımcı olur.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button href="#parca-katalog">Parçaları İncele</Button>
              <a
                href={whatsappLink("Merhaba, motosikletime uygun parça sormak istiyorum.")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-carbon-700 px-7 py-3.5 text-base font-semibold text-bone transition-all duration-300 hover:border-bone/40 hover:bg-carbon-850"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Uyumlu Parçayı Sor
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Kategori grid */}
      <section id="parca-kategori" className="mx-auto max-w-content px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-8 flex items-center gap-3">
          <Wrench className="h-5 w-5 text-accent" aria-hidden="true" />
          <h2 className="font-display text-2xl font-bold text-bone">
            Kategoriler
          </h2>
        </div>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {partsCategories.map((cat) => (
            <article
              key={cat.slug}
              id={cat.slug}
              className="group overflow-hidden rounded-xl border border-carbon-700/70 bg-carbon-850 transition-all duration-300 ease-smooth hover:-translate-y-1 hover:border-accent/50"
            >
              <div className="relative aspect-[16/10] overflow-hidden">
                <SmartImage
                  src={cat.image}
                  alt={cat.name}
                  className="object-cover transition-transform duration-500 ease-smooth group-hover:scale-105"
                  sizes="(max-width: 640px) 100vw, 33vw"
                  placeholderLabel={`${cat.name} görseli eklenecek`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-carbon-950/70 to-transparent" />
              </div>
              <div className="p-5">
                <div className="flex items-center justify-between">
                  <h3 className="font-display text-base font-bold text-bone">
                    {cat.name}
                  </h3>
                  {cat.count > 0 ? (
                    <span className="rounded-full border border-carbon-700 bg-carbon-800 px-2.5 py-1 text-[10px] font-semibold text-bone-muted">
                      {cat.count} ürün
                    </span>
                  ) : null}
                </div>
                <p className="mt-2 text-sm leading-relaxed text-bone-muted line-clamp-2">
                  {cat.description}
                </p>
                <Link
                  href={`/motor-parcalari#${cat.slug}`}
                  className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-accent transition-colors hover:text-accent-hover"
                >
                  Ürünleri Gör
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Filtreleme & Ürünler */}
      <section
        id="parca-katalog"
        className="mx-auto max-w-content px-4 py-16 sm:px-6 lg:px-8"
      >
        <div className="mb-8">
          <h2 className="font-display text-2xl font-bold text-bone">
            Parça &amp; Aksesuar Kataloğu
          </h2>
          <p className="mt-2 text-sm text-bone-muted">
            Motosikletinizin marka, model ve yılını seçerek uyumlu parçalara
            göz atabilirsiniz. Veriler doğrulandıkça katalog güncellenecektir.
          </p>
        </div>
        <PartsFilter products={partsProducts} categories={partsCategories} />
      </section>

      {/* Parça talebi çağrı */}
      <section className="mx-auto max-w-content px-4 pb-20 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-carbon-700/60 bg-gradient-to-br from-carbon-900 to-carbon-850 p-8 text-center lg:p-12">
          <h2 className="font-display text-2xl font-bold text-bone sm:text-3xl">
            Aradığınız Parçayı Bulamadınız mı?
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-bone-muted">
            Stokta veya katalogda göremediğiniz parça için talep formu
            doldurun; size dönüş yapalım.
          </p>
          <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
            <Button href="/motor-parcalari/parca-talebi">
              Parça Talebi Gönder
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
