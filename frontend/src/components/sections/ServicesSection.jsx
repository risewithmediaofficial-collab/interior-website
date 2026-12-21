import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { SERVICES } from '../../data/servicesData'
import { FadeIn, TextReveal } from '../MotionPrimitives'

export default function ServicesSection() {
  const primaryServices = SERVICES.slice(0, 4)
  const wardrobeService = SERVICES[4]

  return (
    <section className="mx-auto max-w-6xl px-6 py-20 lg:px-10 lg:py-28">
      <div className="mb-14 text-center">
        <TextReveal>
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.22em] text-[#4A90D9]">
            What We Craft
          </p>
        </TextReveal>
        <TextReveal delay={0.05}>
          <h2 className="mx-auto max-w-lg text-[28px] font-semibold leading-tight tracking-[-0.02em] text-[#0F172A] sm:text-[34px] lg:text-[40px]">
            Doors. Windows. <span className="text-[#2B3990]">Whole Homes.</span>
          </h2>
        </TextReveal>
      </div>

      {/* 4-column swatch cards with peeled-corner texture strip */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {primaryServices.map((service, index) => (
          <FadeIn key={service.id} delay={index * 0.05}>
            <Link
              to={service.to}
              className="group relative flex h-56 overflow-hidden rounded-lg border border-[#E6ECF8] bg-white transition-all duration-200 hover:-translate-y-1 hover:border-[#4A90D9]"
            >
              <div className="flex w-[62%] flex-col justify-between p-5">
                <div>
                  <h3 className="text-base font-semibold text-[#0F172A] transition-colors group-hover:text-[#2B3990]">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#52607A]">
                    {service.shortDesc}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2B3990]">
                  <span>Explore</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                </span>
              </div>

              <div className="relative w-[38%] overflow-hidden bg-[#F3F6FB]">
                <img
                  src={service.image}
                  alt={service.alt}
                  width={service.width}
                  height={service.height}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="absolute right-0 top-0 h-5 w-5 bg-white"
                  style={{ clipPath: 'polygon(0 0, 100% 0, 100% 100%)' }}
                />
                <div
                  aria-hidden="true"
                  className="absolute right-0 top-0 h-5 w-5 bg-[#2B3990]/20"
                  style={{ clipPath: 'polygon(0 0, 0 100%, 100% 100%)' }}
                />
              </div>
            </Link>
          </FadeIn>
        ))}
      </div>

      {wardrobeService && (
        <FadeIn delay={0.2} className="mt-8 flex justify-center">
          <Link
            to={wardrobeService.to}
            className="group inline-flex items-center gap-3 rounded-full border border-[#E6ECF8] bg-[#F3F6FB] px-5 py-2.5 text-xs font-medium text-[#0F172A] transition-colors hover:border-[#2B3990]"
          >
            <span className="font-semibold text-[#2B3990]">{wardrobeService.title}</span>
            <span className="text-[#52607A]">— {wardrobeService.shortDesc}</span>
            <ArrowRight className="h-3.5 w-3.5 text-[#2B3990] transition-transform duration-200 group-hover:translate-x-0.5" />
          </Link>
        </FadeIn>
      )}
    </section>
  )
}
