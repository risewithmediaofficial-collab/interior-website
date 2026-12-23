import { useState, useEffect } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Menu, X, ChevronDown } from 'lucide-react'
import { NAV_LINKS } from '../../data/siteData'
import { cn } from '../../utils/cn'
import ThenralLogo from './ThenralLogo'

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false)
  const [dropdownOpen, setDropdownOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { pathname } = useLocation()

  const isServicesActive = ['/pvc-windows', '/pvc-doors', '/interior-design', '/modular-kitchen'].includes(pathname)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={cn(
        'sticky top-0 z-40 w-full transition-all duration-300',
        scrolled
          ? 'border-b border-[#E6ECF8] bg-white/95 shadow-sm shadow-[#2B3990]/5 backdrop-blur-md'
          : 'border-b border-transparent bg-white/90 backdrop-blur-sm'
      )}
    >
      <div className="mx-auto flex h-24 max-w-7xl items-center justify-between px-6 sm:h-28 lg:px-10">
        <Link to="/" aria-label="Thenral uPVC Doors and Windows Home">
          <ThenralLogo variant="light" />
        </Link>

        <nav className="hidden items-center gap-2 md:flex" aria-label="Primary Navigation">
          {NAV_LINKS.map((item) =>
            item.children ? (
              <div
                key={item.label}
                className="relative"
                onMouseEnter={() => setDropdownOpen(true)}
                onMouseLeave={() => setDropdownOpen(false)}
              >
                <button
                  type="button"
                  onClick={() => setDropdownOpen((prev) => !prev)}
                  aria-expanded={dropdownOpen}
                  className={cn(
                    'relative inline-flex items-center gap-1 rounded-full px-4 py-2 text-base font-medium tracking-wide transition-all duration-200',
                    isServicesActive
                      ? 'bg-[#F3F6FB] font-semibold text-[#2B3990] ring-1 ring-[#2B3990]/15'
                      : 'text-[#52607A] hover:bg-[#F3F6FB]/70 hover:text-[#2B3990]'
                  )}
                >
                  <span>{item.label}</span>
                  <ChevronDown
                    className={cn(
                      'h-4 w-4 transition-transform duration-200',
                      dropdownOpen && 'rotate-180'
                    )}
                  />
                </button>

                {dropdownOpen && (
                  <div className="absolute left-0 top-full z-50 w-56 pt-1">
                    <div className="rounded-xl border border-[#E6ECF8] bg-white p-2 shadow-lg shadow-[#2B3990]/10">
                      {item.children.map((sub) => (
                        <NavLink
                          key={sub.to}
                          to={sub.to}
                          onClick={() => setDropdownOpen(false)}
                          className={({ isActive }) =>
                            cn(
                              'block rounded-lg px-4 py-2.5 text-base font-medium transition-colors',
                              isActive
                                ? 'bg-[#F3F6FB] text-[#2B3990]'
                                : 'text-[#52607A] hover:bg-[#F3F6FB] hover:text-[#2B3990]'
                            )
                          }
                        >
                          {sub.label}
                        </NavLink>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  cn(
                    'relative rounded-full px-4 py-2 text-base font-medium tracking-wide transition-all duration-200',
                    isActive
                      ? 'bg-[#F3F6FB] font-semibold text-[#2B3990] ring-1 ring-[#2B3990]/15'
                      : 'text-[#52607A] hover:bg-[#F3F6FB]/70 hover:text-[#2B3990]'
                  )
                }
              >
                {item.label}
              </NavLink>
            )
          )}
        </nav>

        <div className="hidden md:block">
          <Link
            to="/contact"
            className="inline-flex items-center justify-center rounded-full bg-[#2B3990] px-6 py-2.5 text-base font-medium text-white transition-colors duration-200 hover:bg-[#4A90D9]"
          >
            Get a Quote
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex h-11 w-11 items-center justify-center rounded-full text-[#2B3990] transition-colors hover:bg-[#F3F6FB] md:hidden"
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-[#E6ECF8] bg-white px-6 pb-8 pt-4 md:hidden">
          <nav className="flex flex-col gap-1.5" aria-label="Mobile Navigation">
            {NAV_LINKS.map((item) =>
              item.children ? (
                <div key={item.label} className="flex flex-col">
                  <button
                    type="button"
                    onClick={() => setMobileServicesOpen((prev) => !prev)}
                    className="flex items-center justify-between rounded-lg px-3 py-3 text-base font-medium text-[#52607A] hover:bg-[#F3F6FB] hover:text-[#2B3990]"
                  >
                    <span>{item.label}</span>
                    <ChevronDown
                      className={cn(
                        'h-4 w-4 transition-transform duration-200',
                        mobileServicesOpen && 'rotate-180'
                      )}
                    />
                  </button>
                  {mobileServicesOpen && (
                    <div className="ml-3 flex flex-col gap-1 border-l-2 border-[#E6ECF8] pl-3">
                      {item.children.map((sub) => (
                        <NavLink
                          key={sub.to}
                          to={sub.to}
                          onClick={() => {
                            setMobileOpen(false)
                            setMobileServicesOpen(false)
                          }}
                          className={({ isActive }) =>
                            cn(
                              'rounded-lg px-3 py-2.5 text-base font-medium transition-colors',
                              isActive
                                ? 'bg-[#F3F6FB] text-[#2B3990]'
                                : 'text-[#52607A] hover:bg-[#F3F6FB] hover:text-[#2B3990]'
                            )
                          }
                        >
                          {sub.label}
                        </NavLink>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    cn(
                      'rounded-lg px-3 py-3 text-base font-medium transition-colors',
                      isActive
                        ? 'bg-[#F3F6FB] text-[#2B3990]'
                        : 'text-[#52607A] hover:bg-[#F3F6FB] hover:text-[#2B3990]'
                    )
                  }
                >
                  {item.label}
                </NavLink>
              )
            )}
            <Link
              to="/contact"
              onClick={() => setMobileOpen(false)}
              className="mt-3 inline-flex w-full items-center justify-center rounded-full bg-[#2B3990] px-6 py-3.5 text-base font-medium text-white transition-colors hover:bg-[#4A90D9]"
            >
              Get a Quote
            </Link>
          </nav>
        </div>
      )}
    </header>
  )
}
