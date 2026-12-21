import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { motion } from 'framer-motion'
import heroInterior from '../../assets/images/hero-interior.webp'
import servicePvcDoor from '../../assets/images/service-pvc-door.webp'
import { SERVICES } from '../../data/servicesData'
import { useMotionConfig } from '../../hooks/useMotionConfig'
import { TextReveal } from '../MotionPrimitives'

export default function HeroSection() {
  const { shouldReduceMotion } = useMotionConfig()

  return (
    <section className="relative overflow-hidden bg-white pt-10 lg:pt-14">
      {/* Subtle architectural blueprint grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[520px] opacity-[0.045]"
        style={{
          backgroundImage:
            'linear-gradient(to right, #2B3990 1px, transparent 1px), linear-gradient(to bottom, #2B3990 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      />

      <div className="relative mx-auto max-w-6xl px-6 text-center lg:px-10">
        <TextReveal immediate>
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.22em] text-[#4A90D9]">
            Krishnagiri &middot; Hosur &middot; Dharmapuri
          </p>
        </TextReveal>
        <TextReveal immediate delay={0.06}>
          <h1 className="mx-auto max-w-3xl text-[34px] font-semibold leading-[1.08] tracking-[-0.03em] text-[#0F172A] sm:text-[42px] lg:text-[50px]">
            Frames That Welcome <span className="text-[#2B3990]">Quiet.</span>
          </h1>
        </TextReveal>
        <TextReveal immediate delay={0.12}>
          <p className="mt-3 font-serif text-lg italic text-[#2B3990] sm:text-xl">
            Built with Science, Built for Future.
          </p>
        </TextReveal>

        {/* Organic cutout showcase */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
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
            className="w-full max-w-[540px] overflow-hidden bg-[#F3F6FB] ring-1 ring-[#2B3990]/10"
            style={{ clipPath: 'url(#hero-organic-cutout)' }}
          >
            <img
              src={heroInterior}
              alt="Sunlit minimal living room with slim-frame uPVC windows"
              width={1344}
              height={756}
              fetchPriority="high"
              decoding="async"
              className="aspect-[16/10] w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
            />
          </div>

          <div
            className="hidden w-32 overflow-hidden bg-[#F3F6FB] shadow-lg shadow-[#2B3990]/15 sm:block md:absolute md:-right-4 md:bottom-4 md:w-36"
            style={{ clipPath: 'url(#hero-accent-cutout)' }}
          >
            <img
              src={servicePvcDoor}
              alt="uPVC door with frosted glass and louvered panel"
              width={1000}
              height={1000}
              fetchPriority="high"
              decoding="async"
              className="aspect-square w-full object-cover"
            />
          </div>
        </motion.div>

        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
          className="mt-6 flex flex-col items-center gap-4"
        >
          <Link
            to="/contact"
            className="group inline-flex items-center gap-2 rounded-full bg-[#2B3990] px-7 py-3 text-base font-medium text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#4A90D9]"
          >
            <span>Book Free Measure</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
          </Link>
        </motion.div>
      </div>

      {/* Full-bleed 5-column horizontal strip */}
      <div className="mt-14 grid grid-cols-2 gap-1.5 px-1.5 sm:grid-cols-3 lg:grid-cols-5">
        {SERVICES.map((service) => (
          <Link
            key={service.id}
            to={service.to}
            className="group relative overflow-hidden bg-[#F3F6FB]"
          >
            <img
              src={service.image}
              alt={service.alt}
              width={service.width}
              height={service.height}
              loading="lazy"
              decoding="async"
              className="aspect-[4/4.6] w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.05]"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#131B4D]/85 via-[#131B4D]/35 to-transparent p-4">
              <span className="text-xs font-semibold tracking-wide text-white">
                {service.title}
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  )
}
