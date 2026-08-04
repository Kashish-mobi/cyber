import MainSection from "@/app/components/MainSection";
import FeatureSection from "@/app/components/FeatureSection";
import CategorySection from "@/app/components/CategorySection";
import PDPSection from "@/app/components/PDPSection";
import PopularSection from "@/app/components/PopularSection";
import DiscountedSection from "@/app/components/DiscountedSection";
import BannerSection from "@/app/components/BannerSection";

export default function Page() {
  return (
    <div>
      <MainSection />
      <FeatureSection />
      <CategorySection />
      <PDPSection />
      <PopularSection />
      <DiscountedSection />
      <BannerSection />
    </div>
  );
}
