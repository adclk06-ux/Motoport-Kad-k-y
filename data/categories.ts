import type { Category } from "@/types";

/**
 * Ürün kategorileri. Görseller public/images/categories/ altına eklenip
 * image alanına yol verilmelidir (örn. "/images/categories/kask.jpg").
 */
export const categories: Category[] = [
  {
    slug: "kask",
    name: "Kask",
    description:
      "Tam kapalı, çene açılır ve cross kasklarda güvenlik sertifikalı seçenekler. Doğru beden için mağazada deneme imkânı.",
    image: null,
  },
  {
    slug: "mont",
    name: "Mont",
    description:
      "Dört mevsim, yazlık file ve korumali motosiklet montları. Sürüş tarzınıza uygun kesim ve koruma seviyesi.",
    image: null,
  },
  {
    slug: "eldiven",
    name: "Eldiven",
    description:
      "Şehir içi, turing ve sportif kullanım için korumalı eldivenler. Mevsime ve sürüşe göre doğru model seçimi.",
    image: null,
  },
  {
    slug: "bot",
    name: "Bot",
    description:
      "Bilek ve topuk koruması sağlayan motosiklet botları. Günlük kullanımdan uzun yola uygun modeller.",
    image: null,
  },
  {
    slug: "koruma-ekipmanlari",
    name: "Koruma Ekipmanları",
    description:
      "Dizlik, korse, yağmurluk ve gövde korumaları. Sürüş güvenliğinizi tamamlayan ekipmanlar.",
    image: null,
  },
  {
    slug: "aksesuarlar",
    name: "Motosiklet Aksesuarları",
    description:
      "Çanta, telefon tutucu, interkom, bakım ürünleri ve daha fazlası. Motosikletinizi yola hazırlayan detaylar.",
    image: null,
  },
];

export const getCategory = (slug: string) =>
  categories.find((c) => c.slug === slug);
