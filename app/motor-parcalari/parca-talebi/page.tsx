"use client";

import { useState, type FormEvent } from "react";
import { ArrowRight, CheckCircle, Upload } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import { motorcycleBrands, modelYears } from "@/data/partsFilters";

export default function PartRequestPage() {
  const [brand, setBrand] = useState("");
  const [model, setModel] = useState("");
  const [year, setYear] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [partName, setPartName] = useState("");
  const [note, setNote] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const models =
    motorcycleBrands.find((b) => b.name === brand)?.models ?? [];

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    // Form backend bağlanana kadar sadece client-side demo davranışı.
    setSubmitted(true);
  };

  return (
    <>
      <PageHeader
        eyebrow="Parça Talebi"
        title="Aradığınız Parçayı Bulamadınız mı?"
        description="Motosikletinizin marka, model ve yıl bilgisiyle birlikte aradığınız parçayı bize bildirin. Uzman ekibimiz size dönüş yapsın."
      />

      <section className="mx-auto max-w-content px-4 py-16 sm:px-6 lg:px-8">
        {submitted ? (
          <div className="rounded-2xl border border-accent/30 bg-accent/5 p-10 text-center">
            <CheckCircle
              className="mx-auto h-10 w-10 text-accent"
              aria-hidden="true"
            />
            <h2 className="mt-4 font-display text-2xl font-bold text-bone">
              Talebiniz Alındı
            </h2>
            <p className="mx-auto mt-3 max-w-md text-sm text-bone-muted">
              En kısa sürede size dönüş yapacağız. Acil ihtiyaçlarınız için
              mağazayı arayabilir veya WhatsApp&apos;tan ulaşabilirsiniz.
            </p>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="rounded-2xl border border-carbon-700/70 bg-carbon-850 p-6 lg:p-10"
          >
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
              {/* Motosiklet bilgileri */}
              <div className="space-y-5 lg:col-span-2">
                <h2 className="font-display text-lg font-bold text-bone">
                  Motosiklet Bilgileri
                </h2>
              </div>
              <div className="space-y-1.5">
                <label
                  htmlFor="brand"
                  className="text-xs font-semibold uppercase tracking-wider text-bone-muted"
                >
                  Marka
                </label>
                <select
                  id="brand"
                  value={brand}
                  onChange={(e) => {
                    setBrand(e.target.value);
                    setModel("");
                  }}
                  className="w-full rounded-lg border border-carbon-700 bg-carbon-900 px-4 py-3 text-sm text-bone focus:border-accent focus:outline-none"
                >
                  <option value="">Seçin</option>
                  {motorcycleBrands.map((b) => (
                    <option key={b.name} value={b.name}>
                      {b.name}
                    </option>
                  ))}
                </select>
              </div>
              <div className="space-y-1.5">
                <label
                  htmlFor="model"
                  className="text-xs font-semibold uppercase tracking-wider text-bone-muted"
                >
                  Model
                </label>
                <select
                  id="model"
                  value={model}
                  onChange={(e) => setModel(e.target.value)}
                  disabled={!models.length}
                  className="w-full rounded-lg border border-carbon-700 bg-carbon-900 px-4 py-3 text-sm text-bone focus:border-accent focus:outline-none disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <option value="">Seçin</option>
                  {models.map((m) => (
                    <option key={m} value={m}>
                      {m}
                    </option>
                  ))}
                </select>
              </div>
              <div className="space-y-1.5">
                <label
                  htmlFor="year"
                  className="text-xs font-semibold uppercase tracking-wider text-bone-muted"
                >
                  Model Yılı
                </label>
                <select
                  id="year"
                  value={year}
                  onChange={(e) => setYear(e.target.value)}
                  className="w-full rounded-lg border border-carbon-700 bg-carbon-900 px-4 py-3 text-sm text-bone focus:border-accent focus:outline-none"
                >
                  <option value="">Seçin</option>
                  {modelYears.map((y) => (
                    <option key={y} value={y}>
                      {y}
                    </option>
                  ))}
                </select>
              </div>

              {/* Kişisel bilgiler */}
              <div className="space-y-1.5 lg:col-span-2 lg:mt-4">
                <h2 className="font-display text-lg font-bold text-bone">
                  İletişim ve Parça Bilgisi
                </h2>
              </div>
              <div className="space-y-1.5">
                <label
                  htmlFor="name"
                  className="text-xs font-semibold uppercase tracking-wider text-bone-muted"
                >
                  Ad ve Soyad
                </label>
                <input
                  id="name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  placeholder="Adınız ve soyadınız"
                  className="w-full rounded-lg border border-carbon-700 bg-carbon-900 px-4 py-3 text-sm text-bone placeholder:text-bone-faint focus:border-accent focus:outline-none"
                />
              </div>
              <div className="space-y-1.5">
                <label
                  htmlFor="phone"
                  className="text-xs font-semibold uppercase tracking-wider text-bone-muted"
                >
                  Telefon
                </label>
                <input
                  id="phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  required
                  placeholder="Telefon numaranız"
                  className="w-full rounded-lg border border-carbon-700 bg-carbon-900 px-4 py-3 text-sm text-bone placeholder:text-bone-faint focus:border-accent focus:outline-none"
                />
              </div>
              <div className="space-y-1.5 lg:col-span-2">
                <label
                  htmlFor="part"
                  className="text-xs font-semibold uppercase tracking-wider text-bone-muted"
                >
                  Aranan Parça veya Aksesuar
                </label>
                <input
                  id="part"
                  type="text"
                  value={partName}
                  onChange={(e) => setPartName(e.target.value)}
                  required
                  placeholder="Aradığınız parçanın adı, kodu veya tanımı"
                  className="w-full rounded-lg border border-carbon-700 bg-carbon-900 px-4 py-3 text-sm text-bone placeholder:text-bone-faint focus:border-accent focus:outline-none"
                />
              </div>
              <div className="space-y-1.5 lg:col-span-2">
                <label
                  htmlFor="note"
                  className="text-xs font-semibold uppercase tracking-wider text-bone-muted"
                >
                  Açıklama
                </label>
                <textarea
                  id="note"
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  rows={4}
                  placeholder="Parça ile ilgili ek bilgiler, durum, renk veya OEM kodu gibi detaylar..."
                  className="w-full rounded-lg border border-carbon-700 bg-carbon-900 px-4 py-3 text-sm text-bone placeholder:text-bone-faint focus:border-accent focus:outline-none"
                />
              </div>

              {/* Fotoğraf */}
              <div className="space-y-2 lg:col-span-2">
                <label className="text-xs font-semibold uppercase tracking-wider text-bone-muted">
                  İsteğe Bağlı Fotoğraf
                </label>
                <div className="flex w-full items-center justify-center rounded-xl border-2 border-dashed border-carbon-700 bg-carbon-900/50 px-6 py-10 text-center transition-colors hover:border-bone/30">
                  <div className="flex flex-col items-center text-bone-faint">
                    <Upload className="h-7 w-7" aria-hidden="true" />
                    <p className="mt-2 text-xs">
                      Dosya yükleme özelliği yönetim paneli bağlandığında
                      aktif olacaktır.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <button
              type="submit"
              className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-accent px-7 py-3.5 text-base font-semibold text-bone transition-all duration-300 hover:bg-accent-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent lg:w-auto"
            >
              Talep Gönder
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </form>
        )}
      </section>
    </>
  );
}
