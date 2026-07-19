import type { MotorcycleModel } from "@/types";

/**
 * Parça uyumluluk filtresi verileri — TASLAK.
 * Gerçek marka/model/yıl listesi sağlandığında doldurulacaktır.
 */

export const motorcycleBrands: MotorcycleModel[] = [
  { name: "Honda", models: [] },
  { name: "Yamaha", models: [] },
  { name: "Kawasaki", models: [] },
  { name: "Suzuki", models: [] },
  { name: "BMW", models: [] },
  { name: "Ducati", models: [] },
  { name: "KTM", models: [] },
  { name: "Harley-Davidson", models: [] },
  { name: "Vespa / Piaggio", models: [] },
  { name: "Diğer", models: [] },
];

export const modelYears = [
  2026, 2025, 2024, 2023, 2022, 2021, 2020, 2019, 2018, 2017, 2016, 2015,
];

export const partBrands = [
  "Marka eklenecek",
  "Motul",
  "Brembo",
  "DID",
  "NGK",
  "KN",
  "Akrapoviç",
  "SW-Motech",
  "Givi",
  "Quad Lock",
  "Puig",
];

export const priceRanges = [
  { label: "Tümü", min: null, max: null },
  { label: "0 - 1.000 ₺", min: 0, max: 1000 },
  { label: "1.000 - 5.000 ₺", min: 1000, max: 5000 },
  { label: "5.000 - 10.000 ₺", min: 5000, max: 10000 },
  { label: "10.000 - 20.000 ₺", min: 10000, max: 20000 },
  { label: "20.000 ₺+", min: 20000, max: null },
];

export const stockOptions = [
  { label: "Tümü", value: "" },
  { label: "Stokta", value: "Stokta" },
  { label: "Tükendi", value: "Tükendi" },
  { label: "Bilgi için ulaşın", value: "Bilgi için ulaşın" },
];
