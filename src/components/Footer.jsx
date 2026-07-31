import { Link } from 'react-router-dom'
import { Clock, Facebook, HeartPulse, Instagram, MapPin, Phone, Send } from 'lucide-react'
import { hospital } from '../data/site'
import { services } from '../data/site'

export default function Footer() {
  return (
    <footer className="grain relative overflow-hidden bg-ink-950 text-white">
      <div className="pointer-events-none absolute inset-0" aria-hidden>
        <div className="animate-blob absolute -left-32 -top-24 h-96 w-96 rounded-full bg-brand-900/50 blur-3xl" />
        <div className="animate-blob-delay absolute -bottom-24 -right-24 h-96 w-96 rounded-full bg-gold-600/15 blur-3xl" />
        <div className="bg-dots-dark absolute inset-0" />
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold-500/60 to-transparent" />
      </div>

      <div className="container-x relative py-16">
        {/* Contact strip */}
        <div className="mb-14 flex flex-col items-start justify-between gap-8 rounded-[2rem] gradient-border-dark p-8 backdrop-blur lg:flex-row lg:items-center lg:p-10">
          <div>
            <h3 className="font-display text-3xl font-extrabold text-white">
              Get health tips &amp; hospital updates
            </h3>
            <p className="mt-2 text-white/55">Subscribe for helpful wellness advice from our doctors.</p>
          </div>
          <form
            className="flex w-full max-w-md items-center gap-2 rounded-full border border-gold-500/25 bg-white/5 p-1.5"
            onSubmit={(e) => e.preventDefault()}
          >
            <input
              type="email"
              required
              placeholder="Your email address"
              className="w-full bg-transparent px-4 text-sm text-white placeholder-white/40 outline-none"
            />
            <button type="submit" className="btn-shine btn-gold shrink-0 px-5 py-2.5">
              Subscribe
            </button>
          </form>
        </div>

        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Link to="/" className="group flex items-center gap-3">
              <span className="relative grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-brand-800 to-brand-950 text-gold-300 shadow-soft ring-1 ring-gold-500/30">
                <HeartPulse className="h-7 w-7" />
                <span className="absolute inset-0 rounded-2xl border border-gold-400/30 transition-transform duration-500 group-hover:scale-110" aria-hidden />
              </span>
              <span>
                <span className="block font-display text-2xl font-extrabold">IMRI Shaheen</span>
                <span className="block text-[10px] font-bold uppercase tracking-[0.22em] text-gold-400">
                  Hospital · Patna
                </span>
              </span>
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/55">
              A multi-speciality hospital delivering advanced, honest and affordable healthcare to the people of
              Patna — rated 4.9/5 by the community we serve.
            </p>
            <div className="mt-6 flex items-center gap-3">
              {[
                { href: hospital.social.facebook, label: 'Facebook', icon: Facebook },
                { href: hospital.social.instagram, label: 'Instagram', icon: Instagram },
                { href: hospital.whatsapp, label: 'WhatsApp', icon: Send },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  className="group grid h-10 w-10 place-items-center rounded-xl bg-white/5 text-white ring-1 ring-white/10 transition-all hover:-translate-y-1 hover:bg-gradient-to-br hover:from-gold-600 hover:to-gold-400 hover:text-ink-950"
                  aria-label={s.label}
                >
                  <s.icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>

          <div className="lg:col-span-2">
            <h4 className="text-[11px] font-bold uppercase tracking-[0.25em] text-gold-400">Quick Links</h4>
            <ul className="mt-5 space-y-3 text-sm">
              {[
                { to: '/', label: 'Home' },
                { to: '/about', label: 'About Us' },
                { to: '/services', label: 'Our Services' },
                { to: '/doctors', label: 'Our Doctors' },
                { to: '/contact', label: 'Contact & Booking' },
              ].map((l) => (
                <li key={l.to}>
                  <Link
                    to={l.to}
                    className="group flex items-center gap-2 text-white/55 transition-colors hover:text-gold-300"
                  >
                    <span className="h-px w-3 bg-gold-500/0 transition-all duration-300 group-hover:w-5 group-hover:bg-gold-500" aria-hidden />
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h4 className="text-[11px] font-bold uppercase tracking-[0.25em] text-gold-400">Specialities</h4>
            <ul className="mt-5 space-y-3 text-sm">
              {services.map((s) => (
                <li key={s.id}>
                  <Link
                    to={`/services#${s.id}`}
                    className="group flex items-center gap-2 text-white/55 transition-colors hover:text-gold-300"
                  >
                    <span className="h-px w-3 bg-gold-500/0 transition-all duration-300 group-hover:w-5 group-hover:bg-gold-500" aria-hidden />
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h4 className="text-[11px] font-bold uppercase tracking-[0.25em] text-gold-400">Get in Touch</h4>
            <ul className="mt-5 space-y-4 text-sm text-white/65">
              <li className="flex gap-3">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-gold-400" />
                <span>{hospital.address}</span>
              </li>
              <li>
                <a href={hospital.phoneLink} className="flex items-center gap-3 transition-colors hover:text-gold-300">
                  <Phone className="h-5 w-5 shrink-0 text-gold-400" />
                  {hospital.phone}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Clock className="h-5 w-5 shrink-0 text-gold-400" />
                Open 24 Hours · All 7 Days
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-white/40 sm:flex-row">
          <p>© {new Date().getFullYear()} IMRI Shaheen Hospital, Patna. All rights reserved.</p>
          <p className="flex items-center gap-2">
            <HeartPulse className="h-3.5 w-3.5 text-gold-400" /> Advanced Care · Affordable Hearts
          </p>
        </div>
      </div>
    </footer>
  )
}
