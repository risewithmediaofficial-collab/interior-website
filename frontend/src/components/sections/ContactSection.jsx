import { useState } from 'react'
import { Phone, MessageCircle, MapPin, Mail, Check } from 'lucide-react'
import { SITE_INFO } from '../../data/siteData'
import { FadeIn, TextReveal } from '../MotionPrimitives'

const INITIAL_FORM = {
  name: '',
  phone: '',
  location: 'Krishnagiri',
  service: 'uPVC Windows',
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
    <section id="contact" className="mx-auto max-w-6xl px-6 py-16 lg:px-10 lg:py-24">
      <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <TextReveal immediate>
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.22em] text-[#4A90D9]">
              Get in Touch
            </p>
          </TextReveal>
          <TextReveal immediate delay={0.05}>
            <h1 className="text-[34px] font-semibold tracking-tight text-[#0F172A] sm:text-[42px] lg:text-[48px]">
              Talk to Our <span className="text-[#2B3990]">Team.</span>
            </h1>
          </TextReveal>
          <FadeIn immediate delay={0.1}>
            <p className="mt-4 max-w-md text-base leading-relaxed text-[#52607A]">
              Free on-site measurement across Krishnagiri, Hosur, and Dharmapuri.
            </p>

            <div className="mt-8 space-y-4 border-t border-[#E6ECF8] pt-8">
              <a
                href={SITE_INFO.phoneHref}
                className="flex items-center gap-4 text-base font-semibold text-[#0F172A] transition-colors hover:text-[#2B3990]"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#F3F6FB] text-[#2B3990]">
                  <Phone className="h-4 w-4" />
                </span>
                <span>{SITE_INFO.phoneDisplay}</span>
              </a>

              <a
                href={SITE_INFO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 text-base font-semibold text-[#0F172A] transition-colors hover:text-[#2B3990]"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#2B3990]/10 text-[#2B3990]">
                  <MessageCircle className="h-4 w-4" />
                </span>
                <span>WhatsApp Enquiry</span>
              </a>

              <a
                href={`mailto:${SITE_INFO.emailDisplay}`}
                className="flex items-center gap-4 text-base text-[#52607A] transition-colors hover:text-[#2B3990]"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#F3F6FB] text-[#2B3990]">
                  <Mail className="h-4 w-4" />
                </span>
                <span>{SITE_INFO.emailDisplay}</span>
              </a>

              <div className="flex items-start gap-4 text-sm leading-relaxed text-[#52607A]">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#F3F6FB] text-[#2B3990]">
                  <MapPin className="h-4 w-4" />
                </span>
                <span className="pt-1">{SITE_INFO.address}</span>
              </div>
            </div>
          </FadeIn>
        </div>

        <FadeIn delay={0.12} className="lg:col-span-7">
          <div className="rounded-2xl border border-[#E6ECF8] bg-[#F3F6FB]/70 p-6 sm:p-10">
            {submitted ? (
              <div className="flex flex-col items-start gap-4 py-8">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#2B3990] text-white">
                  <Check className="h-5 w-5" />
                </span>
                <h2 className="text-xl font-semibold text-[#0F172A]">
                  Enquiry Received.
                </h2>
                <p className="text-sm text-[#52607A]">
                  {SITE_INFO.proprietor} and the Thenral team will call you shortly.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-2 text-sm font-semibold text-[#2B3990] underline underline-offset-4"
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
                      className="mb-2 block text-xs font-semibold uppercase tracking-wider text-[#52607A]"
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
                      className="w-full rounded-xl border border-[#E6ECF8] bg-white px-4 py-3 text-base text-[#0F172A] outline-none transition-colors focus:border-[#2B3990]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="mb-2 block text-xs font-semibold uppercase tracking-wider text-[#52607A]"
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
                      className="w-full rounded-xl border border-[#E6ECF8] bg-white px-4 py-3 text-base text-[#0F172A] outline-none transition-colors focus:border-[#2B3990]"
                    />
                  </div>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-location"
                      className="mb-2 block text-xs font-semibold uppercase tracking-wider text-[#52607A]"
                    >
                      Location
                    </label>
                    <select
                      id="contact-location"
                      name="location"
                      value={form.location}
                      onChange={handleChange}
                      className="w-full rounded-xl border border-[#E6ECF8] bg-white px-4 py-3 text-base text-[#0F172A] outline-none transition-colors focus:border-[#2B3990]"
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
                      className="mb-2 block text-xs font-semibold uppercase tracking-wider text-[#52607A]"
                    >
                      Requirement
                    </label>
                    <select
                      id="contact-service"
                      name="service"
                      value={form.service}
                      onChange={handleChange}
                      className="w-full rounded-xl border border-[#E6ECF8] bg-white px-4 py-3 text-base text-[#0F172A] outline-none transition-colors focus:border-[#2B3990]"
                    >
                      <option value="uPVC Windows">uPVC Windows</option>
                      <option value="uPVC Doors">uPVC Doors</option>
                      <option value="Interior Design">Interior Design</option>
                      <option value="Modular Kitchen">Modular Kitchen</option>
                      <option value="Wardrobes">Wardrobes</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="mb-2 block text-xs font-semibold uppercase tracking-wider text-[#52607A]"
                  >
                    Note
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={3}
                    value={form.message}
                    onChange={handleChange}
                    placeholder="New home, renovation, or uPVC doors & windows..."
                    className="w-full resize-none rounded-xl border border-[#E6ECF8] bg-white px-4 py-3 text-base text-[#0F172A] outline-none transition-colors focus:border-[#2B3990]"
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center rounded-full bg-[#2B3990] px-7 py-3.5 text-base font-semibold text-white transition-colors duration-200 hover:bg-[#4A90D9] sm:w-auto"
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
