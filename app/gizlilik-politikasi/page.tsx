import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";

export const metadata: Metadata = {
  title: "Gizlilik Politikası",
  description:
    "Motoport Kadıköy Gizlilik Politikası. Web sitesi kullanımında verilerinizin nasıl toplandığı, kullanıldığı ve korunduğu hakkında bilgi.",
};

export default function PrivacyPage() {
  return (
    <>
      <PageHeader
        eyebrow="Yasal"
        title="Gizlilik Politikası"
        description="Web sitemizi kullanırken verilerinizin gizliliği ve güvenliği."
      />

      <div className="mx-auto max-w-content px-4 py-16 sm:px-6 lg:px-8">
        <article className="max-w-none space-y-6 text-sm leading-relaxed text-bone-muted">
          <p>
            {/* DÜZENLENECEK: Gerçek gizlilik politikası metni eklenecektir. */}
            <strong className="text-bone">Motoport Kadıköy</strong> web sitesi,
            ziyaretçi deneyimini iyileştirmek ve iletişim taleplerinizi
            karşılamak amacıyla sınırlı veri toplar. Bu politika, hangi
            verilerin toplandığını ve nasıl korunduğunu açıklar.
          </p>

          <section className="space-y-2">
            <h2 className="font-display text-lg font-bold text-bone">
              1. Toplanan Veriler
            </h2>
            <p>
              Web sitemiz aracılığıyla iletişim formu doldurmanız durumunda ad,
              soyad, e-posta, telefon ve mesajınız gibi bilgiler toplanabilir.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-lg font-bold text-bone">
              2. Çerezler
            </h2>
            <p>
              Sitemizde kullanıcı deneyimini artırmak amacıyla teknik çerezler
              kullanılabilir. Detaylar için Çerez Politikamıza göz atabilirsiniz.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-lg font-bold text-bone">
              3. Veri Güvenliği
            </h2>
            <p>
              Kişisel verileriniz yetkisiz erişime karşı korunmakta ve yalnızca
              belirtilen amaçlar doğrultusunda kullanılmaktadır.
            </p>
          </section>

          <p className="rounded-xl border border-dashed border-carbon-700 bg-carbon-900/50 p-4 text-bone-faint">
            Not: Bu sayfa yasal metin yerleştirilinceye kadar taslak
            içermektedir.
          </p>
        </article>
      </div>
    </>
  );
}
