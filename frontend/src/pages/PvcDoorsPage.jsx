import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Phone } from 'lucide-react'
import ServicePageTemplate from '../components/sections/ServicePageTemplate'
import ProductTypesGrid from '../components/sections/ProductTypesGrid'
import UpvcSpecsSection from '../components/sections/UpvcSpecsSection'
import RepairServicesSection from '../components/sections/RepairServicesSection'
import { UPVC_DOOR_TYPES, DOOR_SERVICE_PILLARS } from '../data/servicesData'
import { SITE_INFO } from '../data/siteData'
import servicePvcDoor from '../assets/images/service-pvc-door.webp'

export default function PvcDoorsPage() {
  const [activePillar, setActivePillar] = useState(DOOR_SERVICE_PILLARS[0].id)
  const currentPillar =
    DOOR_SERVICE_PILLARS.find((p) => p.id === activePillar) ||
    DOOR_SERVICE_PILLARS[0]

  return (
    <>
      <ServicePageTemplate
        seoTitle="uPVC Doors in Krishnagiri, Hosur & Dharmapuri"
        seoDescription="Architectural, termite-proof, and weather-resistant uPVC doors for modern homes. Sliding, French, slide & fold, lift & slide, casement, and bathroom uPVC doors."
        path="/pvc-doors"
        serviceName="uPVC Doors"
        eyebrow="uPVC Doors"
        headline="Built to Endure Every Season."
        intro="Sleek, moisture-resistant uPVC doors engineered for balconies, bedrooms, bathrooms, and main entrances."
        image={servicePvcDoor}
        imageAlt="White uPVC door with frosted glass upper panel and slatted lower panel"
        imageWidth={1000}
        imageHeight={1000}
        highlights={[
          {
            title: '100% Termite & Moisture Proof',
            description: 'Zero warping, swelling, or peeling even in wet areas.',
          },
          {
            title: 'Slim Architectural Profiles',
            description: 'Available in sliding, French, slide & fold, and flush styles.',
          },
          {
            title: 'Multi-Point Security',
            description: 'Galvanized steel core with SS 304 rollers and espag locks.',
          },
        ]}
        locationsNote="Custom measurement and installation for uPVC Doors in Krishnagiri, Hosur, and Dharmapuri."
      />

      {/* Interactive Door Service Pillars Bar */}
      <section className="mx-auto max-w-6xl px-6 py-8 lg:px-10">
        <div className="rounded-2xl border border-[#E6ECF8] bg-[#F3F6FB] p-6 sm:p-8">
          <div className="flex flex-wrap gap-2">
            {DOOR_SERVICE_PILLARS.map((pillar) => {
              const isSelected = pillar.id === activePillar
              return (
                <button
                  key={pillar.id}
                  type="button"
                  onClick={() => setActivePillar(pillar.id)}
                  className={`rounded-full px-5 py-2.5 text-base font-medium transition-colors ${
                    isSelected
                      ? 'bg-[#2B3990] text-white'
                      : 'bg-white text-[#52607A] hover:text-[#2B3990]'
                  }`}
                >
                  {pillar.label}
                </button>
              )
            })}
          </div>

          <div className="mt-6 flex flex-col items-start justify-between gap-4 border-t border-[#E6ECF8] pt-6 sm:flex-row sm:items-center">
            <div>
              <h2 className="text-xl font-semibold text-[#0F172A]">
                {currentPillar.headline}
              </h2>
              <p className="mt-1 text-sm text-[#52607A]">{currentPillar.detail}</p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={SITE_INFO.phoneHref}
                className="inline-flex items-center gap-2 rounded-full border border-[#2B3990]/25 bg-white px-5 py-2.5 text-base font-medium text-[#2B3990] transition-colors hover:bg-[#E6ECF8]"
              >
                <Phone className="h-4 w-4" />
                <span>{SITE_INFO.phoneDisplay}</span>
              </a>
              <Link
                to="/contact"
                className="inline-flex items-center rounded-full bg-[#2B3990] px-5 py-2.5 text-base font-medium text-white transition-colors hover:bg-[#4A90D9]"
              >
                Free Estimate
              </Link>
            </div>
          </div>
        </div>
      </section>

      <ProductTypesGrid
        eyebrow="8 Door Types"
        title="Engineered"
        accentWord="Door Styles."
        items={UPVC_DOOR_TYPES}
      />
      <UpvcSpecsSection />
      <RepairServicesSection />
    </>
  )
}
