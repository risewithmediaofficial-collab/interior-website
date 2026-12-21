import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { STYLE_EXPLORER_TABS } from '../../data/servicesData'
import { ELEVATION_SVGS } from './elevationSvgs'
import { FadeIn, TextReveal } from '../MotionPrimitives'

export default function StyleExplorerSection() {
  const [activeTabId, setActiveTabId] = useState(STYLE_EXPLORER_TABS[0].id)
  const activeTab =
    STYLE_EXPLORER_TABS.find((t) => t.id === activeTabId) || STYLE_EXPLORER_TABS[0]

  return (
    <section className="bg-[#F3F6FB] py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-6 lg:px-10">
        <div className="mb-10 text-center">
          <TextReveal>
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.22em] text-[#4A90D9]">
              Explore Systems
            </p>
          </TextReveal>
          <TextReveal delay={0.05}>
            <h2 className="text-[28px] font-semibold tracking-[-0.02em] text-[#0F172A] sm:text-[34px] lg:text-[40px]">
              What&apos;s Your <span className="text-[#2B3990]">Style?</span>
            </h2>
          </TextReveal>
        </div>

        {/* 3-tab switcher inspired by reference */}
        <FadeIn className="mx-auto mb-12 flex max-w-2xl flex-wrap items-center justify-center gap-2 rounded-2xl border border-[#E6ECF8] bg-white p-2 shadow-sm sm:grid sm:grid-cols-3">
          {STYLE_EXPLORER_TABS.map((tab) => {
            const isActive = tab.id === activeTabId
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTabId(tab.id)}
                className={`rounded-xl px-4 py-3 text-base font-semibold transition-all duration-200 ${
                  isActive
                    ? 'bg-[#2B3990] text-white shadow-sm'
                    : 'text-[#52607A] hover:bg-[#F3F6FB] hover:text-[#2B3990]'
                }`}
              >
                {tab.label}
              </button>
            )
          })}
        </FadeIn>

        {/* Left styles — Center Showcase Image — Right styles */}
        <div className="grid items-center gap-8 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-4">
            {activeTab.left.map((item) => (
              <div
                key={item.title}
                className="flex items-center gap-4 rounded-xl border border-[#E6ECF8] bg-white p-5 transition-colors hover:border-[#4A90D9]"
              >
                <div className="flex h-16 w-20 shrink-0 items-center justify-center rounded-lg bg-[#F3F6FB] p-1">
                  {ELEVATION_SVGS[item.id] || ELEVATION_SVGS.sliding}
                </div>
                <div>
                  <h3 className="text-base font-semibold text-[#0F172A]">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-[#52607A]">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="lg:col-span-4">
            <div className="overflow-hidden rounded-2xl border border-[#E6ECF8] bg-white p-2 shadow-sm">
              <img
                src={activeTab.image}
                alt={activeTab.imageAlt}
                width={1000}
                height={1000}
                loading="lazy"
                decoding="async"
                className="aspect-[4/4.3] w-full rounded-xl object-cover"
              />
            </div>
          </div>

          <div className="space-y-6 lg:col-span-4">
            {activeTab.right.map((item) => (
              <div
                key={item.title}
                className="flex items-center gap-4 rounded-xl border border-[#E6ECF8] bg-white p-5 transition-colors hover:border-[#4A90D9]"
              >
                <div className="flex h-16 w-20 shrink-0 items-center justify-center rounded-lg bg-[#F3F6FB] p-1">
                  {ELEVATION_SVGS[item.id] || ELEVATION_SVGS.sliding}
                </div>
                <div>
                  <h3 className="text-base font-semibold text-[#0F172A]">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-[#52607A]">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-10 text-center">
          <Link
            to={activeTabId === 'doors' ? '/pvc-doors' : '/pvc-windows'}
            className="group inline-flex items-center gap-2 text-base font-semibold text-[#2B3990] transition-colors hover:text-[#4A90D9]"
          >
            <span>Explore All {activeTab.label}</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  )
}
