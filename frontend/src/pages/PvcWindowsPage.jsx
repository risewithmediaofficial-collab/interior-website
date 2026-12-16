import ServicePageTemplate from '../components/sections/ServicePageTemplate'
import servicePvcWindow from '../assets/images/service-pvc-window.webp'

export default function PvcWindowsPage() {
  return (
    <ServicePageTemplate
      seoTitle="PVC Windows in Hosur, Krishnagiri & Dharmapuri"
      seoDescription="Energy-efficient, sound-insulating uPVC and PVC Windows in Hosur, Krishnagiri, and Dharmapuri. Sliding, casement, and fixed architectural windows."
      path="/pvc-windows"
      serviceName="PVC & uPVC Windows"
      eyebrow="PVC Windows"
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
          title: 'Low Maintenance',
          description: 'UV-stabilized frames that never need repainting.',
        },
      ]}
      locationsNote="Precision-fitted PVC Windows in Hosur, Krishnagiri, and Dharmapuri."
    />
  )
}
