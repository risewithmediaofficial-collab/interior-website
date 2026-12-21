import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, X, MapPin, Layers, ShieldCheck } from 'lucide-react'
import { AnimatePresence, motion } from 'framer-motion'
import SeoHead from '../seo/SeoHead'
import { localBusinessSchema } from '../seo/schemas'
import { ALL_PROJECTS } from '../data/projectsData'
import ServicesSection from '../components/sections/ServicesSection'
import { FadeIn, ImageReveal, TextReveal } from '../components/MotionPrimitives'

export default function ProjectsPage() {
  const [selected, setSelected] = useState(null)

  useEffect(() => {
    if (!selected) return undefined
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setSelected(null)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [selected])

  return (
    <>
      <SeoHead
        title="Projects | Thenral uPVC Doors, Windows & Interiors"
        description="Explore completed residential interiors, modular kitchens, and uPVC doors and windows across Krishnagiri, Hosur, and Dharmapuri."
        path="/projects"
        schema={localBusinessSchema}
      />

      <section className="mx-auto max-w-6xl px-6 pb-10 pt-12 lg:px-10 lg:pt-16">
        <div className="text-center">
          <TextReveal immediate>
            <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#4A90D9]">
              Portfolio
            </p>
          </TextReveal>
          <TextReveal immediate delay={0.05}>
            <h1 className="mx-auto max-w-xl text-4xl font-semibold tracking-[-0.02em] text-[#0F172A] sm:text-5xl">
              Spaces We <span className="text-[#2B3990]">Shaped.</span>
            </h1>
          </TextReveal>
          <FadeIn immediate delay={0.1}>
            <p className="mx-auto mt-3 max-w-md text-xs leading-relaxed text-[#52607A] sm:text-sm">
              Click any project photo to inspect specifications.
            </p>
          </FadeIn>
        </div>

        {/* Clean image-only cards — details appear on click */}
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {ALL_PROJECTS.map((project, index) => (
            <ImageReveal key={project.id} delay={index * 0.04}>
              <button
                type="button"
                onClick={() => setSelected(project)}
                aria-label={`View details for ${project.title}`}
                className="group block w-full cursor-pointer overflow-hidden rounded-xl bg-[#F3F6FB] text-left ring-1 ring-[#E6ECF8] transition-all duration-300 hover:-translate-y-1 hover:ring-[#2B3990]"
              >
                <img
                  src={project.image}
                  alt={project.alt}
                  width={project.width}
                  height={project.height}
                  loading={index < 3 ? 'eager' : 'lazy'}
                  decoding="async"
                  className="aspect-[4/3] w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.05]"
                />
              </button>
            </ImageReveal>
          ))}
        </div>
      </section>

      <ServicesSection />

      <div className="mx-auto max-w-6xl px-6 pb-20 lg:px-10">
        <FadeIn className="flex flex-col items-start justify-between gap-6 rounded-xl bg-[#2B3990] p-8 text-white sm:flex-row sm:items-center sm:p-10">
          <div>
            <h2 className="text-2xl font-semibold sm:text-3xl">
              Have a space in mind?
            </h2>
            <p className="mt-1.5 text-xs text-white/75 sm:text-sm">
              Free site measurement in Krishnagiri, Hosur, and Dharmapuri.
            </p>
          </div>
          <Link
            to="/contact"
            className="group inline-flex shrink-0 items-center gap-2 rounded-full bg-white px-6 py-3 text-xs font-semibold uppercase tracking-wider text-[#2B3990] transition-colors hover:bg-[#E6ECF8]"
          >
            <span>Get a Quote</span>
            <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
          </Link>
        </FadeIn>
      </div>

      {/* Project Details Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F172A]/75 p-4 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-label={selected.title}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative grid w-full max-w-4xl overflow-hidden rounded-2xl bg-white shadow-2xl md:grid-cols-12"
            >
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close project details"
                className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-[#0F172A] shadow-sm transition-colors hover:bg-[#2B3990] hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="bg-[#F3F6FB] md:col-span-7">
                <img
                  src={selected.image}
                  alt={selected.alt}
                  width={selected.width}
                  height={selected.height}
                  className="h-full max-h-[420px] w-full object-cover md:max-h-none"
                />
              </div>

              <div className="flex flex-col justify-between p-6 sm:p-8 md:col-span-5">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#4A90D9]">
                    {selected.category}
                  </p>
                  <h2 className="mt-2 text-2xl font-semibold text-[#0F172A]">
                    {selected.title}
                  </h2>

                  <div className="mt-6 space-y-4 border-t border-[#E6ECF8] pt-6 text-xs">
                    <div className="flex items-start gap-3">
                      <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#2B3990]" />
                      <div>
                        <p className="font-semibold text-[#0F172A]">Location</p>
                        <p className="text-[#52607A]">{selected.location}, Tamil Nadu</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <Layers className="mt-0.5 h-4 w-4 shrink-0 text-[#2B3990]" />
                      <div>
                        <p className="font-semibold text-[#0F172A]">Specification</p>
                        <p className="text-[#52607A]">{selected.profile}</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#2B3990]" />
                      <div>
                        <p className="font-semibold text-[#0F172A]">Key Feature</p>
                        <p className="text-[#52607A]">{selected.highlight}</p>
                      </div>
                    </div>
                  </div>
                </div>

                <Link
                  to="/contact"
                  onClick={() => setSelected(null)}
                  className="group mt-8 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#2B3990] px-6 py-3 text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:bg-[#4A90D9]"
                >
                  <span>Book Similar Project</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                </Link>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
