import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import SeoHead from '../seo/SeoHead'
import { localBusinessSchema } from '../seo/schemas'
import aboutStudio from '../assets/images/about-studio.webp'
import WhyChooseUsSection from '../components/sections/WhyChooseUsSection'
import ProcessSection from '../components/sections/ProcessSection'
import { FadeIn, ImageReveal } from '../components/MotionPrimitives'

export default function AboutPage() {
  return (
    <>
      <SeoHead
        title="About Us | Interior Designers in Krishnagiri, Hosur & Dharmapuri"
        description="Residential interior design, modular kitchens, and modern PVC doors and windows across Krishnagiri, Hosur, and Dharmapuri."
        path="/about"
        schema={localBusinessSchema}
      />

      <section className="mx-auto max-w-6xl px-6 pb-10 pt-12 lg:px-10 lg:pt-16">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <FadeIn className="lg:col-span-6">
            <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#737C62]">
              About Us
            </p>
            <h1 className="text-4xl font-semibold leading-[1.08] tracking-[-0.02em] text-[#171717] sm:text-5xl">
              Designed Around You.
            </h1>
            <p className="mt-6 text-sm leading-relaxed text-[#777777] sm:text-base">
              We are a residential interior design and architectural PVC studio
              serving homeowners across Krishnagiri, Hosur, and Dharmapuri. Our
              work pairs warm, understated living spaces with durable PVC doors,
              windows, and modular cabinetry.
            </p>
            <div className="mt-8">
              <Link
                to="/contact"
                className="group inline-flex items-center gap-2 rounded-full bg-[#171717] px-6 py-3 text-xs font-medium uppercase tracking-wider text-[#FAFAF7] transition-colors hover:bg-[#737C62]"
              >
                <span>Start a Conversation</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
              </Link>
            </div>
          </FadeIn>

          <ImageReveal className="lg:col-span-6">
            <svg width="0" height="0" className="absolute">
              <defs>
                <clipPath id="about-organic-cutout" clipPathUnits="objectBoundingBox">
                  <path d="M0.08,0.12 C0.22,0.03 0.56,0.01 0.82,0.06 C0.94,0.10 0.99,0.28 0.97,0.58 C0.95,0.84 0.84,0.96 0.58,0.98 C0.30,0.99 0.08,0.92 0.03,0.74 C0.01,0.52 0.02,0.24 0.08,0.12 Z" />
                </clipPath>
              </defs>
            </svg>
            <div
              className="overflow-hidden bg-[#EAE8E1]"
              style={{ clipPath: 'url(#about-organic-cutout)' }}
            >
              <img
                src={aboutStudio}
                alt="Minimal interior studio lounge in warm neutral tones"
                width={864}
                height={1152}
                fetchPriority="high"
                decoding="async"
                className="aspect-[4/4.3] w-full object-cover"
              />
            </div>
          </ImageReveal>
        </div>
      </section>

      <WhyChooseUsSection />
      <ProcessSection />
    </>
  )
}
