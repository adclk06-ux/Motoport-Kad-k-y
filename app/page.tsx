import type { Metadata } from "next";
import Hero from "@/components/home/Hero";
import CategoryGrid from "@/components/home/CategoryGrid";
import WhyUs from "@/components/home/WhyUs";
import FeaturedProducts from "@/components/home/FeaturedProducts";
import PartsPromo from "@/components/parts/PartsPromo";
import StoreExperience from "@/components/home/StoreExperience";
import Reviews from "@/components/home/Reviews";
import GoogleReviews from "@/components/GoogleReviews";
import ContactSection from "@/components/home/ContactSection";

export const metadata: Metadata = {
  title: "Motoport Kadıköy | Motosiklet Ekipmanı ve Aksesuar Mağazası Kadıköy",
  description:
    "Kadıköy'de motosiklet ekipmanı mağazası. Kask, mont, eldiven, bot, koruma ekipmanları ve aksesuarlarda uzman danışmanlık ve doğru beden desteği.",
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <CategoryGrid />
      <WhyUs />
      <FeaturedProducts />
      <PartsPromo />
      <StoreExperience />
      <Reviews />
      <GoogleReviews />
      <ContactSection />
    </>
  );
}
