import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { FEATURED_PROJECTS } from '../../data/projectsData'
import { FadeIn, ImageReveal } from '../MotionPrimitives'

export default function FeaturedProjectsSection() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-20 lg:px-10 lg:py-28">
      <FadeIn className="mb-12 text-center">
        <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#737C62]">
          Selected Work
        </p>
        <h2 className="mx-auto max-w-md text-3xl font-semibold leading-tight tracking-[-0.02em] text-[#171717] sm:text-4xl">
          Designed for slow mornings and quiet evenings.
        </h2>
      </FadeIn>

      <div className="grid gap-6 md:grid-cols-2">
        {FEATURED_PROJECTS.map((project, index) => (
          <ImageReveal key={project.id} delay={index * 0.05}>
            <Link
              to="/projects"
              className="group relative block overflow-hidden rounded-xl bg-[#EAE8E1]"
            >
              <img
                src={project.image}
                alt={project.alt}
                width={project.width}
                height={project.height}
                loading="lazy"
                decoding="async"
                className="aspect-[16/11] w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
              />

              {/* Right-side frosted glass overlay card matching reference */}
              <div className="inset-y-3 right-3 flex flex-col justify-between rounded-lg bg-[#171717]/65 p-5 text-[#FAFAF7] backdrop-blur-md sm:absolute sm:w-[48%]">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="text-lg font-medium leading-snug">
                      {project.title}
                    </h3>
                    <p className="mt-0.5 text-[11px] uppercase tracking-widest text-[#EAE8E1]/70">
                      {project.location}
                    </p>
                  </div>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-[#EAE8E1]/80 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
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
            </Link>
          </ImageReveal>
        ))}
      </div>

      <div className="mt-10 text-center">
        <Link
          to="/projects"
          className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#171717] underline underline-offset-4 transition-colors hover:text-[#737C62]"
        >
          View All Projects &rarr;
        </Link>
      </div>
    </section>
  )
}
