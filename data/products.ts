import type { Product } from "@/types";

/**
 * Ürün listesi — TASLAK içerik.
 * Gerçek ürünler yönetim aşamasında bu dosyadan (veya ileride bağlanacak bir
 * CMS/panelden) eklenir. Fiyat, stok ve kampanya bilgisi bilinçli olarak yoktur.
 * Görseller public/images/products/ altına eklenip image alanına yol verilir.
 */
export const products: Product[] = [
  {
    id: "urun-1",
    name: "Ürün adı eklenecek",
    category: "Kask",
    categorySlug: "kask",
    brand: null,
    image: null,
    featured: true,
  },
  {
    id: "urun-2",
    name: "Ürün adı eklenecek",
    category: "Mont",
    categorySlug: "mont",
    brand: null,
    image: null,
    featured: true,
  },
  {
    id: "urun-3",
    name: "Ürün adı eklenecek",
    category: "Eldiven",
    categorySlug: "eldiven",
    brand: null,
    image: null,
    featured: true,
  },
  {
    id: "urun-4",
    name: "Ürün adı eklenecek",
    category: "Bot",
    categorySlug: "bot",
    brand: null,
    image: null,
    featured: true,
  },
];

export const featuredProducts = products.filter((p) => p.featured);
