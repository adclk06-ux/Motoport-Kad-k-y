import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";

export const metadata: Metadata = {
  title: "KVKK Aydınlatma Metni",
  description:
    "Motoport Kadıköy KVKK Aydınlatma Metni. Kişisel verilerin işlenmesi, saklanması ve haklarınız hakkında bilgilendirme.",
};

export default function KvkkPage() {
  return (
    <>
      <PageHeader
        eyebrow="Yasal"
        title="KVKK Aydınlatma Metni"
        description="Kişisel verilerinizin işlenmesine ilişkin bilgilendirme metni."
      />

      <div className="mx-auto max-w-content px-4 py-16 sm:px-6 lg:px-8">
        <article className="prose prose-invert max-w-none space-y-6 text-sm leading-relaxed text-bone-muted">
          <p>
            {/* DÜZENLENECEK: Gerçek KVKK metni eklenecektir. */}
            <strong className="text-bone">Motoport Kadıköy</strong> olarak,
            kişisel verilerinizin güvenliği ve gizliliği bizim için önemlidir.
            Bu aydınlatma metni, hangi kişisel verilerinizi hangi amaçla
            işlediğimizi, verilerinizin kimlerle paylaşılabileceğini ve
            haklarınızı açıklamaktadır.
          </p>

          <section className="space-y-2">
            <h2 className="font-display text-lg font-bold text-bone">
              1. Veri Sorumlusu
            </h2>
            <p>
              Veri sorumlusu bilgileri (ünvan, adres, iletişim) bu bölüme
              eklenecektir.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-lg font-bold text-bone">
              2. İşlenen Kişisel Veriler
            </h2>
            <p>
              İletişim formu üzerinden paylaştığınız ad, soyad, e-posta adresi
              ve telefon numarası gibi bilgiler işlenebilir.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-lg font-bold text-bone">
              3. Veri İşleme Amaçları
            </h2>
            <p>
              Taleplerinize yanıt vermek, ürün ve hizmet bilgisi sunmak ve
              iletişim sağlamak amacıyla kişisel veriler işlenmektedir.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-lg font-bold text-bone">
              4. Haklarınız
            </h2>
            <p>
              KVKK kapsamında; verilerinize erişme, düzeltme, silme,
              işlemeye itiraz etme ve verilerinizi aktarılmasını talep etme
              haklarına sahipsiniz.
            </p>
          </section>

          <p className="rounded-xl border border-dashed border-carbon-700 bg-carbon-900/50 p-4 text-bone-faint">
            Not: Bu sayfa yasal metin yerleştirilinceye kadar taslak
            içermektedir. Güncel ve hukuka uygun metin hazırlandığında
            sayfa güncellenecektir.
          </p>
        </article>
      </div>
    </>
  );
}
