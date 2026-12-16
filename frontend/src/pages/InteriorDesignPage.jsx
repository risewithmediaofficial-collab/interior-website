import ServicePageTemplate from '../components/sections/ServicePageTemplate'
import serviceInterior from '../assets/images/service-interior.webp'

export default function InteriorDesignPage() {
  return (
    <ServicePageTemplate
      seoTitle="Interior Designers in Krishnagiri, Hosur & Dharmapuri"
      seoDescription="Bespoke residential interior design, living rooms, bedrooms, and custom wardrobes by Interior Designers in Krishnagiri, Hosur, and Dharmapuri."
      path="/interior-design"
      serviceName="Residential Interior Design"
      eyebrow="Interior Design"
      headline="Calm, Functional Living Spaces."
      intro="Tailored home interiors, living rooms, bedrooms, and bespoke wardrobes crafted for enduring comfort across Krishnagiri, Hosur, and Dharmapuri."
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
          title: 'Move-In-Ready Delivery',
          description: 'Single-point coordination from 3D visualization to final handover.',
        },
      ]}
      locationsNote="Serving residential projects as Interior Designers in Krishnagiri, Hosur, and Dharmapuri."
    />
  )
}
