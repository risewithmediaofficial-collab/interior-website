import { useState } from 'react'
import { Phone, MessageCircle, MapPin, Check } from 'lucide-react'
import { SITE_INFO } from '../../data/siteData'
import { FadeIn } from '../MotionPrimitives'

const INITIAL_FORM = {
  name: '',
  phone: '',
  location: 'Krishnagiri',
  service: 'Interior Design',
  message: '',
}

export default function ContactSection() {
  const [form, setForm] = useState(INITIAL_FORM)
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
    setForm(INITIAL_FORM)
  }

  return (
    <section id="contact" className="mx-auto max-w-7xl px-6 py-20 lg:px-10 lg:py-28">
      <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
        <FadeIn className="lg:col-span-5">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#737C62]">
            Enquiry
          </p>
          <h2 className="font-serif text-3xl font-medium tracking-tight text-[#171717] sm:text-4xl lg:text-5xl">
            Let&apos;s Design Your Space.
          </h2>
          <p className="mt-5 max-w-md text-base leading-relaxed text-[#777777]">
            Book a site visit or request a material consultation across our service
            regions.
          </p>

          <div className="mt-10 space-y-5 border-t border-[#EAE8E1] pt-8">
            <a
              href={SITE_INFO.phoneHref}
              className="flex items-center gap-4 text-sm font-medium text-[#171717] transition-colors hover:text-[#737C62]"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#EAE8E1]">
                <Phone className="h-4 w-4 text-[#171717]" />
              </span>
              <span>{SITE_INFO.phoneDisplay}</span>
            </a>

            <a
              href={SITE_INFO.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 text-sm font-medium text-[#171717] transition-colors hover:text-[#737C62]"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#737C62]/15">
                <MessageCircle className="h-4 w-4 text-[#737C62]" />
              </span>
              <span>WhatsApp Enquiry</span>
            </a>

            <div className="flex items-center gap-4 text-sm text-[#777777]">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#EAE8E1]">
                <MapPin className="h-4 w-4 text-[#171717]" />
              </span>
              <span>Krishnagiri, Hosur &amp; Dharmapuri</span>
            </div>
          </div>
        </FadeIn>

        <FadeIn delay={0.08} className="lg:col-span-7">
          <div className="rounded-2xl border border-[#EAE8E1] bg-white/60 p-6 sm:p-10">
            {submitted ? (
              <div className="flex flex-col items-start gap-4 py-8">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#737C62] text-[#FAFAF7]">
                  <Check className="h-5 w-5" />
                </span>
                <h3 className="text-xl font-semibold text-[#171717]">
                  Thank you for reaching out.
                </h3>
                <p className="text-sm text-[#777777]">
                  Our studio team will contact you shortly to schedule your consultation.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-2 text-sm font-medium text-[#737C62] underline underline-offset-4"
                >
                  Send another enquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="mb-2 block text-xs font-medium uppercase tracking-wider text-[#777777]"
                    >
                      Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Your name"
                      className="w-full rounded-xl border border-[#EAE8E1] bg-[#FAFAF7] px-4 py-3 text-sm text-[#171717] outline-none transition-colors focus:border-[#737C62]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="mb-2 block text-xs font-medium uppercase tracking-wider text-[#777777]"
                    >
                      Phone / WhatsApp
                    </label>
                    <input
                      id="contact-phone"
                      name="phone"
                      type="tel"
                      required
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="+91"
                      className="w-full rounded-xl border border-[#EAE8E1] bg-[#FAFAF7] px-4 py-3 text-sm text-[#171717] outline-none transition-colors focus:border-[#737C62]"
                    />
                  </div>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-location"
                      className="mb-2 block text-xs font-medium uppercase tracking-wider text-[#777777]"
                    >
                      Location
                    </label>
                    <select
                      id="contact-location"
                      name="location"
                      value={form.location}
                      onChange={handleChange}
                      className="w-full rounded-xl border border-[#EAE8E1] bg-[#FAFAF7] px-4 py-3 text-sm text-[#171717] outline-none transition-colors focus:border-[#737C62]"
                    >
                      <option value="Krishnagiri">Krishnagiri</option>
                      <option value="Hosur">Hosur</option>
                      <option value="Dharmapuri">Dharmapuri</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                  <div>
                    <label
                      htmlFor="contact-service"
                      className="mb-2 block text-xs font-medium uppercase tracking-wider text-[#777777]"
                    >
                      Service
                    </label>
                    <select
                      id="contact-service"
                      name="service"
                      value={form.service}
                      onChange={handleChange}
                      className="w-full rounded-xl border border-[#EAE8E1] bg-[#FAFAF7] px-4 py-3 text-sm text-[#171717] outline-none transition-colors focus:border-[#737C62]"
                    >
                      <option value="Interior Design">Interior Design</option>
                      <option value="PVC Doors">PVC Doors</option>
                      <option value="PVC Windows">PVC Windows</option>
                      <option value="Modular Kitchen">Modular Kitchen</option>
                      <option value="Wardrobes">Wardrobes</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="mb-2 block text-xs font-medium uppercase tracking-wider text-[#777777]"
                  >
                    Project Brief
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={3}
                    value={form.message}
                    onChange={handleChange}
                    placeholder="New home, renovation, or PVC doors & windows..."
                    className="w-full resize-none rounded-xl border border-[#EAE8E1] bg-[#FAFAF7] px-4 py-3 text-sm text-[#171717] outline-none transition-colors focus:border-[#737C62]"
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center rounded-full bg-[#171717] px-7 py-3.5 text-sm font-medium text-[#FAFAF7] transition-colors duration-200 hover:bg-[#737C62] sm:w-auto"
                >
                  Request Consultation
                </button>
              </form>
            )}
          </div>
        </FadeIn>
      </div>
    </section>
  )
}
