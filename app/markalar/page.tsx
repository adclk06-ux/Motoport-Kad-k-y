import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import SmartImage from "@/components/ui/SmartImage";
import { brands } from "@/data/brands";

export const metadata: Metadata = {
  title: "Markalar",
  description:
    "Motoport Kadıköy'de bulabileceğiniz güvenilir motosiklet ekipmanı markaları. Kask, mont, eldiven ve bot markalarında geniş seçenek.",
};

export default function BrandsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Markalar"
        title="Çalıştığımız Markalar"
        description="Yalnızca güvenlik standartlarını karşılayan, kendini kanıtlamış markalarla çalışıyoruz. Marka listemiz düzenli olarak güncellenmektedir."
      />

      <div className="mx-auto max-w-content px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {brands.map((brand) => (
            <article
              key={brand.slug}
              className="group rounded-xl border border-carbon-700/70 bg-carbon-850 p-6 transition-all duration-300 ease-smooth hover:-translate-y-1 hover:border-accent/50"
            >
              <div className="relative flex h-20 items-center justify-center overflow-hidden rounded-lg bg-carbon-900">
                <SmartImage
                  src={brand.logo}
                  alt={`${brand.name} logosu`}
                  className="object-contain p-4"
                  sizes="(max-width: 640px) 100vw, 33vw"
                  placeholderLabel="Marka logosu eklenecek"
                />
              </div>
              <h2 className="mt-5 font-display text-lg font-bold text-bone">
                {brand.name}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-bone-muted">
                {brand.description}
              </p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {brand.categories.map((cat) => (
                  <li
                    key={cat}
                    className="rounded-full border border-carbon-700 bg-carbon-800 px-3 py-1 text-xs font-medium text-bone-muted"
                  >
                    {cat}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <p className="mt-10 rounded-xl border border-dashed border-carbon-700 bg-carbon-900/50 p-6 text-center text-sm text-bone-faint">
          Mağazamızda satılan gerçek marka listesi doğrulandıktan sonra bu
          sayfaya eklenecektir. Güncel bilgi için bize ulaşabilirsiniz.
        </p>
      </div>
    </>
  );
}
