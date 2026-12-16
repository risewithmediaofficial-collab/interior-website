import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { FOOTER_SERVICES, NAV_LINKS, SITE_INFO } from '../../data/siteData'

const CURRENT_YEAR = new Date().getFullYear()

export default function Footer() {
  return (
    <footer className="bg-[#171717] text-[#FAFAF7]">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-10 lg:py-20">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <Link
              to="/"
              className="inline-flex h-7 min-w-[100px] items-center text-xl font-semibold tracking-tight text-[#FAFAF7]"
              aria-label="Home"
            >
              {SITE_INFO.brand}
            </Link>
            <p className="max-w-xs text-sm leading-relaxed text-[#EAE8E1]/70">
              {SITE_INFO.tagline} Serving {SITE_INFO.locations.join(', ')}.
            </p>
          </div>

          <div>
            <h3 className="mb-4 text-xs font-semibold uppercase tracking-widest text-[#EAE8E1]/50">
              Navigation
            </h3>
            <ul className="space-y-3">
              {NAV_LINKS.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="text-sm text-[#EAE8E1]/80 transition-colors hover:text-[#FAFAF7]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-xs font-semibold uppercase tracking-widest text-[#EAE8E1]/50">
              Services
            </h3>
            <ul className="space-y-3">
              {FOOTER_SERVICES.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="text-sm text-[#EAE8E1]/80 transition-colors hover:text-[#FAFAF7]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-xs font-semibold uppercase tracking-widest text-[#EAE8E1]/50">
              Connect
            </h3>
            <ul className="space-y-3 text-sm text-[#EAE8E1]/80">
              <li>
                <a
                  href={SITE_INFO.phoneHref}
                  className="transition-colors hover:text-[#FAFAF7]"
                >
                  {SITE_INFO.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={SITE_INFO.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 transition-colors hover:text-[#FAFAF7]"
                >
                  <span>WhatsApp Enquiry</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </li>
              <li className="pt-2 text-xs text-[#EAE8E1]/55">
                {SITE_INFO.locations.join(' · ')}
              </li>
              <li className="flex items-center gap-4 pt-2 text-xs text-[#EAE8E1]/70">
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-[#FAFAF7]"
                >
                  Instagram
                </a>
                <a
                  href="https://pinterest.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-[#FAFAF7]"
                >
                  Pinterest
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-[#FAFAF7]/10 pt-8 text-xs text-[#EAE8E1]/50 sm:flex-row sm:items-center">
          <p>&copy; {CURRENT_YEAR} All rights reserved.</p>
          <p>Krishnagiri &middot; Hosur &middot; Dharmapuri</p>
        </div>
      </div>
    </footer>
  )
}
