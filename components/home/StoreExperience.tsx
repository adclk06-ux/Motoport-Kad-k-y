import SectionHeading from "@/components/ui/SectionHeading";
import SmartImage from "@/components/ui/SmartImage";
import Button from "@/components/ui/Button";
import { galleryImages } from "@/data/gallery";
import { siteConfig } from "@/config/site";

export default function StoreExperience() {
  return (
    <section className="border-y border-carbon-700/50 bg-carbon-900">
      <div className="mx-auto max-w-content px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="Mağaza Deneyimi"
            title="Ekipmanı Yerinde Görün, Deneyin, Emin Olun"
            description="Doğru kask, doğru mont, doğru beden — ekran başında değil, mağazada denenerek seçilir. Kadıköy'deki mağazamıza uğrayın; ekipmanınızı birlikte seçelim."
          />
          <Button
            href={siteConfig.contact.directionsUrl}
            variant="secondary"
            external
            className="shrink-0"
          >
            Mağazaya Gel
          </Button>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-3">
          {galleryImages.map((img, i) => (
            <div
              key={img.id}
              className={`relative overflow-hidden rounded-xl border border-carbon-700/60 ${
                i === 0 ? "col-span-2 row-span-2 aspect-square md:aspect-auto" : "aspect-square"
              }`}
            >
              <SmartImage
                src={img.src}
                alt={img.alt}
                className="object-cover transition-transform duration-500 ease-smooth hover:scale-105"
                sizes="(max-width: 768px) 50vw, 33vw"
                placeholderLabel="Mağaza fotoğrafı eklenecek"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
