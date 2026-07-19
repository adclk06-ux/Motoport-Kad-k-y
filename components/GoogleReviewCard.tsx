"use client";

import { useState } from "react";
import { Star } from "lucide-react";
import type { GoogleReview } from "@/types";

export default function GoogleReviewCard({ review }: { review: GoogleReview }) {
  const [expanded, setExpanded] = useState(false);
  const shouldTruncate = review.text.length > 180;
  const displayText =
    expanded || !shouldTruncate
      ? review.text
      : `${review.text.slice(0, 180).trim()}…`;

  return (
    <article className="flex h-full flex-col rounded-xl border border-carbon-700/70 bg-carbon-850 p-6">
      <div className="flex items-center gap-3">
        {review.profilePhotoUrl ? (
          // Google yorum profil fotoğrafları dinamik harici URL'lerdir;
          // Next.js Image optimizasyonu için alan adı ön izni gerekmez.
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={review.profilePhotoUrl}
            alt={`${review.authorName} profil fotoğrafı`}
            className="h-10 w-10 rounded-full object-cover"
            loading="lazy"
          />
        ) : (
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-carbon-800 text-sm font-bold text-bone-muted">
            {review.authorName.charAt(0).toUpperCase()}
          </div>
        )}
        <div>
          <p className="text-sm font-semibold text-bone">{review.authorName}</p>
          <p className="text-xs text-bone-faint">{review.relativeTime}</p>
        </div>
      </div>

      <div className="mt-3 flex items-center gap-0.5" aria-label={`${review.rating} üzerinde ${review.rating}`}>
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            className={`h-4 w-4 ${
              star <= review.rating
                ? "fill-accent text-accent"
                : "text-bone-faint"
            }`}
            aria-hidden="true"
          />
        ))}
      </div>

      <p className="mt-4 flex-1 text-sm leading-relaxed text-bone-muted">
        {displayText}
      </p>

      {shouldTruncate && (
        <button
          type="button"
          onClick={() => setExpanded((v) => !v)}
          className="mt-3 self-start text-xs font-semibold text-accent transition-colors hover:text-accent-hover"
          aria-expanded={expanded}
        >
          {expanded ? "Daha az göster" : "Devamını oku"}
        </button>
      )}
    </article>
  );
}
