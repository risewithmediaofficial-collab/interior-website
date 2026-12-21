import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { FEATURED_PROJECTS } from '../../data/projectsData'
import { ImageReveal, TextReveal } from '../MotionPrimitives'

export default function FeaturedProjectsSection() {
  return (
    <section className="bg-[#F3F6FB] py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-6 lg:px-10">
        <div className="mb-12 text-center">
          <TextReveal>
            <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#4A90D9]">
              Completed Work
            </p>
          </TextReveal>
          <TextReveal delay={0.05}>
            <h2 className="mx-auto max-w-md text-3xl font-semibold leading-tight tracking-[-0.02em] text-[#0F172A] sm:text-4xl">
              Spaces We <span className="text-[#2B3990]">Shaped.</span>
            </h2>
          </TextReveal>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {FEATURED_PROJECTS.map((project, index) => (
            <ImageReveal key={project.id} delay={index * 0.05}>
              <Link
                to="/projects"
                className="group relative block overflow-hidden rounded-xl bg-white shadow-sm ring-1 ring-[#E6ECF8]"
              >
                <img
                  src={project.image}
                  alt={project.alt}
                  width={project.width}
                  height={project.height}
                  loading="lazy"
                  decoding="async"
                  className="aspect-[16/11] w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                />

                {/* Right-side deep navy frosted overlay card */}
                <div className="inset-y-3 right-3 flex flex-col justify-between rounded-lg bg-[#131B4D]/80 p-5 text-white backdrop-blur-md transition-colors duration-300 group-hover:bg-[#2B3990]/90 sm:absolute sm:w-[48%]">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h3 className="text-lg font-semibold leading-snug">
                        {project.title}
                      </h3>
                      <p className="mt-0.5 text-[11px] uppercase tracking-widest text-[#7EB6F0]">
                        {project.location}
                      </p>
                    </div>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-[#7EB6F0] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </div>

                  <div className="mt-5 space-y-2 border-t border-white/15 pt-3 text-xs">
                    <div className="flex items-center justify-between">
                      <span className="text-white/60">Work</span>
                      <span className="font-medium text-white">
                        {project.category}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-white/60">District</span>
                      <span className="font-medium text-white">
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
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#2B3990] underline underline-offset-4 transition-colors hover:text-[#4A90D9]"
          >
            View All Projects &rarr;
          </Link>
        </div>
      </div>
    </section>
  )
}
