import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import SeoHead from '../seo/SeoHead'
import { localBusinessSchema } from '../seo/schemas'
import { STUDIO_STATS } from '../data/siteData'
import aboutStudio from '../assets/images/about-studio.webp'
import WhyChooseUsSection from '../components/sections/WhyChooseUsSection'
import ProcessSection from '../components/sections/ProcessSection'
import { FadeIn, ImageReveal, TextReveal } from '../components/MotionPrimitives'

export default function AboutPage() {
  return (
    <>
      <SeoHead
        title="About Us | Thenral uPVC Doors & Windows — 3+ Years in Krishnagiri"
        description="Thenral uPVC Doors & Windows brings 3+ years of trusted manufacturing and installation of uPVC doors, windows, and interiors across Krishnagiri, Hosur, and Dharmapuri."
        path="/about"
        schema={localBusinessSchema}
      />

      <section className="mx-auto max-w-6xl px-6 pb-10 pt-12 lg:px-10 lg:pt-16">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <TextReveal immediate>
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.22em] text-[#4A90D9]">
                About Thenral
              </p>
            </TextReveal>
            <TextReveal immediate delay={0.05}>
              <h1 className="text-[34px] font-semibold leading-[1.08] tracking-[-0.02em] text-[#0F172A] sm:text-[42px] lg:text-[48px]">
                Three Years. <span className="text-[#2B3990]">150+ Homes.</span>
              </h1>
            </TextReveal>
            <FadeIn immediate delay={0.1}>
              <p className="mt-5 max-w-[60ch] text-base leading-relaxed text-[#52607A]">
                Crafting precision uPVC doors, windows, and modern home interiors
                across Krishnagiri, Hosur, and Dharmapuri.
              </p>

              <div className="mt-8 grid grid-cols-2 gap-6 border-t border-[#E6ECF8] pt-6 sm:grid-cols-4">
                {STUDIO_STATS.map((stat) => (
                  <div key={stat.label}>
                    <p className="text-2xl font-bold text-[#2B3990]">{stat.value}</p>
                    <p className="mt-0.5 text-sm text-[#52607A]">{stat.label}</p>
                  </div>
                ))}
              </div>

              <div className="mt-8">
                <Link
                  to="/contact"
                  className="group inline-flex items-center gap-2 rounded-full bg-[#2B3990] px-6 py-3 text-base font-semibold text-white transition-colors hover:bg-[#4A90D9]"
                >
                  <span>Start a Conversation</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                </Link>
              </div>
            </FadeIn>
          </div>

          <ImageReveal className="lg:col-span-6">
            <svg width="0" height="0" className="absolute">
              <defs>
                <clipPath id="about-organic-cutout" clipPathUnits="objectBoundingBox">
                  <path d="M0.08,0.12 C0.22,0.03 0.56,0.01 0.82,0.06 C0.94,0.10 0.99,0.28 0.97,0.58 C0.95,0.84 0.84,0.96 0.58,0.98 C0.30,0.99 0.08,0.92 0.03,0.74 C0.01,0.52 0.02,0.24 0.08,0.12 Z" />
                </clipPath>
              </defs>
            </svg>
            <div
              className="overflow-hidden bg-[#F3F6FB] ring-1 ring-[#E6ECF8]"
              style={{ clipPath: 'url(#about-organic-cutout)' }}
            >
              <img
                src={aboutStudio}
                alt="Thenral minimal interior lounge in warm neutral tones"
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
