import type { Brand } from "@/types";

/**
 * Marka listesi — TASLAK içerik.
 * Mağazada satılan gerçek markalar doğrulandıktan sonra bu dosyaya eklenir.
 * Logolar public/images/brands/ altına eklenip logo alanına yol verilir.
 */
export const brands: Brand[] = [
  {
    slug: "marka-1",
    name: "Marka adı eklenecek",
    description: "Marka açıklaması eklenecek.",
    logo: null,
    categories: ["Kask"],
  },
  {
    slug: "marka-2",
    name: "Marka adı eklenecek",
    description: "Marka açıklaması eklenecek.",
    logo: null,
    categories: ["Mont", "Eldiven"],
  },
  {
    slug: "marka-3",
    name: "Marka adı eklenecek",
    description: "Marka açıklaması eklenecek.",
    logo: null,
    categories: ["Bot"],
  },
  {
    slug: "marka-4",
    name: "Marka adı eklenecek",
    description: "Marka açıklaması eklenecek.",
    logo: null,
    categories: ["Aksesuar"],
  },
];
