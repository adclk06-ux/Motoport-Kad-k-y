import type { Metadata } from "next";
import {
  ShieldCheck,
  Search,
  BadgeCheck,
  HeartHandshake,
  Bike,
} from "lucide-react";
import PageHeader from "@/components/PageHeader";
import FerhatBuzcu from "@/components/FerhatBuzcu";
import Button from "@/components/ui/Button";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Hakkımızda",
  description:
    "Motoport Kadıköy hakkında. Ferhat Buzcu öncülüğünde Kadıköy'de motosiklet ekipmanı, parça ve aksesuar mağazası.",
};

const values = [
  {
    Icon: ShieldCheck,
    title: "Güvenlik",
    text: "Sürücünün güvenliğini her zaman ön planda tutmak.",
  },
  {
    Icon: Search,
    title: "Doğru yönlendirme",
    text: "İhtiyaca ve motosiklete uygun ürünler önermek.",
  },
  {
    Icon: BadgeCheck,
    title: "Kalite",
    text: "Güvenilir ürün ve markaları tercih etmek.",
  },
  {
    Icon: HeartHandshake,
    title: "Samimiyet",
    text: "Satış odaklı değil, çözüm odaklı iletişim kurmak.",
  },
  {
    Icon: Bike,
    title: "Motosiklet kültürü",
    text: "Sürücülerle aynı tutkuyu paylaşmak.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="Hakkımızda"
        title="Motosiklet Tutkusundan Gelen Deneyim"
        description="Ferhat Buzcu öncülüğünde, motosiklet sürücülerine doğru ekipman, güvenilir ürün ve bilinçli tercihler sunmak için çalışıyoruz."
      />

      <section className="bg-carbon-900">
        <div className="mx-auto max-w-content px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
            <div className="space-y-6 text-base leading-relaxed text-bone-muted">
              <p>
                Ferhat Buzcu öncülüğünde faaliyet gösteren Motoport Kadıköy,
                motosiklet kullanıcılarını doğru ekipman, güvenilir ürünler ve
                bilinçli tercihlerle buluşturmayı amaçlar. Sürücü
                ekipmanlarından motosiklet parçaları ve aksesuarlarına uzanan
                ürün seçkimizle, her sürücünün ihtiyacına uygun çözümler
                sunuyoruz.
              </p>
              <p>
                Bizim için motosiklet yalnızca bir ulaşım aracı değil;
                özgürlük, tutku ve yaşam biçimidir. Bu anlayışla
                müşterilerimize yalnızca ürün sunmakla kalmıyor, ihtiyaçlarına
                uygun ekipmanı ve motosikletleriyle uyumlu parçaları seçmelerine
                yardımcı oluyoruz.
              </p>
              <p>
                Kadıköy&apos;deki mağazamızda güvenliği, kaliteyi ve samimi hizmet
                anlayışını bir araya getiriyor; motosiklet tutkunlarının
                kendilerini ait hissedebileceği güçlü bir buluşma noktası
                oluşturmayı hedefliyoruz.
              </p>
              <div className="pt-2">
                <Button href="/iletisim" variant="primary">
                  Bize Ulaşın
                </Button>
              </div>
            </div>

            <div className="space-y-4">
              <h2 className="font-display text-2xl font-bold text-bone">
                Değerlerimiz
              </h2>
              {values.map(({ Icon, title, text }) => (
                <div
                  key={title}
                  className="flex items-start gap-4 rounded-xl border border-carbon-700/70 bg-carbon-850 p-5"
                >
                  <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-carbon-800 text-accent">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-display text-base font-bold text-bone">
                      {title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-bone-muted">
                      {text}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <FerhatBuzcu />

      <section className="bg-carbon-950">
        <div className="mx-auto max-w-content px-4 py-14 text-center sm:px-6 lg:px-8">
          <h2 className="font-display text-2xl font-bold text-bone">
            Bizi ziyaret edin
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-base leading-relaxed text-bone-muted">
            Doğru ekipman, doğru parça ve güvenilir yol arkadaşlığı için
            Kadıköy&apos;deki mağazamıza bekleriz.
          </p>
          <div className="mt-6">
            <Button href={siteConfig.contact.directionsUrl} external>
              Yol Tarifi Al
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
