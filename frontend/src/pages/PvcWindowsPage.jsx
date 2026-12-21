import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Phone } from 'lucide-react'
import ServicePageTemplate from '../components/sections/ServicePageTemplate'
import ProductTypesGrid from '../components/sections/ProductTypesGrid'
import UpvcSpecsSection from '../components/sections/UpvcSpecsSection'
import RepairServicesSection from '../components/sections/RepairServicesSection'
import { UPVC_WINDOW_TYPES, WINDOW_SERVICE_PILLARS } from '../data/servicesData'
import { SITE_INFO } from '../data/siteData'
import servicePvcWindow from '../assets/images/service-pvc-window.webp'

export default function PvcWindowsPage() {
  const [activePillar, setActivePillar] = useState(WINDOW_SERVICE_PILLARS[0].id)
  const currentPillar =
    WINDOW_SERVICE_PILLARS.find((p) => p.id === activePillar) ||
    WINDOW_SERVICE_PILLARS[0]

  return (
    <>
      <ServicePageTemplate
        seoTitle="uPVC Windows in Hosur, Krishnagiri & Dharmapuri"
        seoDescription="Energy-efficient, sound-insulating uPVC Windows in Hosur, Krishnagiri, and Dharmapuri. Casement, sliding, bottom hung, awning, tilt & turn, fixed, garden, and centre hinge systems."
        path="/pvc-windows"
        serviceName="uPVC Windows"
        eyebrow="uPVC Windows"
        headline="Quiet Comfort. Natural Light."
        intro="Acoustic and thermal-insulated uPVC windows that frame outdoor views while keeping heat, dust, and street noise outside."
        image={servicePvcWindow}
        imageAlt="White uPVC awning window on a warm beige exterior wall"
        imageWidth={500}
        imageHeight={500}
        highlights={[
          {
            title: 'Thermal & Acoustic Seal',
            description: 'Double-sealed profiles reduce outside noise and indoor heat.',
          },
          {
            title: 'Weather & Dust Tight',
            description: 'Fusion-welded corners prevent monsoon leaks and drafts.',
          },
          {
            title: 'Zero Repainting',
            description: 'UV-stabilized frames that stay bright for decades.',
          },
        ]}
        locationsNote="Precision-fitted uPVC Windows in Hosur, Krishnagiri, and Dharmapuri."
      />

      {/* Interactive Service Pillars Bar */}
      <section className="mx-auto max-w-6xl px-6 py-8 lg:px-10">
        <div className="rounded-2xl border border-[#E6ECF8] bg-[#F3F6FB] p-6 sm:p-8">
          <div className="flex flex-wrap gap-2">
            {WINDOW_SERVICE_PILLARS.map((pillar) => {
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
        eyebrow="8 Window Types"
        title="Shutters For"
        accentWord="Every Window."
        items={UPVC_WINDOW_TYPES}
      />
      <UpvcSpecsSection />
      <RepairServicesSection />
    </>
  )
}
