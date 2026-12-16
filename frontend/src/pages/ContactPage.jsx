import SeoHead from '../seo/SeoHead'
import { localBusinessSchema } from '../seo/schemas'
import ContactSection from '../components/sections/ContactSection'

export default function ContactPage() {
  return (
    <>
      <SeoHead
        title="Contact Us | Book a Consultation in Krishnagiri, Hosur & Dharmapuri"
        description="Get in touch for interior design, modular kitchens, PVC doors, and uPVC windows in Krishnagiri, Hosur, and Dharmapuri, Tamil Nadu."
        path="/contact"
        schema={localBusinessSchema}
      />
      <div className="pt-4">
        <ContactSection />
      </div>
    </>
  )
}
