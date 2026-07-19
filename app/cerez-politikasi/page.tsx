import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";

export const metadata: Metadata = {
  title: "Çerez Politikası",
  description:
    "Motoport Kadıköy Çerez Politikası. Sitemizde hangi çerezleri kullandığımız ve tercihlerinizi nasıl yönetebileceğiniz hakkında bilgi.",
};

export default function CookiesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Yasal"
        title="Çerez Politikası"
        description="Web sitemizde kullanılan çerezler ve tercih yönetimi."
      />

      <div className="mx-auto max-w-content px-4 py-16 sm:px-6 lg:px-8">
        <article className="max-w-none space-y-6 text-sm leading-relaxed text-bone-muted">
          <p>
            {/* DÜZENLENECEK: Gerçek çerez politikası metni eklenecektir. */}
            <strong className="text-bone">Motoport Kadıköy</strong> web sitesi,
            deneyiminizi iyileştirmek ve sitenin düzgün çalışmasını sağlamak
            için çerezler kullanabilir. Bu politika, kullanılan çerez türlerini
            ve yönetim yöntemlerini açıklar.
          </p>

          <section className="space-y-2">
            <h2 className="font-display text-lg font-bold text-bone">
              1. Çerez Nedir?
            </h2>
            <p>
              Çerezler, tarayıcınız tarafından cihazınıza kaydedilen küçük
              metin dosyalarıdır. Sayfalar arasında oturum yönetimi ve tercih
              saklama gibi işlevlere yardımcı olurlar.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-lg font-bold text-bone">
              2. Kullanılan Çerezler
            </h2>
            <p>
              Sitemizde yalnızca teknik olarak gerekli çerezler kullanılmaktadır.
              Analiz ve pazarlama çerezleri aktif edildiğinde bu bölüm
              güncellenecektir.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-lg font-bold text-bone">
              3. Çerez Yönetimi
            </h2>
            <p>
              Tarayıcı ayarlarınızdan çerezleri silme veya engelleme hakkına
              sahipsiniz. Ancak bu durumda sitenin bazı özellikleri düzgün
              çalışmayabilir.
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
