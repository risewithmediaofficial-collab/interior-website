import { Link } from 'react-router-dom'
import { ArrowRight, MessageCircle } from 'lucide-react'
import { SITE_INFO } from '../../data/siteData'
import { FadeIn, TextReveal } from '../MotionPrimitives'

export default function HomeCtaSection() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-20 lg:px-10 lg:py-24">
      <FadeIn className="flex flex-col items-center rounded-2xl bg-[#2B3990] px-6 py-14 text-center text-white sm:px-12">
        <TextReveal>
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.22em] text-[#7EB6F0]">
            Krishnagiri &middot; Hosur &middot; Dharmapuri
          </p>
        </TextReveal>
        <TextReveal delay={0.05}>
          <h2 className="text-[28px] font-semibold tracking-tight sm:text-[34px] lg:text-[40px]">
            Ready for Quiet, Clean Spaces?
          </h2>
        </TextReveal>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <Link
            to="/contact"
            className="group inline-flex items-center gap-2 rounded-full bg-white px-7 py-3 text-base font-semibold text-[#2B3990] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#E6ECF8]"
          >
            <span>Get a Free Quote</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
          </Link>

          <a
            href={SITE_INFO.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-7 py-3 text-base font-semibold text-white transition-colors hover:bg-white/20"
          >
            <MessageCircle className="h-4 w-4 text-[#7EB6F0]" />
            <span>WhatsApp</span>
          </a>
        </div>
      </FadeIn>
    </section>
  )
}
