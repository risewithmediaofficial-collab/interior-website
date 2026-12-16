import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import SeoHead from '../seo/SeoHead'
import { localBusinessSchema } from '../seo/schemas'
import { ALL_PROJECTS } from '../data/projectsData'
import ServicesSection from '../components/sections/ServicesSection'
import { FadeIn, ImageReveal } from '../components/MotionPrimitives'

export default function ProjectsPage() {
  return (
    <>
      <SeoHead
        title="Projects | Residential Interiors & PVC Installations"
        description="Explore completed residential interiors, modular kitchens, bedrooms, and PVC doors and windows across Krishnagiri, Hosur, and Dharmapuri."
        path="/projects"
        schema={localBusinessSchema}
      />

      <section className="mx-auto max-w-6xl px-6 pb-10 pt-12 lg:px-10 lg:pt-16">
        <FadeIn className="text-center">
          <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#737C62]">
            Portfolio
          </p>
          <h1 className="mx-auto max-w-xl text-4xl font-semibold tracking-[-0.02em] text-[#171717] sm:text-5xl">
            Selected Residences.
          </h1>
          <p className="mx-auto mt-4 max-w-lg text-sm leading-relaxed text-[#777777] sm:text-base">
            Residential interiors, modular kitchens, and PVC door and window
            installations across Krishnagiri, Hosur, and Dharmapuri.
          </p>
        </FadeIn>

        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {ALL_PROJECTS.map((project, index) => (
            <ImageReveal key={project.id} delay={index * 0.04}>
              <div className="group relative overflow-hidden rounded-xl bg-[#EAE8E1]">
                <img
                  src={project.image}
                  alt={project.alt}
                  width={project.width}
                  height={project.height}
                  loading={index < 2 ? 'eager' : 'lazy'}
                  decoding="async"
                  className="aspect-[16/11] w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />

                <div className="inset-y-3 right-3 flex flex-col justify-between rounded-lg bg-[#171717]/65 p-5 text-[#FAFAF7] backdrop-blur-md sm:absolute sm:w-[48%]">
                  <div>
                    <h2 className="text-lg font-medium leading-snug">
                      {project.title}
                    </h2>
                    <p className="mt-0.5 text-[11px] uppercase tracking-widest text-[#EAE8E1]/70">
                      {project.location}
                    </p>
                  </div>

                  <div className="mt-5 space-y-2 border-t border-[#FAFAF7]/15 pt-3 text-xs">
                    <div className="flex items-center justify-between">
                      <span className="text-[#EAE8E1]/60">Scope</span>
                      <span className="font-medium text-[#FAFAF7]">
                        {project.category}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-[#EAE8E1]/60">Region</span>
                      <span className="font-medium text-[#FAFAF7]">
                        {project.location}, TN
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </ImageReveal>
          ))}
        </div>
      </section>

      <ServicesSection />

      <div className="mx-auto max-w-6xl px-6 pb-20 lg:px-10">
        <FadeIn className="flex flex-col items-start justify-between gap-6 rounded-xl bg-[#EAE8E1] p-8 sm:flex-row sm:items-center sm:p-10">
          <div>
            <h2 className="font-serif text-2xl font-medium text-[#171717] sm:text-3xl">
              Have a space in mind?
            </h2>
            <p className="mt-1.5 text-xs text-[#777777] sm:text-sm">
              Schedule an on-site consultation in Krishnagiri, Hosur, or Dharmapuri.
            </p>
          </div>
          <Link
            to="/contact"
            className="group inline-flex shrink-0 items-center gap-2 rounded-full bg-[#171717] px-6 py-3 text-xs font-medium uppercase tracking-wider text-[#FAFAF7] transition-colors hover:bg-[#737C62]"
          >
            <span>Get a Quote</span>
            <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
          </Link>
        </FadeIn>
      </div>
    </>
  )
}
