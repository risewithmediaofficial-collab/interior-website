import ServicePageTemplate from '../components/sections/ServicePageTemplate'
import servicePvcDoor from '../assets/images/service-pvc-door.webp'

export default function PvcDoorsPage() {
  return (
    <ServicePageTemplate
      seoTitle="PVC Doors in Krishnagiri, Hosur & Dharmapuri"
      seoDescription="Architectural, termite-proof, and weather-resistant PVC and uPVC doors for modern homes. Expert installation of PVC Doors in Krishnagiri, Hosur, and Dharmapuri."
      path="/pvc-doors"
      serviceName="PVC & uPVC Doors"
      eyebrow="PVC Doors"
      headline="Built to Endure Every Season."
      intro="Sleek, moisture-resistant PVC and uPVC doors engineered for balconies, bedrooms, bathrooms, and main entrances."
      image={servicePvcDoor}
      imageAlt="White uPVC door with frosted glass upper panel and slatted lower panel"
      imageWidth={1000}
      imageHeight={1000}
      highlights={[
        {
          title: '100% Termite & Moisture Proof',
          description: 'Zero warping, swelling, or peeling even in humid spaces.',
        },
        {
          title: 'Slim Architectural Profiles',
          description: 'Available in sliding, casement, and flush-panel styles.',
        },
        {
          title: 'Precision Hardware',
          description: 'Multi-point locking systems and smooth, silent rollers.',
        },
      ]}
      locationsNote="Custom measurement and installation for PVC Doors in Krishnagiri, Hosur, and Dharmapuri."
    />
  )
}
