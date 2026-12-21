import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { FOOTER_SERVICES, NAV_LINKS, SITE_INFO } from '../../data/siteData'
import ThenralLogo from './ThenralLogo'

const CURRENT_YEAR = new Date().getFullYear()

export default function Footer() {
  return (
    <footer className="bg-[#131B4D] text-white">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-10 lg:py-20">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <Link to="/" aria-label="Thenral uPVC Doors and Windows Home">
              <ThenralLogo variant="dark" />
            </Link>
            <p className="max-w-xs text-xs leading-relaxed text-white/70">
              {SITE_INFO.tagline}
            </p>
            <p className="max-w-xs text-xs leading-relaxed text-white/55">
              {SITE_INFO.address}
            </p>
          </div>

          <div>
            <h3 className="mb-4 text-xs font-semibold uppercase tracking-widest text-[#7EB6F0]">
              Navigation
            </h3>
            <ul className="space-y-3">
              {NAV_LINKS.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="text-sm text-white/80 transition-colors hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-xs font-semibold uppercase tracking-widest text-[#7EB6F0]">
              Solutions
            </h3>
            <ul className="space-y-3">
              {FOOTER_SERVICES.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="text-sm text-white/80 transition-colors hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-xs font-semibold uppercase tracking-widest text-[#7EB6F0]">
              Connect
            </h3>
            <ul className="space-y-3 text-sm text-white/80">
              <li>
                <a
                  href={SITE_INFO.phoneHref}
                  className="transition-colors hover:text-white"
                >
                  {SITE_INFO.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${SITE_INFO.emailDisplay}`}
                  className="transition-colors hover:text-white"
                >
                  {SITE_INFO.emailDisplay}
                </a>
              </li>
              <li>
                <a
                  href={SITE_INFO.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 transition-colors hover:text-[#7EB6F0]"
                >
                  <span>WhatsApp Enquiry</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </li>
              <li className="pt-2 text-xs text-white/55">
                {SITE_INFO.locations.join(' · ')}
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 text-xs text-white/55 sm:flex-row sm:items-center">
          <p>&copy; {CURRENT_YEAR} {SITE_INFO.fullBrand}. All rights reserved.</p>
          <p>Prop. {SITE_INFO.proprietor} &middot; Krishnagiri, Tamil Nadu</p>
        </div>
      </div>
    </footer>
  )
}
