import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { SERVICES } from '../../data/servicesData'
import { FadeIn } from '../MotionPrimitives'

export default function ServicesSection() {
  const primaryServices = SERVICES.slice(0, 4)
  const wardrobeService = SERVICES[4]

  return (
    <section className="mx-auto max-w-6xl px-6 py-20 lg:px-10 lg:py-28">
      <FadeIn className="mb-14 text-center">
        <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#737C62]">
          Spaces &amp; Surfaces
        </p>
        <h2 className="mx-auto max-w-lg text-3xl font-semibold leading-tight tracking-[-0.02em] text-[#171717] sm:text-4xl">
          We design beyond layout — surfaces and profiles define comfort.
        </h2>
      </FadeIn>

      {/* 4-column swatch cards with peeled-corner texture strip */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {primaryServices.map((service, index) => (
          <FadeIn key={service.id} delay={index * 0.05}>
            <Link
              to={service.to}
              className="group relative flex h-56 overflow-hidden rounded-lg border border-[#EAE8E1] bg-white transition-colors duration-200 hover:border-[#737C62]/50"
            >
              {/* Left editorial text block */}
              <div className="flex w-[62%] flex-col justify-between p-5">
                <div>
                  <h3 className="text-base font-semibold text-[#171717] transition-colors group-hover:text-[#737C62]">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#777777]">
                    {service.shortDesc}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#171717]">
                  <span>Explore</span>
                  <ArrowRight className="h-3 w-3 transition-transform duration-200 group-hover:translate-x-0.5" />
                </span>
              </div>

              {/* Right photographic texture strip with peeled corner */}
              <div className="relative w-[38%] overflow-hidden bg-[#EAE8E1]">
                <img
                  src={service.image}
                  alt={service.alt}
                  width={service.width}
                  height={service.height}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                />
                {/* Subtle folded corner flap */}
                <div
                  aria-hidden="true"
                  className="absolute right-0 top-0 h-5 w-5 bg-[#FAFAF7]"
                  style={{ clipPath: 'polygon(0 0, 100% 0, 100% 100%)' }}
                />
                <div
                  aria-hidden="true"
                  className="absolute right-0 top-0 h-5 w-5 bg-[#171717]/15"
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
            className="group inline-flex items-center gap-3 rounded-full border border-[#EAE8E1] bg-white px-5 py-2.5 text-xs font-medium text-[#171717] transition-colors hover:border-[#737C62]"
          >
            <span className="font-semibold">{wardrobeService.title}</span>
            <span className="text-[#777777]">— {wardrobeService.shortDesc}</span>
            <ArrowRight className="h-3.5 w-3.5 text-[#737C62] transition-transform duration-200 group-hover:translate-x-0.5" />
          </Link>
        </FadeIn>
      )}
    </section>
  )
}
