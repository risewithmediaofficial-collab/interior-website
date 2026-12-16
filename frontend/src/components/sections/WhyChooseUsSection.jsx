import { WHY_CHOOSE_US } from '../../data/siteData'
import { FadeIn } from '../MotionPrimitives'

const GEOMETRIC_SHAPES = [
  <svg key="shape-0" viewBox="0 0 120 96" className="h-24 w-28" fill="none" aria-hidden="true">
    <polygon
      points="60,8 112,86 8,86"
      stroke="#737C62"
      strokeWidth="1"
      strokeDasharray="3 3"
      opacity="0.55"
    />
    <path d="M46 66L60 40L74 66H46Z" fill="#171717" />
    <rect x="52" y="54" width="16" height="12" fill="#737C62" />
  </svg>,
  <svg key="shape-1" viewBox="0 0 120 96" className="h-24 w-28" fill="none" aria-hidden="true">
    <polygon
      points="22,16 96,12 108,74 36,86 12,54"
      stroke="#737C62"
      strokeWidth="1"
      strokeDasharray="3 3"
      opacity="0.55"
    />
    <rect x="44" y="34" width="32" height="32" rx="4" fill="#171717" />
    <circle cx="60" cy="50" r="6" fill="#FAFAF7" />
  </svg>,
  <svg key="shape-2" viewBox="0 0 120 96" className="h-24 w-28" fill="none" aria-hidden="true">
    <polygon
      points="18,22 60,10 102,22 92,82 28,82"
      stroke="#737C62"
      strokeWidth="1"
      strokeDasharray="3 3"
      opacity="0.55"
    />
    <path d="M42 36H56V64H42V36ZM64 36H78V64H64V36Z" fill="#171717" />
  </svg>,
  <svg key="shape-3" viewBox="0 0 120 96" className="h-24 w-28" fill="none" aria-hidden="true">
    <polygon
      points="60,8 108,48 60,88 12,48"
      stroke="#737C62"
      strokeWidth="1"
      strokeDasharray="3 3"
      opacity="0.55"
    />
    <polygon points="60,30 78,48 60,66 42,48" fill="#171717" />
  </svg>,
]

export default function WhyChooseUsSection() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-20 lg:px-10 lg:py-24">
      <FadeIn className="mb-14 text-center">
        <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#737C62]">
          Why Choose Us
        </p>
        <h2 className="text-3xl font-semibold tracking-[-0.02em] text-[#171717] sm:text-4xl">
          Quality in Every Detail.
        </h2>
      </FadeIn>

      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {WHY_CHOOSE_US.map((item, index) => (
          <FadeIn
            key={item.title}
            delay={index * 0.06}
            className="flex flex-col items-center text-center"
          >
            <div className="flex h-36 w-full items-center justify-center rounded-xl bg-[#EAE8E1]/65 p-4">
              {GEOMETRIC_SHAPES[index % GEOMETRIC_SHAPES.length]}
            </div>
            <h3 className="mt-5 text-sm font-semibold text-[#171717]">
              {item.title}
            </h3>
            <p className="mt-1.5 max-w-[220px] text-xs leading-relaxed text-[#777777]">
              {item.description}
            </p>
          </FadeIn>
        ))}
      </div>
    </section>
  )
}
