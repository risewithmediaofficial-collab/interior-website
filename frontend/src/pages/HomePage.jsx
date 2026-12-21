import SeoHead from '../seo/SeoHead'
import { localBusinessSchema } from '../seo/schemas'
import HeroSection from '../components/sections/HeroSection'
import AboutSection from '../components/sections/AboutSection'
import ServicesSection from '../components/sections/ServicesSection'
import UpvcSpecsSection from '../components/sections/UpvcSpecsSection'
import WhyChooseUsSection from '../components/sections/WhyChooseUsSection'
import RepairServicesSection from '../components/sections/RepairServicesSection'
import HomeCtaSection from '../components/sections/HomeCtaSection'

export default function HomePage() {
  return (
    <>
      <SeoHead
        title="uPVC Doors, Windows & Interiors in Krishnagiri, Hosur & Dharmapuri"
        description="Thenral uPVC Doors & Windows — 3+ years of manufacturing, installing & servicing uPVC doors, windows, modular kitchens, and home interiors in Krishnagiri, Hosur, and Dharmapuri."
        path="/"
        schema={localBusinessSchema}
      />
      <HeroSection />
      <AboutSection />
      <ServicesSection />
      <UpvcSpecsSection />
      <WhyChooseUsSection />
      <RepairServicesSection />
      <HomeCtaSection />
    </>
  )
}
