import type { PartProduct } from "@/types";

/**
 * Motor parçaları ve aksesuarları — TASLAK içerik.
 * Tüm uyumluluk, fiyat, stok ve teknik bilgileri yönetim panelinden/
 * bu dosyadan doldurulacaktır. Gerçekliği doğrulanmamış hiçbir veri
 * girilmemiştir.
 */
export const partsProducts: PartProduct[] = [
  {
    id: "parca-1",
    slug: "urun-ornegi-1",
    name: "Ürün adı eklenecek",
    partNumber: null,
    brand: null,
    category: "Bakım Ürünleri ve Sarf Malzemeleri",
    categorySlug: "bakim-ve-sarf",
    compatibleBrands: [],
    compatibleModels: [],
    compatibleYears: [],
    price: null,
    stockStatus: "Bilgi için ulaşın",
    image: null,
    specs: null,
    installInfo: null,
    boxContent: null,
    relatedProductIds: [],
  },
  {
    id: "parca-2",
    slug: "urun-ornegi-2",
    name: "Ürün adı eklenecek",
    partNumber: null,
    brand: null,
    category: "Zincir ve Aktarma Parçaları",
    categorySlug: "zincir-ve-aktarma",
    compatibleBrands: [],
    compatibleModels: [],
    compatibleYears: [],
    price: null,
    stockStatus: "Bilgi için ulaşın",
    image: null,
    specs: null,
    installInfo: null,
    boxContent: null,
    relatedProductIds: [],
  },
];

export const getPartProduct = (slug: string) =>
  partsProducts.find((p) => p.slug === slug);

export const getPartProductById = (id: string) =>
  partsProducts.find((p) => p.id === id);
