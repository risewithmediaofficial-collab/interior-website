import { Link } from 'react-router-dom'
import aboutStudio from '../../assets/images/about-studio.webp'
import serviceInterior from '../../assets/images/service-interior.webp'
import serviceKitchen from '../../assets/images/service-kitchen.webp'
import servicePvcDoor from '../../assets/images/service-pvc-door.webp'
import servicePvcWindow from '../../assets/images/service-pvc-window.webp'
import serviceWardrobe from '../../assets/images/service-wardrobe.webp'
import projectBedroom from '../../assets/images/project-bedroom.webp'
import { FadeIn, ImageReveal } from '../MotionPrimitives'

const CIRCLE_SWATCHES = [
  { src: aboutStudio, alt: 'Studio lounge', pos: 'left-4 top-2 h-11 w-11' },
  { src: serviceKitchen, alt: 'Sage kitchen', pos: 'left-20 top-0 h-8 w-8' },
  { src: servicePvcDoor, alt: 'PVC courtyard door', pos: 'right-12 top-3 h-10 w-10' },
  { src: serviceWardrobe, alt: 'Oak wardrobe', pos: 'left-0 top-16 h-9 w-9' },
  { src: servicePvcWindow, alt: 'uPVC window', pos: 'left-14 top-14 h-12 w-12' },
  { src: projectBedroom, alt: 'Master bedroom', pos: 'right-4 top-16 h-11 w-11' },
  { src: serviceInterior, alt: 'Living space', pos: 'left-24 top-28 h-9 w-9' },
]

export default function AboutSection() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-20 lg:px-10 lg:py-28">
      <div className="grid items-start gap-10 lg:grid-cols-12">
        <FadeIn className="lg:col-span-7">
          <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#737C62]">
            About Studio
          </p>
          <h2 className="text-3xl font-semibold leading-[1.12] tracking-[-0.02em] text-[#171717] sm:text-4xl">
            Designed Around You.
            <br />
            <span className="font-serif font-normal italic text-[#737C62]">
              Built to pause, gather, and live well.
            </span>
          </h2>

          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            <p className="text-xs leading-relaxed text-[#777777] sm:text-sm">
              We craft calm, enduring residential interiors and precision-fitted
              PVC doors and windows for homes across Krishnagiri, Hosur, and
              Dharmapuri.
            </p>
            <div className="space-y-3">
              <p className="text-xs leading-relaxed text-[#777777] sm:text-sm">
                Every surface, joint, and natural light angle is planned around
                how your family moves through the space each day.
              </p>
              <Link
                to="/about"
                className="inline-block text-xs font-semibold uppercase tracking-wider text-[#171717] underline underline-offset-4 transition-colors hover:text-[#737C62]"
              >
                Explore Our Studio
              </Link>
            </div>
          </div>
        </FadeIn>

        {/* Circular floating swatch cluster */}
        <FadeIn delay={0.08} className="hidden lg:col-span-5 lg:flex lg:justify-end">
          <div className="relative h-40 w-56">
            {CIRCLE_SWATCHES.map((item) => (
              <div
                key={item.alt}
                className={`absolute overflow-hidden rounded-full border border-[#EAE8E1] bg-[#EAE8E1] ${item.pos}`}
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
      <ImageReveal className="mt-12 overflow-hidden rounded-xl bg-[#EAE8E1]">
        <img
          src={serviceInterior}
          alt="Minimal luxury living and dining space with warm beige plaster walls and custom oak millwork"
          width={1152}
          height={864}
          loading="lazy"
          decoding="async"
          className="aspect-[16/9] w-full object-cover"
        />
      </ImageReveal>
    </section>
  )
}
