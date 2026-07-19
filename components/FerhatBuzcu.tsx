import SmartImage from "@/components/ui/SmartImage";

export default function FerhatBuzcu() {
  return (
    <section className="bg-carbon-950">
      <div className="mx-auto max-w-content px-4 py-20 sm:px-6 lg:py-28 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-16">
          {/* Metin — solda masaüstünde, üstte mobilde (DOM sırası metin önce) */}
          <div className="order-2 lg:order-1">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-accent">
              Firma Sahibi
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold text-bone sm:text-4xl">
              Ferhat Buzcu&apos;nun Öncülüğünde
            </h2>
            <p className="mt-6 text-base leading-relaxed text-bone-muted">
              Motoport Kadıköy, firma sahibi Ferhat Buzcu&apos;nun öncülüğünde;
              doğru ürün, güvenilir hizmet ve motosiklet kültürüne duyulan
              gerçek tutku üzerine kurulmuş bir anlayışla faaliyet gösterir. Her
              müşterinin ihtiyacını doğru anlamayı ve uzun vadeli güven
              oluşturmayı merkeze alan bu yaklaşım, mağazadaki ürün seçiminden
              satış sonrası desteğe kadar tüm hizmetlere yansır.
            </p>
            <p className="mt-6 font-display text-lg font-medium text-bone">
              Doğru ekipman, doğru parça ve güvenilir yol arkadaşlığı.
            </p>
          </div>

          {/* Görsel — sağda masaüstünde, üstte mobilde */}
          <div className="order-1 lg:order-2">
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl border border-carbon-700/70">
              <SmartImage
                src={null}
                alt="Ferhat Buzcu"
                sizes="(max-width: 1024px) 100vw, 50vw"
                placeholderLabel="Ferhat Buzcu fotoğrafı eklenecek"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
