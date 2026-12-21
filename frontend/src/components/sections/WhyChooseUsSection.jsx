import { WHY_CHOOSE_US } from '../../data/siteData'
import { FadeIn, TextReveal } from '../MotionPrimitives'

const GEOMETRIC_SHAPES = [
  <svg key="shape-0" viewBox="0 0 120 96" className="h-20 w-24" fill="none" aria-hidden="true">
    <polygon
      points="60,8 112,86 8,86"
      stroke="#4A90D9"
      strokeWidth="1.2"
      strokeDasharray="3 3"
      opacity="0.7"
    />
    <path d="M46 66L60 40L74 66H46Z" fill="#2B3990" />
    <rect x="52" y="54" width="16" height="12" fill="#4A90D9" />
  </svg>,
  <svg key="shape-1" viewBox="0 0 120 96" className="h-20 w-24" fill="none" aria-hidden="true">
    <polygon
      points="22,16 96,12 108,74 36,86 12,54"
      stroke="#4A90D9"
      strokeWidth="1.2"
      strokeDasharray="3 3"
      opacity="0.7"
    />
    <rect x="44" y="34" width="32" height="32" rx="4" fill="#2B3990" />
    <circle cx="60" cy="50" r="6" fill="#FFFFFF" />
  </svg>,
  <svg key="shape-2" viewBox="0 0 120 96" className="h-20 w-24" fill="none" aria-hidden="true">
    <polygon
      points="18,22 60,10 102,22 92,82 28,82"
      stroke="#4A90D9"
      strokeWidth="1.2"
      strokeDasharray="3 3"
      opacity="0.7"
    />
    <path d="M42 36H56V64H42V36ZM64 36H78V64H64V36Z" fill="#2B3990" />
  </svg>,
  <svg key="shape-3" viewBox="0 0 120 96" className="h-20 w-24" fill="none" aria-hidden="true">
    <polygon
      points="60,8 108,48 60,88 12,48"
      stroke="#4A90D9"
      strokeWidth="1.2"
      strokeDasharray="3 3"
      opacity="0.7"
    />
    <polygon points="60,30 78,48 60,66 42,48" fill="#2B3990" />
  </svg>,
  <svg key="shape-4" viewBox="0 0 120 96" className="h-20 w-24" fill="none" aria-hidden="true">
    <rect
      x="20"
      y="16"
      width="80"
      height="64"
      rx="6"
      stroke="#4A90D9"
      strokeWidth="1.2"
      strokeDasharray="3 3"
      opacity="0.7"
    />
    <rect x="44" y="34" width="32" height="28" rx="4" fill="#2B3990" />
    <circle cx="60" cy="48" r="5" fill="#4A90D9" />
  </svg>,
  <svg key="shape-5" viewBox="0 0 120 96" className="h-20 w-24" fill="none" aria-hidden="true">
    <circle
      cx="60"
      cy="48"
      r="36"
      stroke="#4A90D9"
      strokeWidth="1.2"
      strokeDasharray="3 3"
      opacity="0.7"
    />
    <circle cx="60" cy="48" r="16" fill="#2B3990" />
  </svg>,
]

export default function WhyChooseUsSection() {
  return (
    <section className="bg-[#F3F6FB] py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-6 lg:px-10">
        <div className="mb-14 text-center">
          <TextReveal>
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.22em] text-[#4A90D9]">
              Why Thenral
            </p>
          </TextReveal>
          <TextReveal delay={0.05}>
            <h2 className="text-[28px] font-semibold tracking-[-0.02em] text-[#0F172A] sm:text-[34px] lg:text-[40px]">
              Built Better. <span className="text-[#2B3990]">Every Frame.</span>
            </h2>
          </TextReveal>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {WHY_CHOOSE_US.map((item, index) => (
            <FadeIn
              key={item.title}
              delay={index * 0.05}
              className="group flex flex-col items-center rounded-xl bg-white p-6 text-center ring-1 ring-[#E6ECF8] transition-all duration-300 hover:-translate-y-1 hover:ring-[#4A90D9]"
            >
              <div className="flex h-28 w-full items-center justify-center rounded-lg bg-[#F3F6FB]/70">
                {GEOMETRIC_SHAPES[index % GEOMETRIC_SHAPES.length]}
              </div>
              <h3 className="mt-5 text-base font-semibold text-[#0F172A]">
                {item.title}
              </h3>
              <p className="mt-1.5 max-w-[240px] text-sm leading-relaxed text-[#52607A]">
                {item.description}
              </p>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  )
}
