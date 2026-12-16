import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { motion } from 'framer-motion'
import heroInterior from '../../assets/images/hero-interior.webp'
import serviceKitchen from '../../assets/images/service-kitchen.webp'
import { SERVICES } from '../../data/servicesData'
import { useMotionConfig } from '../../hooks/useMotionConfig'

export default function HeroSection() {
  const { shouldReduceMotion } = useMotionConfig()

  return (
    <section className="relative overflow-hidden bg-[#FAFAF7] pt-10 lg:pt-16">
      {/* Subtle architectural floorplan grid background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[540px] opacity-[0.04]"
        style={{
          backgroundImage:
            'linear-gradient(to right, #171717 1px, transparent 1px), linear-gradient(to bottom, #171717 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      />

      <div className="relative mx-auto max-w-6xl px-6 text-center lg:px-10">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.25em] text-[#737C62]">
            Krishnagiri &middot; Hosur &middot; Dharmapuri
          </p>
          <h1 className="mx-auto max-w-3xl text-4xl font-semibold leading-[1.04] tracking-[-0.03em] text-[#171717] sm:text-5xl lg:text-[4rem]">
            Spaces Designed to Feel Like Home.
          </h1>
        </motion.div>

        {/* Organic torn-paper architectural cutout */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto mt-8 flex max-w-3xl items-center justify-center"
        >
          <svg width="0" height="0" className="absolute">
            <defs>
              <clipPath id="hero-organic-cutout" clipPathUnits="objectBoundingBox">
                <path d="M0.06,0.18 C0.12,0.06 0.28,0.03 0.48,0.02 C0.72,0.01 0.88,0.07 0.94,0.22 C0.99,0.36 0.98,0.62 0.92,0.78 C0.85,0.94 0.64,0.98 0.42,0.97 C0.20,0.96 0.06,0.88 0.02,0.72 C-0.01,0.54 0.01,0.30 0.06,0.18 Z" />
              </clipPath>
              <clipPath id="hero-accent-cutout" clipPathUnits="objectBoundingBox">
                <path d="M0.12,0.12 C0.32,0.02 0.72,0.03 0.88,0.18 C0.98,0.34 0.96,0.74 0.80,0.89 C0.62,0.99 0.24,0.96 0.10,0.80 C-0.02,0.62 0.02,0.26 0.12,0.12 Z" />
              </clipPath>
            </defs>
          </svg>

          <div
            className="w-full max-w-[540px] overflow-hidden bg-[#EAE8E1]"
            style={{ clipPath: 'url(#hero-organic-cutout)' }}
          >
            <img
              src={heroInterior}
              alt="Sunlit minimal living room with warm beige walls and slim-frame PVC windows"
              width={1344}
              height={756}
              fetchPriority="high"
              decoding="async"
              className="aspect-[16/10] w-full object-cover"
            />
          </div>

          <div
            className="hidden w-32 overflow-hidden bg-[#EAE8E1] sm:block md:absolute md:-right-4 md:bottom-4 md:w-36"
            style={{ clipPath: 'url(#hero-accent-cutout)' }}
          >
            <img
              src={serviceKitchen}
              alt="Minimalist sage and limestone modular kitchen detail"
              width={1152}
              height={864}
              fetchPriority="high"
              decoding="async"
              className="aspect-square w-full object-cover"
            />
          </div>
        </motion.div>

        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="mt-6 flex flex-col items-center gap-4"
        >
          <p className="text-sm text-[#777777] sm:text-base">
            Thoughtful interiors. Modern PVC solutions.
          </p>
          <Link
            to="/contact"
            className="group inline-flex items-center gap-2 rounded-full bg-[#171717] px-6 py-2.5 text-xs font-medium uppercase tracking-wider text-[#FAFAF7] transition-colors duration-200 hover:bg-[#737C62]"
          >
            <span>Book a Consultation</span>
            <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
          </Link>
        </motion.div>
      </div>

      {/* Full-bleed 5-column horizontal strip */}
      <div className="mt-14 grid grid-cols-2 gap-1.5 px-1.5 sm:grid-cols-3 lg:grid-cols-5">
        {SERVICES.map((service) => (
          <Link
            key={service.id}
            to={service.to}
            className="group relative overflow-hidden bg-[#EAE8E1]"
          >
            <img
              src={service.image}
              alt={service.alt}
              width={service.width}
              height={service.height}
              loading="lazy"
              decoding="async"
              className="aspect-[4/4.6] w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#171717]/75 via-[#171717]/25 to-transparent p-4">
              <span className="text-xs font-medium tracking-wide text-[#FAFAF7]">
                {service.title}
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  )
}
