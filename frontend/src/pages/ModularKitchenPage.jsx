import ServicePageTemplate from '../components/sections/ServicePageTemplate'
import serviceKitchen from '../assets/images/service-kitchen.webp'

export default function ModularKitchenPage() {
  return (
    <ServicePageTemplate
      seoTitle="Modular Kitchen in Hosur, Krishnagiri & Dharmapuri"
      seoDescription="Minimalist, ergonomic Modular Kitchen in Hosur, Krishnagiri, and Dharmapuri. Matte handleless cabinetry, quartz countertops, and soft-close storage."
      path="/modular-kitchen"
      serviceName="Modular Kitchens"
      eyebrow="Modular Kitchen"
      headline="Effortless Everyday Utility."
      intro="Clean-lined modular kitchens designed around your cooking workflow, with moisture-resistant carcasses and durable matte finishes."
      image={serviceKitchen}
      imageAlt="Minimalist modular kitchen with matte beige and sage green cabinetry and limestone island"
      highlights={[
        {
          title: 'Ergonomic Layouts',
          description: 'L-shaped, parallel, and island kitchens tailored to your floor plan.',
        },
        {
          title: 'Durable Cabinetry',
          description: 'BWP-grade boards, PVC-edged shutters, and soft-close channels.',
        },
        {
          title: 'Smart Storage',
          description: 'Pull-out pantries, corner units, and integrated appliance housing.',
        },
      ]}
      locationsNote="Custom Modular Kitchen in Hosur, Krishnagiri, and Dharmapuri with 3D planning."
    />
  )
}
