import { CheckCircle2 } from 'lucide-react'
import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'
import Icon from '../components/Icon'
import CountUp from '../components/CountUp'
import SectionHeader from '../components/SectionHeader'
import Ornament from '../components/Ornament'
import GlowCard from '../components/GlowCard'
import CtaBanner from '../components/CtaBanner'
import TestimonialSlider from '../components/TestimonialSlider'
import { facilities, galleryImages, hospital, timeline, values } from '../data/site'

function Timeline() {
  return (
    <section className="py-20 lg:py-28">
      <div className="container-x">
        <SectionHeader
          eyebrow="Our Journey"
          title="Milestones in our"
          accent="journey"
        />
        <Ornament tone="dark" />
        <div className="relative mt-16">
          <div className="absolute left-1/2 top-0 hidden h-full w-px -translate-x-1/2 bg-gradient-to-b from-gold-500 via-gold-200 to-transparent lg:block" aria-hidden />
          <div className="absolute left-4 top-0 h-full w-px bg-gradient-to-b from-gold-500 via-gold-200 to-transparent lg:hidden" aria-hidden />
          <div className="space-y-12">
            {timeline.map((t, i) => {
              const left = i % 2 === 0
              return (
                <Reveal key={t.title} delay={i * 0.05}>
                  <div className={`relative flex lg:w-1/2 ${left ? 'lg:pr-12' : 'lg:ml-auto lg:pl-12'}`}>
                    <span
                      className="absolute left-4 top-6 z-10 grid h-4 w-4 -translate-x-1/2 place-items-center rounded-full ring-4 ring-cream-50 lg:left-0 lg:right-0 lg:mx-auto lg:translate-x-0"
                      aria-hidden
                    >
                      <span className={`h-4 w-4 rounded-full border-2 border-white shadow-gold ${left ? 'bg-gold-500' : 'bg-brand-600'}`} />
                    </span>
                    <div
                      className={`card-hover ml-10 w-full rounded-3xl gradient-border bg-white p-7 shadow-card lg:ml-0 ${
                        left ? 'lg:mr-0' : ''
                      }`}
                    >
                      <span className="inline-block rounded-full bg-gold-50 px-3 py-1 text-xs font-bold uppercase tracking-widest text-gold-700">
                        {t.year}
                      </span>
                      <h3 className="mt-3 font-display text-xl font-bold text-ink-900">{t.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-slate-500">{t.desc}</p>
                    </div>
                  </div>
                </Reveal>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}

export default function About() {
  return (
    <>
      <PageHero
        eyebrow="About Us"
        title="A decade of trusted"
        highlight="care in Patna"
        desc="IMRI Shaheen Hospital began with one promise — world-class, affordable healthcare close to home. Today that promise is lived every day by our doctors, nurses and staff."
        crumb="About Us"
      />

      <section className="py-20 lg:py-28">
        <div className="container-x grid items-center gap-16 lg:grid-cols-2">
          <Reveal className="relative order-2 lg:order-1">
            <div className="relative">
              <div className="pointer-events-none absolute -left-4 -top-4 hidden h-full w-full rounded-3xl border border-gold-500/40 sm:block" aria-hidden />
              <div className="grid grid-cols-2 gap-4">
                <div className="group overflow-hidden rounded-3xl">
                  <img
                    src={galleryImages[0]?.src}
                    alt="IMRI Shaheen Hospital"
                    loading="lazy"
                    className="h-44 w-full rounded-3xl object-cover shadow-card transition-transform duration-700 group-hover:scale-110 sm:h-64 lg:h-80"
                  />
                </div>
                <div className="group mt-8 overflow-hidden rounded-3xl">
                  <img
                    src={galleryImages[1]?.src}
                    alt="Hospital facilities"
                    loading="lazy"
                    className="h-44 w-full rounded-3xl object-cover shadow-card transition-transform duration-700 group-hover:scale-110 sm:h-64 lg:h-80"
                  />
                </div>
              </div>
            </div>
            <div className="absolute -bottom-6 left-6 rounded-2xl bg-gradient-to-br from-gold-600 to-gold-400 px-6 py-4 text-ink-950 shadow-gold">
              <p className="font-display text-2xl font-extrabold">
                <CountUp end={4.9} decimals={1} />/5
              </p>
              <p className="text-xs font-bold text-ink-900/70">Google Rating · {hospital.reviews} reviews</p>
            </div>
          </Reveal>

          <Reveal className="order-1 lg:order-2" delay={0.1}>
            <SectionHeader
              align="left"
              eyebrow="Our Story"
              title="Built on trust, grown with"
              accent="love"
            />
            <p className="mt-6 text-lg leading-relaxed text-slate-600">
              Located in New Azimabad Colony, Patna, IMRI Shaheen Hospital has become one of the most trusted
              multi-speciality hospitals in the region. Patients describe it as a “second home” — a place where the
              treatment is world-class and the bills never cause worry.
            </p>
            <p className="mt-4 text-lg leading-relaxed text-slate-600">
              From advanced laparoscopic surgery and IVF to high-risk deliveries and endocrine care, our consultants
              combine deep experience with genuine empathy.
            </p>
            <ul className="mt-9 grid gap-3 sm:grid-cols-2">
              {facilities.slice(0, 6).map((f) => (
                <li key={f} className="flex items-center gap-2.5 text-sm font-semibold text-ink-900">
                  <span className="grid h-6 w-6 place-items-center rounded-full bg-gold-50">
                    <CheckCircle2 className="h-4 w-4 text-gold-600" />
                  </span>
                  {f}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <section className="grain relative overflow-hidden bg-ink-950 py-20 text-white lg:py-24">
        <div className="pointer-events-none absolute inset-0" aria-hidden>
          <div className="animate-blob absolute -left-32 top-0 h-96 w-96 rounded-full bg-brand-900/50 blur-3xl" />
          <div className="animate-blob-delay absolute -right-32 bottom-0 h-96 w-96 rounded-full bg-gold-600/15 blur-3xl" />
          <div className="bg-dots-dark absolute inset-0" />
        </div>
        <div className="container-x relative z-[2]">
          <SectionHeader
            eyebrow="Our Values"
            title="What drives us every"
            accent="single day"
            tone="dark"
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v, i) => (
              <Reveal key={v.title} delay={i * 0.07}>
                <GlowCard className="group h-full rounded-3xl gradient-border-dark p-7 backdrop-blur transition-all duration-300 hover:-translate-y-1.5">
                  <span className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-gold-600 to-gold-400 text-ink-950 shadow-gold transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110">
                    <Icon name={v.icon} className="h-6 w-6" />
                  </span>
                  <h3 className="mt-5 font-display text-lg font-bold text-white">{v.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/55">{v.desc}</p>
                </GlowCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <Timeline />

      <section className="bg-gradient-to-b from-white to-brand-50/60 py-20 lg:py-28">
        <div className="container-x">
          <SectionHeader
            eyebrow="Patient Stories"
            title="Loved by the people of"
            accent="Patna"
          />
          <Reveal className="mt-14" delay={0.1}>
            <TestimonialSlider />
          </Reveal>
        </div>
      </section>

      <CtaBanner />
    </>
  )
}
