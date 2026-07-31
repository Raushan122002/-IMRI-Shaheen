import { Link } from 'react-router-dom'
import { ChevronRight, Phone } from 'lucide-react'
import { hospital } from '../data/site'

export default function PageHero({ eyebrow, title, highlight, desc, crumb }) {
  return (
    <section className="grain relative overflow-hidden bg-ink-950 py-20 text-white lg:py-28">
      <div className="pointer-events-none absolute inset-0" aria-hidden>
        <div className="animate-blob absolute -left-24 top-0 h-96 w-96 rounded-full bg-brand-900/50 blur-3xl" />
        <div className="animate-blob-delay absolute -right-24 bottom-0 h-96 w-96 rounded-full bg-gold-600/15 blur-3xl" />
        <div className="bg-dots-dark absolute inset-0" />
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold-500/60 to-transparent" />
        <div className="absolute bottom-0 left-0 h-[2px] w-full bg-gradient-to-r from-brand-800 via-gold-500 to-gold-400" aria-hidden />
      </div>

      <div className="container-x relative z-[2]">
        <div className="max-w-2xl">
          <span className="eyebrow">
            <span className="h-px w-10 bg-gold-500/70" aria-hidden />
            {eyebrow}
          </span>
          <h1 className="mt-5 font-display text-[2.6rem] font-extrabold leading-[1.06] tracking-tight sm:text-6xl lg:text-[4rem]">
            {title}{' '}
            {highlight && <em className="serif-accent text-gradient">{highlight}</em>}
          </h1>
          {desc && <p className="mt-6 text-lg leading-relaxed text-white/65">{desc}</p>}
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <Link to="/contact" className="btn-shine btn-gold">
              <Phone className="h-4 w-4" /> Book Appointment
            </Link>
            <a href={hospital.phoneLink} className="btn-outline">
              {hospital.phone}
            </a>
          </div>
        </div>

        <nav className="mt-12 flex items-center gap-2 text-sm text-white/50">
          <Link to="/" className="transition-colors hover:text-gold-300">
            Home
          </Link>
          <ChevronRight className="h-4 w-4" />
          <span className="text-gold-300">{crumb || title}</span>
        </nav>
      </div>
    </section>
  )
}
