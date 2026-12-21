import { useState } from 'react'
import { UPVC_SPECS } from '../../data/siteData'
import { FadeIn, TextReveal } from '../MotionPrimitives'

export default function UpvcSpecsSection() {
  const [activeId, setActiveId] = useState(UPVC_SPECS[0].id)
  const activeSpec = UPVC_SPECS.find((item) => item.id === activeId) || UPVC_SPECS[0]

  return (
    <section className="mx-auto max-w-6xl px-6 py-20 lg:px-10 lg:py-24">
      <div className="mb-12 text-center">
        <TextReveal>
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.22em] text-[#4A90D9]">
            Inside Every Frame
          </p>
        </TextReveal>
        <TextReveal delay={0.05}>
          <h2 className="text-[28px] font-semibold leading-tight tracking-[-0.02em] text-[#0F172A] sm:text-[34px] lg:text-[40px]">
            Engineered <span className="text-[#2B3990]">uPVC Specs.</span>
          </h2>
        </TextReveal>
      </div>

      <div className="grid items-center gap-10 lg:grid-cols-12">
        {/* Interactive Visual Cross-Section Diagram */}
        <FadeIn className="lg:col-span-6">
          <div className="relative overflow-hidden rounded-2xl border border-[#E6ECF8] bg-[#F3F6FB] p-6 sm:p-10">
            <svg
              viewBox="0 0 420 320"
              className="mx-auto h-auto w-full max-w-[380px]"
              fill="none"
              role="img"
              aria-label="uPVC frame cross-section diagram"
            >
              {/* Outer Frame Profile */}
              <rect
                x="32"
                y="32"
                width="140"
                height="256"
                rx="8"
                fill={activeId === 'profile' ? '#2B3990' : '#FFFFFF'}
                stroke="#2B3990"
                strokeWidth="2.5"
                className="transition-colors duration-300"
              />
              {/* Multi-Chamber Lines */}
              <line x1="76" y1="32" x2="76" y2="288" stroke={activeId === 'profile' ? '#7EB6F0' : '#CBD5E1'} strokeWidth="1.5" />
              <line x1="124" y1="32" x2="124" y2="288" stroke={activeId === 'profile' ? '#7EB6F0' : '#CBD5E1'} strokeWidth="1.5" />
              <line x1="32" y1="110" x2="172" y2="110" stroke={activeId === 'profile' ? '#7EB6F0' : '#CBD5E1'} strokeWidth="1.5" />
              <line x1="32" y1="210" x2="172" y2="210" stroke={activeId === 'profile' ? '#7EB6F0' : '#CBD5E1'} strokeWidth="1.5" />

              {/* Galvanized Steel Reinforcement Core */}
              <rect
                x="82"
                y="118"
                width="36"
                height="84"
                rx="3"
                fill={activeId === 'steel' ? '#4A90D9' : '#94A3B8'}
                stroke="#0F172A"
                strokeWidth="1.5"
                className="transition-colors duration-300"
              />

              {/* EPDM Double Gasket Seals */}
              <circle
                cx="172"
                cy="95"
                r="9"
                fill={activeId === 'seal' ? '#2B3990' : '#0F172A'}
                className="transition-colors duration-300"
              />
              <circle
                cx="172"
                cy="225"
                r="9"
                fill={activeId === 'seal' ? '#2B3990' : '#0F172A'}
                className="transition-colors duration-300"
              />

              {/* Double Glazed Acoustic Glass Unit */}
              <rect
                x="184"
                y="62"
                width="18"
                height="196"
                rx="2"
                fill={activeId === 'glass' ? '#4A90D9' : '#BAE6FD'}
                fillOpacity={activeId === 'glass' ? '0.85' : '0.6'}
                stroke="#2B3990"
                strokeWidth="1.5"
                className="transition-all duration-300"
              />
              <rect
                x="212"
                y="62"
                width="18"
                height="196"
                rx="2"
                fill={activeId === 'glass' ? '#4A90D9' : '#BAE6FD'}
                fillOpacity={activeId === 'glass' ? '0.85' : '0.6'}
                stroke="#2B3990"
                strokeWidth="1.5"
                className="transition-all duration-300"
              />
              {/* Argon Air Gap */}
              <line x1="207" y1="74" x2="207" y2="246" stroke="#2B3990" strokeDasharray="4 4" strokeWidth="1.2" />

              {/* Multi-Point SS 304 Lock Hardware */}
              <rect
                x="246"
                y="128"
                width="24"
                height="64"
                rx="6"
                fill={activeId === 'lock' ? '#2B3990' : '#FFFFFF'}
                stroke="#2B3990"
                strokeWidth="2"
                className="transition-colors duration-300"
              />
              <path
                d="M270 156H316C320 156 322 158 322 162V172C322 176 320 178 316 178H270"
                stroke={activeId === 'lock' ? '#4A90D9' : '#2B3990'}
                strokeWidth="6"
                strokeLinecap="round"
                className="transition-colors duration-300"
              />

              {/* Hotspot Indicators */}
              {[
                { id: 'profile', cx: 54, cy: 70, label: '01' },
                { id: 'steel', cx: 100, cy: 160, label: '02' },
                { id: 'glass', cx: 207, cy: 110, label: '03' },
                { id: 'seal', cx: 172, cy: 225, label: '04' },
                { id: 'lock', cx: 258, cy: 160, label: '05' },
              ].map((dot) => {
                const isSelected = activeId === dot.id
                return (
                  <g
                    key={dot.id}
                    onClick={() => setActiveId(dot.id)}
                    className="cursor-pointer"
                  >
                    <circle
                      cx={dot.cx}
                      cy={dot.cy}
                      r={isSelected ? 14 : 11}
                      fill={isSelected ? '#2B3990' : '#FFFFFF'}
                      stroke="#2B3990"
                      strokeWidth="2"
                    />
                    <text
                      x={dot.cx}
                      y={dot.cy + 4}
                      textAnchor="middle"
                      fontSize="10"
                      fontWeight="700"
                      fill={isSelected ? '#FFFFFF' : '#2B3990'}
                    >
                      {dot.label}
                    </text>
                  </g>
                )
              })}
            </svg>

            {/* Active Spec Callout Bar */}
            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-xl bg-white p-4 ring-1 ring-[#E6ECF8]">
              <div>
                <p className="text-base font-semibold text-[#0F172A]">
                  {activeSpec.title}
                </p>
                <p className="text-sm text-[#52607A]">{activeSpec.detail}</p>
              </div>
              <span className="rounded-full bg-[#2B3990] px-3.5 py-1 text-sm font-semibold text-white">
                {activeSpec.metric}
              </span>
            </div>
          </div>
        </FadeIn>

        {/* Interactive Spec List */}
        <div className="space-y-3 lg:col-span-6">
          {UPVC_SPECS.map((spec, index) => {
            const isSelected = activeId === spec.id
            return (
              <FadeIn key={spec.id} delay={index * 0.04}>
                <button
                  type="button"
                  onClick={() => setActiveId(spec.id)}
                  onMouseEnter={() => setActiveId(spec.id)}
                  className={`flex w-full items-center justify-between gap-4 rounded-xl border p-4 text-left transition-all duration-200 ${
                    isSelected
                      ? 'border-[#2B3990] bg-[#F3F6FB] shadow-sm'
                      : 'border-[#E6ECF8] bg-white hover:border-[#4A90D9]'
                  }`}
                >
                  <div className="flex items-start gap-4">
                    <span
                      className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-semibold ${
                        isSelected
                          ? 'bg-[#2B3990] text-white'
                          : 'bg-[#F3F6FB] text-[#2B3990]'
                      }`}
                    >
                      {spec.code}
                    </span>
                    <div>
                      <h3 className="text-base font-semibold text-[#0F172A]">
                        {spec.title}
                      </h3>
                      <p className="mt-0.5 text-sm text-[#52607A]">{spec.detail}</p>
                    </div>
                  </div>
                  <span className="hidden shrink-0 text-sm font-semibold text-[#2B3990] sm:inline">
                    {spec.metric}
                  </span>
                </button>
              </FadeIn>
            )
          })}
        </div>
      </div>
    </section>
  )
}
