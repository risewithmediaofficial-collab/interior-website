import { Link } from 'react-router-dom'
import { Wrench, ShieldCheck, SlidersHorizontal, Sparkles, ArrowRight } from 'lucide-react'
import { REPAIR_SERVICES } from '../../data/siteData'
import { FadeIn, TextReveal } from '../MotionPrimitives'

const REPAIR_ICONS = [SlidersHorizontal, Sparkles, ShieldCheck, Wrench]

export default function RepairServicesSection() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-20 lg:px-10 lg:py-24">
      <div className="mb-12 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <TextReveal>
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.22em] text-[#4A90D9]">
              Care &amp; Support
            </p>
          </TextReveal>
          <TextReveal delay={0.05}>
            <h2 className="text-[28px] font-semibold leading-tight tracking-[-0.02em] text-[#0F172A] sm:text-[34px] lg:text-[40px]">
              uPVC Repair &amp; <span className="text-[#2B3990]">Servicing.</span>
            </h2>
          </TextReveal>
        </div>
        <Link
          to="/contact"
          className="group inline-flex items-center gap-2 text-base font-medium text-[#2B3990] transition-colors hover:text-[#4A90D9]"
        >
          <span>Book a Technician</span>
          <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
        </Link>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {REPAIR_SERVICES.map((item, index) => {
          const Icon = REPAIR_ICONS[index % REPAIR_ICONS.length]
          return (
            <FadeIn
              key={item.title}
              delay={index * 0.05}
              className="group rounded-xl border border-[#E6ECF8] bg-white p-6 transition-all duration-200 hover:-translate-y-1 hover:border-[#4A90D9]"
            >
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#F3F6FB] text-[#2B3990] transition-colors group-hover:bg-[#2B3990] group-hover:text-white">
                <Icon className="h-5 w-5" />
              </span>
              <h3 className="mt-5 text-base font-semibold text-[#0F172A]">
                {item.title}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#52607A]">
                {item.detail}
              </p>
            </FadeIn>
          )
        })}
      </div>
    </section>
  )
}
