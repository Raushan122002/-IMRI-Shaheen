import { Link } from 'react-router-dom'
import { ArrowRight, Phone, Clock } from 'lucide-react'
import { hospital } from '../data/site'
import Reveal from './Reveal'
import Ornament from './Ornament'

export default function CtaBanner() {
  return (
    <section className="container-x pb-20 pt-6 lg:pb-28">
      <Reveal>
        <div className="grain relative overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-ink-950 via-ink-900 to-brand-900 px-6 py-16 text-center text-white shadow-soft sm:px-12 lg:py-24">
          <div className="pointer-events-none absolute inset-0" aria-hidden>
            <div className="animate-blob absolute -left-24 -top-24 h-72 w-72 rounded-full bg-gold-600/25 blur-3xl" />
            <div className="animate-blob-delay absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-brand-800/50 blur-3xl" />
            <div className="bg-dots-dark absolute inset-0" />
            <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold-500/60 to-transparent" />
          </div>

          <div className="relative mx-auto max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-gold-500/30 bg-gold-500/10 px-5 py-2 text-[11px] font-bold uppercase tracking-[0.25em] text-gold-300 backdrop-blur">
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-gold-400 opacity-75" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-gold-400" />
              </span>
              Emergency & OPD Open 24x7
            </span>

            <h2 className="mt-7 font-display text-4xl font-extrabold leading-tight sm:text-5xl">
              Your health is our{' '}
              <em className="serif-accent text-gradient animate-gradient-x">responsibility</em>
            </h2>
            <p className="mx-auto mt-6 max-w-xl text-lg text-white/65">
              Book an appointment or call us now — our team is ready to care for you, any hour of the day.
            </p>

            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link to="/contact" className="btn-shine btn-gold w-full sm:w-auto">
                <ArrowRight className="h-4 w-4" /> Book Appointment
              </Link>
              <a href={hospital.phoneLink} className="btn-outline w-full sm:w-auto">
                <Phone className="h-4 w-4" /> {hospital.phone}
              </a>
            </div>

            <div className="mt-10">
              <Ornament tone="light" />
            </div>
            <p className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-white/45">
              <Clock className="h-4 w-4 text-gold-400" /> Open 24 hours · All 7 days · New Azimabad Colony, Patna
            </p>
          </div>
        </div>
      </Reveal>
    </section>
  )
}
