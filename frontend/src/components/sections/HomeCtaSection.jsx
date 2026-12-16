import { Link } from 'react-router-dom'
import { ArrowRight, MessageCircle } from 'lucide-react'
import { SITE_INFO } from '../../data/siteData'
import { FadeIn } from '../MotionPrimitives'

export default function HomeCtaSection() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-20 lg:px-10 lg:py-24">
      <FadeIn className="flex flex-col items-center rounded-xl bg-[#EAE8E1] px-6 py-14 text-center sm:px-12">
        <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#737C62]">
          Krishnagiri &middot; Hosur &middot; Dharmapuri
        </p>
        <h2 className="font-serif text-3xl font-medium tracking-tight text-[#171717] sm:text-4xl">
          Let&apos;s Design Your Space.
        </h2>
        <p className="mt-3 max-w-md text-xs leading-relaxed text-[#777777] sm:text-sm">
          Book an on-site consultation for home interiors, modular kitchens, or
          modern PVC doors and windows.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <Link
            to="/contact"
            className="group inline-flex items-center gap-2 rounded-full bg-[#171717] px-6 py-3 text-xs font-medium uppercase tracking-wider text-[#FAFAF7] transition-colors hover:bg-[#737C62]"
          >
            <span>Get a Quote</span>
            <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
          </Link>

          <a
            href={SITE_INFO.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-[#171717]/20 bg-[#FAFAF7] px-6 py-3 text-xs font-medium uppercase tracking-wider text-[#171717] transition-colors hover:border-[#737C62] hover:text-[#737C62]"
          >
            <MessageCircle className="h-3.5 w-3.5 text-[#737C62]" />
            <span>WhatsApp</span>
          </a>
        </div>
      </FadeIn>
    </section>
  )
}
