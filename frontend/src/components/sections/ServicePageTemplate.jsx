import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import SeoHead from '../../seo/SeoHead'
import { createServiceSchema } from '../../seo/schemas'
import { FadeIn, ImageReveal } from '../MotionPrimitives'

const SERVICE_SHAPES = [
  <svg key="s-0" viewBox="0 0 120 96" className="h-20 w-24" fill="none" aria-hidden="true">
    <polygon
      points="60,8 112,86 8,86"
      stroke="#737C62"
      strokeWidth="1"
      strokeDasharray="3 3"
      opacity="0.55"
    />
    <path d="M46 66L60 40L74 66H46Z" fill="#171717" />
  </svg>,
  <svg key="s-1" viewBox="0 0 120 96" className="h-20 w-24" fill="none" aria-hidden="true">
    <polygon
      points="22,16 96,12 108,74 36,86 12,54"
      stroke="#737C62"
      strokeWidth="1"
      strokeDasharray="3 3"
      opacity="0.55"
    />
    <rect x="44" y="34" width="32" height="32" rx="4" fill="#171717" />
  </svg>,
  <svg key="s-2" viewBox="0 0 120 96" className="h-20 w-24" fill="none" aria-hidden="true">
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

      <article className="relative overflow-hidden pb-24 pt-12 lg:pt-16">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[420px] opacity-[0.04]"
          style={{
            backgroundImage:
              'linear-gradient(to right, #171717 1px, transparent 1px), linear-gradient(to bottom, #171717 1px, transparent 1px)',
            backgroundSize: '48px 48px',
          }}
        />

        <div className="relative mx-auto max-w-6xl px-6 text-center lg:px-10">
          <FadeIn>
            <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#737C62]">
              {eyebrow}
            </p>
            <h1 className="mx-auto max-w-2xl text-4xl font-semibold leading-[1.06] tracking-[-0.03em] text-[#171717] sm:text-5xl">
              {headline}
            </h1>
            <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-[#777777] sm:text-base">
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
              className="overflow-hidden bg-[#EAE8E1]"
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
                className="flex flex-col items-center text-center"
              >
                <div className="flex h-32 w-full items-center justify-center rounded-xl bg-[#EAE8E1]/65 p-4">
                  {SERVICE_SHAPES[idx % SERVICE_SHAPES.length]}
                </div>
                <h2 className="mt-5 text-sm font-semibold text-[#171717]">
                  {item.title}
                </h2>
                <p className="mt-1.5 max-w-[240px] text-xs leading-relaxed text-[#777777]">
                  {item.description}
                </p>
              </FadeIn>
            ))}
          </div>
        </div>

        {/* Split frosted-glass CTA card */}
        <div className="mx-auto mt-20 max-w-6xl px-6 lg:px-10">
          <FadeIn className="relative overflow-hidden rounded-xl bg-[#EAE8E1]">
            <img
              src={image}
              alt={imageAlt}
              width={imageWidth}
              height={imageHeight}
              loading="lazy"
              decoding="async"
              className="aspect-[21/8] min-h-[220px] w-full object-cover"
            />
            <div className="inset-y-4 right-4 flex flex-col justify-between rounded-lg bg-[#171717]/75 p-6 text-[#FAFAF7] backdrop-blur-md sm:absolute sm:w-[46%] sm:p-8">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#EAE8E1]/70">
                  Site Consultation
                </p>
                <h2 className="mt-2 font-serif text-2xl font-medium">
                  Planning a project?
                </h2>
                <p className="mt-2 text-xs leading-relaxed text-[#EAE8E1]/80">
                  {locationsNote}
                </p>
              </div>
              <Link
                to="/contact"
                className="group mt-6 inline-flex w-fit items-center gap-2 rounded-full bg-[#FAFAF7] px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#171717] transition-colors hover:bg-[#737C62] hover:text-[#FAFAF7]"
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
