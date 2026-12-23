import { HeroSection } from '../sections/HeroSection';
import {
  CompanyIntroSection,
  Interactive3DShowcaseSection,
  FeaturedProductsSection,
  TrendingProductsSection,
  OurServicesSection,
} from '../sections/HomeShowcaseSections';
import {
  ManufacturingCapabilitiesSection,
  LatestCreationsSection,
  WhyChooseUsSection,
  SpecialOffersSection,
  CustomerTestimonialsSection,
} from '../sections/HomeCraftAndTrustSections';

export default function HomePage() {
  return (
    <main>
      <HeroSection />
      <CompanyIntroSection />
      <Interactive3DShowcaseSection />
      <FeaturedProductsSection />
      <TrendingProductsSection />
      <OurServicesSection />
      <ManufacturingCapabilitiesSection />
      <LatestCreationsSection />
      <WhyChooseUsSection />
      <SpecialOffersSection />
      <CustomerTestimonialsSection />
    </main>
  );
}
