import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { STUDIO_STATS } from '../../data/siteData'
import aboutStudio from '../../assets/images/about-studio.webp'
import serviceInterior from '../../assets/images/service-interior.webp'
import serviceKitchen from '../../assets/images/service-kitchen.webp'
import servicePvcDoor from '../../assets/images/service-pvc-door.webp'
import servicePvcWindow from '../../assets/images/service-pvc-window.webp'
import serviceWardrobe from '../../assets/images/service-wardrobe.webp'
import projectBedroom from '../../assets/images/project-bedroom.webp'
import { FadeIn, ImageReveal, TextReveal } from '../MotionPrimitives'

const CIRCLE_SWATCHES = [
  { src: aboutStudio, alt: 'Studio lounge', pos: 'left-4 top-2 h-11 w-11' },
  { src: serviceKitchen, alt: 'Modular kitchen', pos: 'left-20 top-0 h-8 w-8' },
  { src: servicePvcDoor, alt: 'uPVC door', pos: 'right-12 top-3 h-10 w-10' },
  { src: serviceWardrobe, alt: 'Wardrobe', pos: 'left-0 top-16 h-9 w-9' },
  { src: servicePvcWindow, alt: 'uPVC window', pos: 'left-14 top-14 h-12 w-12' },
  { src: projectBedroom, alt: 'Bedroom', pos: 'right-4 top-16 h-11 w-11' },
  { src: serviceInterior, alt: 'Living space', pos: 'left-24 top-28 h-9 w-9' },
]

export default function AboutSection() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-20 lg:px-10 lg:py-28">
      <div className="grid items-start gap-10 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <TextReveal>
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.22em] text-[#4A90D9]">
              3+ Years of Craft
            </p>
          </TextReveal>
          <TextReveal delay={0.05}>
            <h2 className="text-[28px] font-semibold leading-[1.12] tracking-[-0.02em] text-[#0F172A] sm:text-[34px] lg:text-[40px]">
              Three Years. <span className="text-[#2B3990]">Built to Last.</span>
            </h2>
          </TextReveal>

          <FadeIn delay={0.1} className="mt-8 grid grid-cols-2 gap-6 sm:grid-cols-4">
            {STUDIO_STATS.map((stat) => (
              <div key={stat.label} className="border-l-2 border-[#2B3990]/20 pl-3.5">
                <p className="text-2xl font-bold tracking-tight text-[#2B3990]">
                  {stat.value}
                </p>
                <p className="mt-0.5 text-sm font-medium text-[#52607A]">
                  {stat.label}
                </p>
              </div>
            ))}
          </FadeIn>

          <FadeIn delay={0.15} className="mt-7">
            <Link
              to="/about"
              className="group inline-flex items-center gap-2 text-base font-semibold text-[#2B3990] transition-colors hover:text-[#4A90D9]"
            >
              <span>Our Story</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
          </FadeIn>
        </div>

        {/* Circular floating swatch cluster */}
        <FadeIn delay={0.1} className="hidden lg:col-span-5 lg:flex lg:justify-end">
          <div className="relative h-40 w-56">
            {CIRCLE_SWATCHES.map((item) => (
              <div
                key={item.alt}
                className={`absolute overflow-hidden rounded-full border-2 border-white bg-[#F3F6FB] shadow-sm transition-transform duration-300 hover:scale-110 ${item.pos}`}
              >
                <img
                  src={item.src}
                  alt={item.alt}
                  width={120}
                  height={120}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
              </div>
            ))}
          </div>
        </FadeIn>
      </div>

      {/* Full-width editorial interior photograph */}
      <ImageReveal className="mt-12 overflow-hidden rounded-xl bg-[#F3F6FB] ring-1 ring-[#E6ECF8]">
        <img
          src={serviceInterior}
          alt="Residential living and dining interior crafted by Thenral"
          width={1152}
          height={864}
          loading="lazy"
          decoding="async"
          className="aspect-[16/9] w-full object-cover transition-transform duration-700 hover:scale-[1.02]"
        />
      </ImageReveal>
    </section>
  )
}
