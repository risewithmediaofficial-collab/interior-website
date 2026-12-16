import { PROCESS_STEPS } from '../../data/siteData'
import heroInterior from '../../assets/images/hero-interior.webp'
import servicePvcDoor from '../../assets/images/service-pvc-door.webp'
import projectBedroom from '../../assets/images/project-bedroom.webp'
import { FadeIn } from '../MotionPrimitives'

export default function ProcessSection() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-20 lg:px-10 lg:py-28">
      <FadeIn className="mb-14 text-center">
        <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#737C62]">
          Our Process
        </p>
        <h2 className="text-3xl font-semibold tracking-[-0.02em] text-[#171717] sm:text-4xl">
          From first sketch to quiet handover.
        </h2>
      </FadeIn>

      {/* Desktop architectural constellation diagram */}
      <FadeIn className="relative mx-auto hidden h-[390px] max-w-4xl lg:block">
        <svg
          viewBox="0 0 900 390"
          className="h-full w-full"
          fill="none"
          aria-hidden="true"
        >
          {/* Connecting architectural hairlines */}
          <line x1="120" y1="60" x2="355" y2="330" stroke="#171717" strokeOpacity="0.2" strokeWidth="1" />
          <line x1="280" y1="115" x2="355" y2="330" stroke="#171717" strokeOpacity="0.2" strokeWidth="1" strokeDasharray="4 4" />
          <line x1="650" y1="90" x2="355" y2="330" stroke="#171717" strokeOpacity="0.2" strokeWidth="1" />
          <line x1="530" y1="225" x2="355" y2="330" stroke="#171717" strokeOpacity="0.2" strokeWidth="1" strokeDasharray="4 4" />
          <line x1="720" y1="305" x2="355" y2="330" stroke="#171717" strokeOpacity="0.2" strokeWidth="1" />

          {/* Central focal anchor */}
          <circle cx="355" cy="330" r="6" fill="#737C62" />
          <circle cx="355" cy="330" r="14" stroke="#737C62" strokeOpacity="0.25" strokeWidth="1" />
        </svg>

        {/* Node 01 */}
        <div className="absolute left-6 top-6 max-w-[190px]">
          <div className="flex items-center gap-2">
            <span className="flex h-6 w-6 items-center justify-center rounded-full border border-[#171717]/20 bg-[#FAFAF7] text-[10px] font-semibold text-[#171717]">
              01
            </span>
            <h3 className="text-sm font-semibold text-[#171717]">
              {PROCESS_STEPS[0].title}
            </h3>
          </div>
          <p className="mt-1.5 pl-8 text-xs text-[#777777]">
            {PROCESS_STEPS[0].description}
          </p>
        </div>

        {/* Node 02 */}
        <div className="absolute left-[230px] top-[78px] max-w-[190px]">
          <div className="flex items-center gap-2">
            <span className="flex h-6 w-6 items-center justify-center rounded-full border border-[#171717]/20 bg-[#FAFAF7] text-[10px] font-semibold text-[#171717]">
              02
            </span>
            <h3 className="text-sm font-semibold text-[#171717]">
              {PROCESS_STEPS[1].title}
            </h3>
          </div>
          <p className="mt-1.5 pl-8 text-xs text-[#777777]">
            {PROCESS_STEPS[1].description}
          </p>
        </div>

        {/* Node 03 */}
        <div className="absolute right-20 top-14 max-w-[195px]">
          <div className="flex items-center gap-2">
            <span className="flex h-6 w-6 items-center justify-center rounded-full border border-[#171717]/20 bg-[#FAFAF7] text-[10px] font-semibold text-[#171717]">
              03
            </span>
            <h3 className="text-sm font-semibold text-[#171717]">
              {PROCESS_STEPS[2].title}
            </h3>
          </div>
          <p className="mt-1.5 pl-8 text-xs text-[#777777]">
            {PROCESS_STEPS[2].description}
          </p>
        </div>

        {/* Node 04 */}
        <div className="absolute bottom-14 right-12 max-w-[195px]">
          <div className="flex items-center gap-2">
            <span className="flex h-6 w-6 items-center justify-center rounded-full border border-[#171717]/20 bg-[#FAFAF7] text-[10px] font-semibold text-[#171717]">
              04
            </span>
            <h3 className="text-sm font-semibold text-[#171717]">
              {PROCESS_STEPS[3].title}
            </h3>
          </div>
          <p className="mt-1.5 pl-8 text-xs text-[#777777]">
            {PROCESS_STEPS[3].description}
          </p>
        </div>

        {/* Small inset photo nodes along lines */}
        <div className="absolute left-[210px] top-[195px] h-16 w-24 overflow-hidden rounded-md border border-[#EAE8E1] bg-[#EAE8E1] shadow-sm">
          <img
            src={heroInterior}
            alt="Living room concept"
            width={1344}
            height={756}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover"
          />
        </div>
        <div className="absolute left-[470px] top-[140px] h-14 w-20 overflow-hidden rounded-md border border-[#EAE8E1] bg-[#EAE8E1] shadow-sm">
          <img
            src={servicePvcDoor}
            alt="uPVC door fabrication"
            width={1000}
            height={1000}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover"
          />
        </div>
        <div className="absolute bottom-10 left-[555px] h-14 w-20 overflow-hidden rounded-md border border-[#EAE8E1] bg-[#EAE8E1] shadow-sm">
          <img
            src={projectBedroom}
            alt="Handover finish"
            width={1152}
            height={864}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover"
          />
        </div>
      </FadeIn>

      {/* Mobile & Tablet clean vertical layout */}
      <div className="grid gap-8 sm:grid-cols-2 lg:hidden">
        {PROCESS_STEPS.map((item, index) => (
          <FadeIn
            key={item.step}
            delay={index * 0.05}
            className="border-t border-[#EAE8E1] pt-5"
          >
            <span className="font-serif text-2xl text-[#737C62]">
              {item.step}
            </span>
            <h3 className="mt-2 text-base font-semibold text-[#171717]">
              {item.title}
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-[#777777]">
              {item.description}
            </p>
          </FadeIn>
        ))}
      </div>
    </section>
  )
}
