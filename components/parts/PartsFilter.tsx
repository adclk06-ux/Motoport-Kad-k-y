"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  AlertTriangle,
  Search,
  SlidersHorizontal,
} from "lucide-react";
import SmartImage from "@/components/ui/SmartImage";
import {
  motorcycleBrands,
  modelYears,
  partBrands,
  priceRanges,
  stockOptions,
} from "@/data/partsFilters";
import type { PartProduct, PartCategory } from "@/types";

interface PartsFilterProps {
  products: PartProduct[];
  categories: PartCategory[];
}

export default function PartsFilter({ products, categories }: PartsFilterProps) {
  const [brand, setBrand] = useState("");
  const [model, setModel] = useState("");
  const [year, setYear] = useState("");
  const [category, setCategory] = useState("");
  const [partBrand, setPartBrand] = useState("");
  const [priceRange, setPriceRange] = useState("");
  const [stock, setStock] = useState("");

  const models = useMemo(() => {
    const found = motorcycleBrands.find((b) => b.name === brand);
    return found?.models ?? [];
  }, [brand]);

  const filtered = useMemo(() => {
    return products.filter((p) => {
      if (category && p.categorySlug !== category) return false;
      if (partBrand && p.brand !== partBrand) return false;
      if (stock && p.stockStatus !== stock) return false;

      const selectedPrice = priceRanges.find((r) => r.label === priceRange);
      if (selectedPrice && p.price !== null) {
        if (
          selectedPrice.min !== null &&
          p.price < selectedPrice.min
        )
          return false;
        if (
          selectedPrice.max !== null &&
          p.price > selectedPrice.max
        )
          return false;
      }

      const wantsCompatibility = brand || model || year;
      if (wantsCompatibility) {
        const brandMatch = brand ? p.compatibleBrands.includes(brand) : true;
        const modelMatch = model
          ? p.compatibleModels.includes(model)
          : true;
        const yearMatch = year
          ? p.compatibleYears.includes(Number(year))
          : true;
        if (!brandMatch || !modelMatch || !yearMatch) return false;
      }

      return true;
    });
  }, [products, brand, model, year, category, partBrand, priceRange, stock]);

  const compatibilityWarning = brand || model || year;

  return (
    <div className="space-y-6">
      {/* Filtreler */}
      <div className="rounded-2xl border border-carbon-700/70 bg-carbon-850 p-5">
        <div className="mb-4 flex items-center gap-2 text-sm font-semibold text-bone">
          <SlidersHorizontal className="h-4 w-4 text-accent" aria-hidden="true" />
          Filtrele
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {/* Motosiklet markası */}
          <div className="space-y-1.5">
            <label
              htmlFor="moto-brand"
              className="text-xs font-semibold uppercase tracking-wider text-bone-muted"
            >
              Motosiklet Markası
            </label>
            <select
              id="moto-brand"
              value={brand}
              onChange={(e) => {
                setBrand(e.target.value);
                setModel("");
              }}
              className="w-full rounded-lg border border-carbon-700 bg-carbon-900 px-4 py-2.5 text-sm text-bone focus:border-accent focus:outline-none"
            >
              <option value="">Tümü</option>
              {motorcycleBrands.map((b) => (
                <option key={b.name} value={b.name}>
                  {b.name}
                </option>
              ))}
            </select>
          </div>

          {/* Model */}
          <div className="space-y-1.5">
            <label
              htmlFor="moto-model"
              className="text-xs font-semibold uppercase tracking-wider text-bone-muted"
            >
              Model
            </label>
            <select
              id="moto-model"
              value={model}
              onChange={(e) => setModel(e.target.value)}
              disabled={!models.length}
              className="w-full rounded-lg border border-carbon-700 bg-carbon-900 px-4 py-2.5 text-sm text-bone disabled:cursor-not-allowed disabled:opacity-50 focus:border-accent focus:outline-none"
            >
              <option value="">Tümü</option>
              {models.map((m) => (
                <option key={m} value={m}>
                  {m}
                </option>
              ))}
            </select>
          </div>

          {/* Yıl */}
          <div className="space-y-1.5">
            <label
              htmlFor="moto-year"
              className="text-xs font-semibold uppercase tracking-wider text-bone-muted"
            >
              Model Yılı
            </label>
            <select
              id="moto-year"
              value={year}
              onChange={(e) => setYear(e.target.value)}
              className="w-full rounded-lg border border-carbon-700 bg-carbon-900 px-4 py-2.5 text-sm text-bone focus:border-accent focus:outline-none"
            >
              <option value="">Tümü</option>
              {modelYears.map((y) => (
                <option key={y} value={y}>
                  {y}
                </option>
              ))}
            </select>
          </div>

          {/* Ürün kategorisi */}
          <div className="space-y-1.5">
            <label
              htmlFor="part-category"
              className="text-xs font-semibold uppercase tracking-wider text-bone-muted"
            >
              Ürün Kategorisi
            </label>
            <select
              id="part-category"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full rounded-lg border border-carbon-700 bg-carbon-900 px-4 py-2.5 text-sm text-bone focus:border-accent focus:outline-none"
            >
              <option value="">Tümü</option>
              {categories.map((c) => (
                <option key={c.slug} value={c.slug}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>

          {/* Parça markası */}
          <div className="space-y-1.5">
            <label
              htmlFor="part-brand"
              className="text-xs font-semibold uppercase tracking-wider text-bone-muted"
            >
              Marka
            </label>
            <select
              id="part-brand"
              value={partBrand}
              onChange={(e) => setPartBrand(e.target.value)}
              className="w-full rounded-lg border border-carbon-700 bg-carbon-900 px-4 py-2.5 text-sm text-bone focus:border-accent focus:outline-none"
            >
              <option value="">Tümü</option>
              {partBrands.map((b) => (
                <option key={b} value={b}>
                  {b}
                </option>
              ))}
            </select>
          </div>

          {/* Fiyat aralığı */}
          <div className="space-y-1.5">
            <label
              htmlFor="price-range"
              className="text-xs font-semibold uppercase tracking-wider text-bone-muted"
            >
              Fiyat Aralığı
            </label>
            <select
              id="price-range"
              value={priceRange}
              onChange={(e) => setPriceRange(e.target.value)}
              className="w-full rounded-lg border border-carbon-700 bg-carbon-900 px-4 py-2.5 text-sm text-bone focus:border-accent focus:outline-none"
            >
              {priceRanges.map((r) => (
                <option key={r.label} value={r.label}>
                  {r.label}
                </option>
              ))}
            </select>
          </div>

          {/* Stok durumu */}
          <div className="space-y-1.5">
            <label
              htmlFor="stock"
              className="text-xs font-semibold uppercase tracking-wider text-bone-muted"
            >
              Stok Durumu
            </label>
            <select
              id="stock"
              value={stock}
              onChange={(e) => setStock(e.target.value)}
              className="w-full rounded-lg border border-carbon-700 bg-carbon-900 px-4 py-2.5 text-sm text-bone focus:border-accent focus:outline-none"
            >
              {stockOptions.map((s) => (
                <option key={s.value} value={s.value}>
                  {s.label}
                </option>
              ))}
            </select>
          </div>

          <div className="flex items-end">
            <button
              type="button"
              onClick={() => {
                setBrand("");
                setModel("");
                setYear("");
                setCategory("");
                setPartBrand("");
                setPriceRange("");
                setStock("");
              }}
              className="w-full rounded-lg border border-carbon-700 px-4 py-2.5 text-sm font-medium text-bone-muted transition-colors hover:bg-carbon-800 hover:text-bone focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              Sıfırla
            </button>
          </div>
        </div>

        {compatibilityWarning && (
          <div className="mt-5 flex items-start gap-3 rounded-xl border border-accent/30 bg-accent/5 p-4 text-sm text-bone-muted">
            <AlertTriangle
              className="mt-0.5 h-5 w-5 shrink-0 text-accent"
              aria-hidden="true"
            />
            <div>
              <p className="font-semibold text-bone">Uyumluluğu Doğrulayın</p>
              <p>
                Seçtiğiniz marka, model ve yıl bilgisine göre sonuçlar
                filtrelenmiştir. Kesin uyumluluk için lütfen mağazamızdan veya
                WhatsApp’tan teyit alın.
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Ürün listesi */}
      <div>
        <div className="mb-4 flex items-center gap-2 text-sm text-bone-muted">
          <Search className="h-4 w-4" aria-hidden="true" />
          <span>{filtered.length} ürün listeleniyor</span>
        </div>
        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((p) => (
              <article
                key={p.id}
                className="group overflow-hidden rounded-xl border border-carbon-700/70 bg-carbon-850 transition-all duration-300 ease-smooth hover:-translate-y-1 hover:border-accent/50"
              >
                <div className="relative aspect-square overflow-hidden">
                  <SmartImage
                    src={p.image}
                    alt={p.name}
                    className="object-cover transition-transform duration-500 ease-smooth group-hover:scale-105"
                    sizes="(max-width: 640px) 100vw, 33vw"
                    placeholderLabel="Ürün görseli eklenecek"
                  />
                </div>
                <div className="p-5">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
                    {p.category}
                  </p>
                  <h3 className="mt-2 font-display text-base font-bold text-bone">
                    {p.name}
                  </h3>
                  {p.brand && (
                    <p className="mt-1 text-xs text-bone-faint">{p.brand}</p>
                  )}
                  <div className="mt-4 flex items-center justify-between">
                    <span
                      className={`rounded-full px-2.5 py-1 text-[10px] font-semibold ${
                        p.stockStatus === "Stokta"
                          ? "bg-emerald-500/10 text-emerald-400"
                          : p.stockStatus === "Tükendi"
                            ? "bg-red-500/10 text-red-400"
                            : "bg-carbon-800 text-bone-faint"
                      }`}
                    >
                      {p.stockStatus}
                    </span>
                    <span className="font-display text-lg font-bold text-bone">
                      {p.price !== null ? `${p.price.toLocaleString("tr-TR")} ₺` : "—"}
                    </span>
                  </div>
                  <Link
                    href={`/motor-parcalari/urun/${p.slug}`}
                    className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-accent transition-colors hover:text-accent-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                  >
                    Detay İncele
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="rounded-xl border border-dashed border-carbon-700 bg-carbon-900/50 p-10 text-center">
            <p className="text-sm text-bone-faint">
              Seçtiğiniz filtrelerle eşleşen ürün bulunamadı. Aradığınız parça
              için talep formundan bize ulaşın.
            </p>
            <Link
              href="/motor-parcalari/parca-talebi"
              className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-accent transition-colors hover:text-accent-hover"
            >
              Parça Talebi Gönder
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
