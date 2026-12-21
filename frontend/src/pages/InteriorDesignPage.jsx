import ServicePageTemplate from '../components/sections/ServicePageTemplate'
import StyleExplorerSection from '../components/sections/StyleExplorerSection'
import RepairServicesSection from '../components/sections/RepairServicesSection'
import serviceInterior from '../assets/images/service-interior.webp'

export default function InteriorDesignPage() {
  return (
    <>
      <ServicePageTemplate
        seoTitle="Interiors & uPVC Solutions in Krishnagiri, Hosur & Dharmapuri"
        seoDescription="Bespoke residential interior design, uPVC partitions, cabins, and custom wardrobes by Thenral in Krishnagiri, Hosur, and Dharmapuri."
        path="/interior-design"
        serviceName="Interior Design & uPVC Partitions"
        eyebrow="Services"
        headline="Calm, Functional Living Spaces."
        intro="Tailored home interiors, uPVC partitions, office cabins, and bespoke wardrobes crafted for enduring comfort across Krishnagiri, Hosur, and Dharmapuri."
        image={serviceInterior}
        imageAlt="Minimal luxury residential living and dining interior in warm beige and oak"
        highlights={[
          {
            title: 'Living & Dining',
            description: 'Balanced layouts, custom millwork, and warm, low-maintenance finishes.',
          },
          {
            title: 'Bedrooms & Wardrobes',
            description: 'Floor-to-ceiling storage, soft-close hardware, and restful lighting.',
          },
          {
            title: 'Turnkey Execution',
            description: 'Single-point coordination from 3D visualization to final handover.',
          },
        ]}
        locationsNote="Serving residential and commercial projects in Krishnagiri, Hosur, and Dharmapuri."
      />
      <StyleExplorerSection />
      <RepairServicesSection />
    </>
  )
}
