import { useState, useEffect } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import { NAV_LINKS, SITE_INFO } from '../../data/siteData'
import { cn } from '../../utils/cn'

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={cn(
        'sticky top-0 z-50 w-full transition-colors duration-300',
        scrolled
          ? 'bg-[#FAFAF7]/95 backdrop-blur-md border-b border-[#EAE8E1]'
          : 'bg-[#FAFAF7]/80 backdrop-blur-sm border-b border-transparent'
      )}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 lg:px-10">
        <Link
          to="/"
          className="flex h-8 min-w-[100px] items-center text-xl font-semibold tracking-tight text-[#171717]"
          aria-label="Home"
        >
          {SITE_INFO.brand}
        </Link>

        <nav className="hidden items-center gap-9 md:flex" aria-label="Primary Navigation">
          {NAV_LINKS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                cn(
                  'text-sm font-medium tracking-wide transition-colors duration-200',
                  isActive ? 'text-[#171717]' : 'text-[#777777] hover:text-[#171717]'
                )
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden md:block">
          <Link
            to="/contact"
            className="inline-flex items-center justify-center rounded-full bg-[#171717] px-6 py-2.5 text-sm font-medium text-[#FAFAF7] transition-colors duration-200 hover:bg-[#737C62]"
          >
            Get a Quote
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex h-11 w-11 items-center justify-center rounded-full text-[#171717] transition-colors hover:bg-[#EAE8E1] md:hidden"
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-[#EAE8E1] bg-[#FAFAF7] px-6 pb-8 pt-4 md:hidden">
          <nav className="flex flex-col gap-2" aria-label="Mobile Navigation">
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  cn(
                    'rounded-lg px-3 py-3 text-base font-medium transition-colors',
                    isActive
                      ? 'bg-[#EAE8E1] text-[#171717]'
                      : 'text-[#777777] hover:bg-[#EAE8E1]/60 hover:text-[#171717]'
                  )
                }
              >
                {item.label}
              </NavLink>
            ))}
            <Link
              to="/contact"
              onClick={() => setMobileOpen(false)}
              className="mt-3 inline-flex w-full items-center justify-center rounded-full bg-[#171717] px-6 py-3.5 text-sm font-medium text-[#FAFAF7] transition-colors hover:bg-[#737C62]"
            >
              Get a Quote
            </Link>
          </nav>
        </div>
      )}
    </header>
  )
}
