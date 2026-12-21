import { FadeIn, TextReveal } from '../MotionPrimitives'
import { ELEVATION_SVGS } from './elevationSvgs'

export default function ProductTypesGrid({ eyebrow, title, accentWord, items }) {
  return (
    <section className="mx-auto max-w-6xl px-6 py-16 lg:px-10">
      <div className="mb-12 text-center">
        <TextReveal>
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.22em] text-[#4A90D9]">
            {eyebrow}
          </p>
        </TextReveal>
        <TextReveal delay={0.05}>
          <h2 className="text-[28px] font-semibold tracking-[-0.02em] text-[#0F172A] sm:text-[34px] lg:text-[40px]">
            {title} <span className="text-[#2B3990]">{accentWord}</span>
          </h2>
        </TextReveal>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((item, idx) => (
          <FadeIn
            key={item.id}
            delay={idx * 0.04}
            className="group rounded-xl border border-[#E6ECF8] bg-white p-6 transition-all duration-200 hover:-translate-y-1 hover:border-[#4A90D9]"
          >
            <div className="flex h-32 items-center justify-center rounded-lg bg-[#F3F6FB]">
              {ELEVATION_SVGS[item.id] || ELEVATION_SVGS.sliding}
            </div>
            <div className="mt-5 flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-base font-semibold text-[#0F172A]">
                {item.title}
              </h3>
              <span className="rounded-full bg-[#F3F6FB] px-3 py-0.5 text-xs font-semibold text-[#2B3990]">
                {item.tag}
              </span>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-[#52607A]">
              {item.shortDesc}
            </p>
          </FadeIn>
        ))}
      </div>
    </section>
  )
}
