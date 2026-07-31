import { Link } from 'react-router-dom'
import { ArrowRight, CheckCircle2, Phone } from 'lucide-react'
import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'
import Icon from '../components/Icon'
import SectionHeader from '../components/SectionHeader'
import Ornament from '../components/Ornament'
import GlowCard from '../components/GlowCard'
import CtaBanner from '../components/CtaBanner'
import { hospital, services, specialties } from '../data/site'

export default function Services() {
  return (
    <>
      <PageHero
        eyebrow="Our Services"
        title="Complete care under"
        highlight="one roof"
        desc="From advanced laparoscopic surgery and fertility treatment to round-the-clock emergency care — every speciality you need, delivered with honesty and heart."
        crumb="Services"
      />

      <section className="relative overflow-hidden py-20 lg:py-28">
        <div className="pointer-events-none absolute -left-24 top-20 h-96 w-96 rounded-full bg-gold-100/60 blur-3xl" aria-hidden />
        <div className="container-x relative">
          <SectionHeader
            eyebrow="Departments"
            title="Explore our"
            accent="specialities"
          />
          <Ornament tone="dark" />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {specialties.map((s, i) => (
              <Reveal key={s.title} delay={i * 0.06}>
                <GlowCard className="card-hover group h-full rounded-3xl gradient-border bg-white p-8 shadow-card">
                  <span className="grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-brand-700 to-brand-900 text-gold-200 shadow-soft transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110">
                    <Icon name={s.icon} className="h-7 w-7" />
                  </span>
                  <h3 className="mt-6 font-display text-2xl font-extrabold text-ink-900">{s.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-500">{s.desc}</p>
                  <Link
                    to={`/services#${s.id}`}
                    className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-gold-600 transition-colors hover:text-gold-700"
                  >
                    Learn more <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </GlowCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-gradient-to-b from-brand-50/60 to-white py-20 lg:py-28">
        <div className="container-x space-y-24">
          {services.map((s, i) => (
            <div
              key={s.id}
              id={s.id}
              className={`grid scroll-mt-32 items-center gap-12 lg:grid-cols-2 ${i % 2 === 1 ? 'lg:[&>div:first-child]:order-2' : ''}`}
            >
              <Reveal>
                <div className="group relative">
                  <div className="pointer-events-none absolute -inset-3 rounded-[2.5rem] bg-gradient-to-br from-brand-500/15 to-gold-500/15 blur-2xl transition-opacity duration-500 group-hover:opacity-100 lg:opacity-60" aria-hidden />
                  <div className="relative overflow-hidden rounded-[2rem]">
                    <img
                      src={s.image}
                      alt={s.title}
                      loading="lazy"
                      className="h-72 w-full rounded-[2rem] object-cover shadow-soft transition-transform duration-700 group-hover:scale-110 lg:h-96"
                    />
                    <span className="absolute inset-0 rounded-[2rem] ring-1 ring-inset ring-white/20" aria-hidden />
                  </div>
                </div>
              </Reveal>
              <Reveal delay={0.1}>
                <span className="inline-block rounded-full bg-gold-50 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-gold-700">
                  {s.category}
                </span>
                <h2 className="mt-5 font-display text-3xl font-extrabold tracking-tight text-ink-900 lg:text-4xl">
                  {s.title}
                </h2>
                <p className="mt-5 text-lg leading-relaxed text-slate-600">{s.desc}</p>
                <ul className="mt-7 space-y-3">
                  {s.highlights.map((h) => (
                    <li key={h} className="flex items-center gap-3 text-sm font-semibold text-ink-900">
                      <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-gold-50">
                        <CheckCircle2 className="h-4 w-4 text-gold-600" />
                      </span>
                      {h}
                    </li>
                  ))}
                </ul>
                <div className="mt-9 flex flex-wrap items-center gap-4">
                  <Link to="/contact" className="btn-shine btn-gold">
                    Book This Service <ArrowRight className="h-4 w-4" />
                  </Link>
                  <a href={hospital.phoneLink} className="btn-ghost">
                    <Phone className="h-4 w-4" /> Call Us
                  </a>
                </div>
              </Reveal>
            </div>
          ))}
        </div>
      </section>

      <CtaBanner />
    </>
  )
}
