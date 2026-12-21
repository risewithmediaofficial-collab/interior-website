import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import SeoHead from '../../seo/SeoHead'
import { createServiceSchema } from '../../seo/schemas'
import { FadeIn, ImageReveal, TextReveal } from '../MotionPrimitives'

const SERVICE_SHAPES = [
  <svg key="s-0" viewBox="0 0 120 96" className="h-20 w-24" fill="none" aria-hidden="true">
    <polygon
      points="60,8 112,86 8,86"
      stroke="#4A90D9"
      strokeWidth="1.2"
      strokeDasharray="3 3"
      opacity="0.7"
    />
    <path d="M46 66L60 40L74 66H46Z" fill="#2B3990" />
  </svg>,
  <svg key="s-1" viewBox="0 0 120 96" className="h-20 w-24" fill="none" aria-hidden="true">
    <polygon
      points="22,16 96,12 108,74 36,86 12,54"
      stroke="#4A90D9"
      strokeWidth="1.2"
      strokeDasharray="3 3"
      opacity="0.7"
    />
    <rect x="44" y="34" width="32" height="32" rx="4" fill="#2B3990" />
  </svg>,
  <svg key="s-2" viewBox="0 0 120 96" className="h-20 w-24" fill="none" aria-hidden="true">
    <polygon
      points="60,8 108,48 60,88 12,48"
      stroke="#4A90D9"
      strokeWidth="1.2"
      strokeDasharray="3 3"
      opacity="0.7"
    />
    <polygon points="60,30 78,48 60,66 42,48" fill="#2B3990" />
  </svg>,
]

export default function ServicePageTemplate({
  seoTitle,
  seoDescription,
  path,
  serviceName,
  eyebrow,
  headline,
  intro,
  image,
  imageAlt,
  imageWidth = 1152,
  imageHeight = 864,
  highlights = [],
  locationsNote,
}) {
  const schema = createServiceSchema({
    name: serviceName,
    description: seoDescription,
    url: path,
  })

  return (
    <>
      <SeoHead
        title={seoTitle}
        description={seoDescription}
        path={path}
        schema={schema}
      />

      <article className="relative overflow-hidden bg-white pb-24 pt-12 lg:pt-16">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[420px] opacity-[0.045]"
          style={{
            backgroundImage:
              'linear-gradient(to right, #2B3990 1px, transparent 1px), linear-gradient(to bottom, #2B3990 1px, transparent 1px)',
            backgroundSize: '48px 48px',
          }}
        />

        <div className="relative mx-auto max-w-6xl px-6 text-center lg:px-10">
          <TextReveal immediate>
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.22em] text-[#4A90D9]">
              {eyebrow}
            </p>
          </TextReveal>
          <TextReveal immediate delay={0.05}>
            <h1 className="mx-auto max-w-2xl text-[34px] font-semibold leading-[1.08] tracking-[-0.03em] text-[#0F172A] sm:text-[42px] lg:text-[50px]">
              {headline}
            </h1>
          </TextReveal>
          <FadeIn immediate delay={0.1}>
            <p className="mx-auto mt-4 max-w-[60ch] text-base leading-relaxed text-[#52607A]">
              {intro}
            </p>
          </FadeIn>

          <ImageReveal className="mx-auto mt-10 max-w-2xl">
            <svg width="0" height="0" className="absolute">
              <defs>
                <clipPath id="service-organic-cutout" clipPathUnits="objectBoundingBox">
                  <path d="M0.06,0.16 C0.14,0.05 0.32,0.02 0.52,0.02 C0.74,0.02 0.90,0.08 0.95,0.24 C0.99,0.40 0.97,0.66 0.91,0.82 C0.83,0.95 0.62,0.98 0.40,0.97 C0.18,0.96 0.05,0.88 0.02,0.70 C-0.01,0.52 0.01,0.28 0.06,0.16 Z" />
                </clipPath>
              </defs>
            </svg>
            <div
              className="overflow-hidden bg-[#F3F6FB] ring-1 ring-[#E6ECF8]"
              style={{ clipPath: 'url(#service-organic-cutout)' }}
            >
              <img
                src={image}
                alt={imageAlt}
                width={imageWidth}
                height={imageHeight}
                fetchPriority="high"
                decoding="async"
                className="aspect-[16/10] w-full object-cover"
              />
            </div>
          </ImageReveal>
        </div>

        {/* 3-column dashed geometric feature cards */}
        <div className="mx-auto mt-20 max-w-6xl px-6 lg:px-10">
          <div className="grid gap-8 md:grid-cols-3">
            {highlights.map((item, idx) => (
              <FadeIn
                key={item.title}
                delay={idx * 0.06}
                className="group flex flex-col items-center text-center"
              >
                <div className="flex h-32 w-full items-center justify-center rounded-xl bg-[#F3F6FB] p-4 ring-1 ring-[#E6ECF8] transition-transform duration-300 group-hover:-translate-y-1">
                  {SERVICE_SHAPES[idx % SERVICE_SHAPES.length]}
                </div>
                <h2 className="mt-5 text-base font-semibold text-[#0F172A]">
                  {item.title}
                </h2>
                <p className="mt-1.5 max-w-[240px] text-sm leading-relaxed text-[#52607A]">
                  {item.description}
                </p>
              </FadeIn>
            ))}
          </div>
        </div>

        {/* Split frosted-glass CTA card */}
        <div className="mx-auto mt-20 max-w-6xl px-6 lg:px-10">
          <FadeIn className="relative overflow-hidden rounded-xl bg-[#F3F6FB] ring-1 ring-[#E6ECF8]">
            <img
              src={image}
              alt={imageAlt}
              width={imageWidth}
              height={imageHeight}
              loading="lazy"
              decoding="async"
              className="aspect-[21/8] min-h-[220px] w-full object-cover"
            />
            <div className="inset-y-4 right-4 flex flex-col justify-between rounded-lg bg-[#131B4D]/85 p-6 text-white backdrop-blur-md sm:absolute sm:w-[46%] sm:p-8">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#7EB6F0]">
                  Free Site Visit
                </p>
                <h2 className="mt-2 text-2xl font-semibold">
                  Ready to Measure?
                </h2>
                <p className="mt-2 text-xs leading-relaxed text-white/80">
                  {locationsNote}
                </p>
              </div>
              <Link
                to="/contact"
                className="group mt-6 inline-flex w-fit items-center gap-2 rounded-full bg-white px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#2B3990] transition-colors hover:bg-[#E6ECF8]"
              >
                <span>Book a Site Visit</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
              </Link>
            </div>
          </FadeIn>
        </div>
      </article>
    </>
  )
}
