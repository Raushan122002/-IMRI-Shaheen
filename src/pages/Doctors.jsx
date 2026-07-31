import { BadgeCheck, Phone, ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'
import SectionHeader from '../components/SectionHeader'
import GlowCard from '../components/GlowCard'
import CtaBanner from '../components/CtaBanner'
import { doctors, hospital } from '../data/site'

export default function Doctors() {
  return (
    <>
      <PageHero
        eyebrow="Our Team"
        title="Experienced consultants,"
        highlight="compassionate hearts"
        desc="Our doctors are known across Patna for their skill, honesty and the personal way they treat every single patient."
        crumb="Doctors"
      />

      <section className="relative overflow-hidden py-20 lg:py-28">
        <div className="pointer-events-none absolute -right-24 top-24 h-96 w-96 rounded-full bg-gold-100/60 blur-3xl" aria-hidden />
        <div className="container-x relative">
          <SectionHeader
            eyebrow="Meet the Team"
            title="The hands behind"
            accent="our care"
          />
          <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {doctors.map((d, i) => (
              <Reveal key={d.name} delay={i * 0.07}>
                <GlowCard className="card-hover group h-full overflow-hidden rounded-3xl gradient-border bg-white shadow-card">
                  <div className="relative flex h-56 items-center justify-center overflow-hidden bg-ink-950">
                    <div className="bg-dots-dark absolute inset-0 opacity-60" aria-hidden />
                    <span className="absolute -left-6 -top-6 h-24 w-24 rounded-full bg-brand-800/70 blur-2xl transition-all duration-500 group-hover:scale-150" aria-hidden />
                    <span className="absolute -bottom-6 -right-6 h-24 w-24 rounded-full bg-gold-600/50 blur-2xl transition-all duration-500 group-hover:scale-150" aria-hidden />
                    <span className="relative grid h-28 w-28 place-items-center rounded-full bg-white/10 font-display text-4xl font-extrabold text-gold-200 ring-4 ring-gold-500/25 backdrop-blur transition-transform duration-500 group-hover:scale-110">
                      {d.initials}
                    </span>
                    <span className="absolute right-4 top-4 rounded-full bg-gold-400 px-3 py-1 text-[11px] font-bold uppercase tracking-wide text-ink-950">
                      {d.role.split('—')[0] === 'Senior Consultant' ? 'Lead' : 'Team'}
                    </span>
                  </div>
                  <div className="p-6">
                    <div className="flex items-center gap-2">
                      <h3 className="font-display text-xl font-bold text-ink-900">{d.name}</h3>
                      <BadgeCheck className="h-5 w-5 shrink-0 text-gold-600" />
                    </div>
                    <p className="mt-1 text-[11px] font-bold uppercase tracking-widest text-gold-600">{d.role}</p>
                    <p className="mt-3 text-sm leading-relaxed text-slate-500">{d.desc}</p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {d.tags.map((t) => (
                        <span key={t} className="rounded-full bg-brand-50 px-3 py-1 text-[11px] font-semibold text-brand-800 transition-colors group-hover:bg-brand-100">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </GlowCard>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-16">
            <div className="grain relative overflow-hidden rounded-[2rem] bg-gradient-to-r from-ink-950 via-ink-900 to-brand-900 p-10 text-center text-white shadow-soft lg:p-12">
              <div className="pointer-events-none absolute inset-0" aria-hidden>
                <div className="bg-dots-dark absolute inset-0" />
                <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold-500/60 to-transparent" />
              </div>
              <div className="relative flex flex-col items-center justify-between gap-6 lg:flex-row lg:text-left">
                <div>
                  <h3 className="font-display text-3xl font-extrabold">Consult with our specialists</h3>
                  <p className="mt-2 text-white/65">Call now to fix an appointment at a time that suits you.</p>
                </div>
                <div className="flex shrink-0 flex-col gap-3 sm:flex-row sm:items-center">
                  <a href={hospital.phoneLink} className="btn-shine btn-gold">
                    <Phone className="h-4 w-4" /> {hospital.phone}
                  </a>
                  <Link to="/contact" className="btn-outline">
                    Book Online <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <CtaBanner />
    </>
  )
}
