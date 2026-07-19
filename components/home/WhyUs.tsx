import { UserCheck, ShieldCheck, Ruler, MapPin, Headphones } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";

const items = [
  {
    Icon: UserCheck,
    title: "Uzman Ürün Danışmanlığı",
    text: "Sürüş tarzınıza ve ihtiyacınıza göre doğru ekipmanı birlikte seçiyoruz.",
  },
  {
    Icon: ShieldCheck,
    title: "Güvenilir ve Kaliteli Markalar",
    text: "Yalnızca güvenlik standartlarını karşılayan, kendini kanıtlamış ürünler.",
  },
  {
    Icon: Ruler,
    title: "Doğru Beden ve Ekipman Desteği",
    text: "Mağazada deneyerek, doğru beden ve doğru koruma seviyesiyle ayrılırsınız.",
  },
  {
    Icon: MapPin,
    title: "Merkezi Kadıköy Konumu",
    text: "Kadıköy'ün merkezinde, kolay ulaşılabilir bir noktadayız.",
  },
  {
    Icon: Headphones,
    title: "Satış Sonrası Destek",
    text: "Satın alma sonrasında da sorularınız ve ihtiyaçlarınız için yanınızdayız.",
  },
];

export default function WhyUs() {
  return (
    <section className="border-y border-carbon-700/50 bg-carbon-900">
      <div className="mx-auto max-w-content px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <SectionHeading
          eyebrow="Neden Motoport Kadıköy?"
          title="Ekipman Satmıyoruz, Doğru Seçim Yaptırıyoruz"
          description="Motosiklet kültürüne hâkim bir ekiple, her sürücünün kendine en uygun ekipmanla yola çıkmasını sağlıyoruz."
        />

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {items.map(({ Icon, title, text }) => (
            <div
              key={title}
              className="group rounded-xl border border-carbon-700/70 bg-carbon-850 p-6 transition-all duration-300 ease-smooth hover:-translate-y-1 hover:border-accent/50"
            >
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-carbon-800 text-accent transition-colors duration-300 group-hover:bg-accent group-hover:text-bone">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="mt-4 font-display text-base font-bold text-bone">
                {title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-bone-muted">
                {text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
