import type { Review } from "@/types";

/**
 * Müşteri yorumları — TASLAK içerik.
 * isDraft: true olan yorumlar sitede "Örnek içerik" rozetiyle gösterilir.
 * Gerçek yorumlar eklendiğinde isDraft: false yapılır.
 */
export const reviews: Review[] = [
  {
    id: "yorum-1",
    name: "Müşteri adı eklenecek",
    text: "Gerçek müşteri yorumu bu alana eklenecek.",
    rating: 5,
    isDraft: true,
  },
  {
    id: "yorum-2",
    name: "Müşteri adı eklenecek",
    text: "Gerçek müşteri yorumu bu alana eklenecek.",
    rating: 5,
    isDraft: true,
  },
  {
    id: "yorum-3",
    name: "Müşteri adı eklenecek",
    text: "Gerçek müşteri yorumu bu alana eklenecek.",
    rating: 5,
    isDraft: true,
  },
];
