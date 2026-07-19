import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import ContactSection from "@/components/home/ContactSection";

export const metadata: Metadata = {
  title: "İletişim",
  description:
    "Motoport Kadıköy iletişim bilgileri: adres, telefon, çalışma saatleri ve yol tarifi. Kadıköy motosiklet ekipmanı mağazası.",
};

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="İletişim"
        title="Bize Ulaşın"
        description="Ürünler, beden ve stok bilgisi için arayabilir, WhatsApp'tan yazabilir veya doğrudan mağazamıza gelebilirsiniz."
      />
      <ContactSection />
    </>
  );
}
