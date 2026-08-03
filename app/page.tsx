import Header from "@/app/components/Header";
import MainSection from "@/app/components/MainSection";
import FeatureSection from "@/app/components/FeatureSection";
import CategorySection from "@/app/components/CategorySection";
import PDPSection from "@/app/components/PDPSection";
import PopularSection from "@/app/components/PopularSection";
import DiscountedSection from "@/app/components/DiscountedSection";
import BannerSection from "@/app/components/BannerSection";
import Footer from "@/app/components/Footer";

export default function Page() {
  return (
    <div>
      <Header />
      <MainSection />
      <FeatureSection />
      <CategorySection />
      <PDPSection />
      <PopularSection />
      <DiscountedSection />
      <BannerSection />
      <Footer />
    </div>
  );
}
