import { Star, Quote } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import { reviews } from "@/data/reviews";

export default function Reviews() {
  return (
    <section className="mx-auto max-w-content px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
      <SectionHeading
        eyebrow="Müşteri Yorumları"
        title="Sürücüler Ne Diyor?"
        description="Gerçek müşteri deneyimleri yakında bu alanda yayınlanacak."
        align="center"
      />

      <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {reviews.map((review) => (
          <figure
            key={review.id}
            className="relative rounded-xl border border-carbon-700/70 bg-carbon-850 p-6"
          >
            {review.isDraft && (
              <span className="absolute right-4 top-4 rounded-full border border-carbon-700 bg-carbon-800 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-bone-faint">
                Örnek içerik
              </span>
            )}
            <Quote className="h-6 w-6 text-accent/60" aria-hidden="true" />
            <blockquote className="mt-4 text-sm leading-relaxed text-bone-muted">
              {review.text}
            </blockquote>
            <figcaption className="mt-5 flex items-center justify-between">
              <span className="text-sm font-semibold text-bone">
                {review.name}
              </span>
              <span
                className="flex items-center gap-0.5"
                aria-label={`${review.rating} üzerinden 5 yıldız`}
              >
                {Array.from({ length: review.rating }).map((_, i) => (
                  <Star
                    key={i}
                    className="h-3.5 w-3.5 fill-accent text-accent"
                    aria-hidden="true"
                  />
                ))}
              </span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
