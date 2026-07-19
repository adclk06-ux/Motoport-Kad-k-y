import { Star } from "lucide-react";
import { getGooglePlaceData } from "@/lib/google-place";
import { siteConfig } from "@/config/site";
import GoogleReviewCard from "@/components/GoogleReviewCard";

export default async function GoogleReviews() {
  const place = await getGooglePlaceData();
  const reviews = place?.reviews || [];

  if (reviews.length === 0 && !place?.rating) {
    return null;
  }

  return (
    <section className="border-t border-carbon-700/50 bg-carbon-950">
      <div className="mx-auto max-w-content px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-accent">
            Google Değerlendirmeleri
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold text-bone sm:text-4xl">
            Müşterilerimiz Ne Diyor?
          </h2>
        </div>

        {place?.rating !== null && place?.rating !== undefined && (
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <div className="flex items-center gap-2">
              <Star className="h-6 w-6 fill-accent text-accent" aria-hidden="true" />
              <span className="font-display text-4xl font-bold text-bone">
                {place.rating.toFixed(1)}
              </span>
            </div>
            {place.totalReviews !== null && place.totalReviews !== undefined && (
              <p className="text-sm text-bone-muted">
                {place.totalReviews.toLocaleString("tr-TR")} değerlendirmeye göre
              </p>
            )}
          </div>
        )}

        {reviews.length > 0 && (
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {reviews.map((review) => (
              <GoogleReviewCard key={review.id} review={review} />
            ))}
          </div>
        )}

        {place?.mapsUrl && (
          <div className="mt-10">
            <a
              href={place.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-carbon-700 px-6 py-3 text-sm font-semibold text-bone transition-all duration-300 hover:border-bone/40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              <svg
                className="h-4 w-4"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
              </svg>
              Google&apos;daki Tüm Yorumları Gör
            </a>
          </div>
        )}

        {!place && (
          <p className="mt-8 text-sm text-bone-faint">
            Değerlendirmeler şu anda yüklenemedi. Yorumlarımızı Google üzerinden
            görüntülemek için mağazamızı ziyaret edin veya{` `}
            <a href={`tel:${siteConfig.contact.phoneRaw}`} className="text-accent hover:underline">
              bizi arayın
            </a>
            .
          </p>
        )}
      </div>
    </section>
  );
}
