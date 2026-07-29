import Headers from './components/Headers'
import MainSection from './components/MainSection'
import FeatureSection from './components/FeatureSection'
import CategorySection from './components/CategorySection'
import PDPSection from './components/PDPSection'
import PopularSection from './components/PopularSection'
import DiscountedSection from './components/DiscountedSection'
import BannerSection from './components/BannerSection'
import Footer from './components/Footer'
const page = () => {
  return (
    <div>
      <Headers />
      <MainSection />
      <FeatureSection />
      <CategorySection />
      <PDPSection />
      <PopularSection />
      <DiscountedSection />
      <BannerSection />
      <Footer />
    </div>
  )
}

export default page