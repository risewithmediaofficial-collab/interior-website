import SeoHead from '../seo/SeoHead'
import { localBusinessSchema } from '../seo/schemas'
import HeroSection from '../components/sections/HeroSection'
import AboutSection from '../components/sections/AboutSection'
import FeaturedProjectsSection from '../components/sections/FeaturedProjectsSection'
import HomeCtaSection from '../components/sections/HomeCtaSection'

export default function HomePage() {
  return (
    <>
      <SeoHead
        title="Interior Designers & PVC Solutions in Krishnagiri, Hosur & Dharmapuri"
        description="Thoughtful residential interior design, PVC doors, uPVC windows, modular kitchens, and custom wardrobes in Krishnagiri, Hosur, and Dharmapuri, Tamil Nadu."
        path="/"
        schema={localBusinessSchema}
      />
      <HeroSection />
      <AboutSection />
      <FeaturedProjectsSection />
      <HomeCtaSection />
    </>
  )
}
