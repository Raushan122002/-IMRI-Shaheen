import { Link, NavLink, useLocation } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { Clock, Menu, Phone, X, HeartPulse } from 'lucide-react'
import { hospital } from '../data/site'

const links = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About Us' },
  { to: '/services', label: 'Services' },
  { to: '/doctors', label: 'Doctors' },
  { to: '/contact', label: 'Contact' },
]

function BrandMark({ light = false }) {
  return (
    <Link to="/" className="group flex items-center gap-3">
      <span className="relative grid h-11 w-11 place-items-center rounded-2xl bg-gradient-to-br from-brand-800 to-brand-950 text-gold-300 shadow-soft ring-1 ring-gold-500/30 transition-transform duration-300 group-hover:scale-105">
        <HeartPulse className="h-6 w-6" />
        <span className="absolute inset-0 rounded-2xl border border-gold-400/30 transition-transform duration-500 group-hover:scale-110" aria-hidden />
      </span>
      <span className="leading-tight">
        <span
          className={`block font-display text-xl font-extrabold tracking-tight ${light ? 'text-white' : 'text-ink-900'}`}
        >
          IMRI Shaheen
        </span>
        <span className={`block text-[10px] font-bold uppercase tracking-[0.22em] ${light ? 'text-gold-300' : 'text-gold-600'}`}>
          Hospital · Patna
        </span>
      </span>
    </Link>
  )
}

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [hidden, setHidden] = useState(false)
  const location = useLocation()
  const isHome = location.pathname === '/'

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40)
      setHidden(window.scrollY > 600 && window.scrollY > 0)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => setOpen(false), [location.pathname])

  const dark = isHome && !scrolled

  return (
    <>
      {/* Top bar */}
      <div className="hidden bg-ink-950 text-white lg:block">
        <div className="container-x flex items-center justify-between py-2 text-xs font-medium">
          <p className="text-white/55">Multi-Speciality Hospital · New Azimabad Colony, Patna</p>
          <div className="flex items-center gap-6">
            <span className="inline-flex items-center gap-2 text-gold-300">
              <Clock className="h-3.5 w-3.5" /> Open 24 Hours · All 7 Days
            </span>
            <a href={hospital.phoneLink} className="inline-flex items-center gap-2 text-white transition-colors hover:text-gold-300">
              <Phone className="h-3.5 w-3.5" /> {hospital.phone}
            </a>
          </div>
        </div>
      </div>

      {/* Main nav */}
      <header
        className={`sticky top-0 z-50 transition-all duration-300 ${
          dark
            ? 'bg-ink-950/75 text-white backdrop-blur-xl'
            : 'bg-white/85 text-ink-900 shadow-[0_8px_30px_-14px_rgba(8,23,34,0.18)] backdrop-blur-xl'
        }`}
        style={{ transform: hidden ? 'translateY(-100%)' : 'none' }}
      >
        <nav className="container-x flex items-center justify-between py-3.5">
          <BrandMark light={dark} />

          <div className="hidden items-center gap-1 lg:flex">
            {links.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                className={({ isActive }) =>
                  `group relative rounded-full px-4 py-2.5 text-sm font-semibold transition-colors ${
                    isActive
                      ? 'text-gold-600'
                      : dark
                        ? 'text-white/80 hover:text-white'
                        : 'text-slate-600 hover:text-ink-900'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {l.label}
                    <span
                      className={`absolute inset-x-4 -bottom-px h-0.5 origin-left rounded-full bg-gradient-to-r from-gold-500 to-gold-300 transition-transform duration-300 ${
                        isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                      }`}
                      aria-hidden
                    />
                  </>
                )}
              </NavLink>
            ))}
          </div>

          <div className="hidden items-center gap-3 lg:flex">
            <a
              href={hospital.phoneLink}
              className={`text-sm font-bold transition-colors ${dark ? 'text-white/80 hover:text-gold-300' : 'text-ink-900 hover:text-gold-600'}`}
            >
              {hospital.phone}
            </a>
            <Link to="/contact" className="btn-shine btn-gold px-5 py-2.5">
              <Phone className="h-4 w-4" /> Book Appointment
            </Link>
          </div>

          <button
            onClick={() => setOpen((v) => !v)}
            className={`grid h-11 w-11 place-items-center rounded-xl transition-colors ${
              dark ? 'bg-white/10 text-white' : 'bg-cream-100 text-ink-900'
            }`}
            aria-label="Toggle menu"
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </nav>

        {/* Mobile drawer */}
        <div
          className={`overflow-hidden bg-white transition-[max-height] duration-300 lg:hidden ${
            open ? 'max-h-[440px] border-t border-cream-100 shadow-soft' : 'max-h-0'
          }`}
        >
          <div className="container-x flex flex-col gap-1 py-4">
            {links.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                className={({ isActive }) =>
                  `rounded-xl px-4 py-3 text-sm font-semibold transition-colors ${
                    isActive ? 'bg-ink-900 text-gold-300' : 'text-ink-900 hover:bg-cream-100'
                  }`
                }
              >
                {l.label}
              </NavLink>
            ))}
            <Link to="/contact" className="btn-gold mt-3 w-full">
              Book Appointment
            </Link>
          </div>
        </div>
      </header>
    </>
  )
}
