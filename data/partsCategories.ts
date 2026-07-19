import type { PartCategory } from "@/types";

/**
 * Motor parçaları ve aksesuarları kategorileri — TASLAK içerik.
 * Ürün sayıları ve görseller gerçek stokla güncellenecektir.
 * Görseller public/images/parts/categories/ altına eklendikten sonra
 * image alanına yol verilmelidir.
 */
export const partsCategories: PartCategory[] = [
  {
    slug: "bakim-ve-sarf",
    name: "Bakım Ürünleri ve Sarf Malzemeleri",
    description:
      "Yağ, zincir yağı, balmumu, temizlik setleri ve periyodik bakım için gerekli sarf malzemeleri.",
    image: null,
    count: 0,
  },
  {
    slug: "fren-sistemleri",
    name: "Fren Sistemleri",
    description:
      "Disk, balata, hidrolikler ve komple fren bakım ürünleri. Modelle uyumlu güvenilir fren çözümleri.",
    image: null,
    count: 0,
  },
  {
    slug: "zincir-ve-aktarma",
    name: "Zincir ve Aktarma Parçaları",
    description:
      "Zincir, dişli, zincir setleri, zincir gerdiricileri ve aktarma parçaları.",
    image: null,
    count: 0,
  },
  {
    slug: "filtreler",
    name: "Filtreler",
    description:
      "Hava, yağ ve yakıt filtreleri. Orijinal ve muadil seçeneklerle model bazlı uyum.",
    image: null,
    count: 0,
  },
  {
    slug: "aku-ve-elektrik",
    name: "Akü ve Elektrik Ekipmanları",
    description:
      "Motosiklet aküleri, bujiler, kablo ve bağlantı sistemleri, şarj ekipmanları.",
    image: null,
    count: 0,
  },
  {
    slug: "aydinlatma",
    name: "Aydınlatma Ürünleri",
    description:
      "Far, stop, sinyal lambaları ve LED dönüşüm kitleri. Hem stok hem kozmetik güncellemeler.",
    image: null,
    count: 0,
  },
  {
    slug: "egzoz-sistemleri",
    name: "Egzoz Sistemleri",
    description:
      "Performans ve standart egzozlar, manifoldlar, bağlantı parçaları ve susturucu seçenekleri.",
    image: null,
    count: 0,
  },
  {
    slug: "motor-koruma",
    name: "Koruma Demirleri ve Motor Korumaları",
    description:
      "Karter, kasnağa ve gövde korumaları. Düşme anında hasarı en aza indiren koruma demirleri.",
    image: null,
    count: 0,
  },
  {
    slug: "canta-tasima",
    name: "Çanta, Taşıma ve Bağlantı Sistemleri",
    description:
      "Heybe, tankpad, bagaj çantaları, bağlantı aparatları ve taşıma çözümleri.",
    image: null,
    count: 0,
  },
  {
    slug: "telefon-elektronik",
    name: "Telefon Tutucuları ve Elektronik Aksesuarlar",
    description:
      "Telefon tutucuları, şarj soketleri, interkom ve navigasyon ekipmanları.",
    image: null,
    count: 0,
  },
  {
    slug: "cam-elcik-ayna",
    name: "Cam, Elcik, Manet ve Aynalar",
    description:
      "Kırık/damalı camlar, spor elcikler, fren/debriyaj manetleri ve ayna alternatifleri.",
    image: null,
    count: 0,
  },
  {
    slug: "performans-kisisellestirme",
    name: "Performans ve Kişiselleştirme Ürünleri",
    description:
      "Gidon, pedal, karter tapası, kareyler ve kişisel dokunuşlarla motorunuzu tamamlayan parçalar.",
    image: null,
    count: 0,
  },
];

export const getPartCategory = (slug: string) =>
  partsCategories.find((c) => c.slug === slug);
