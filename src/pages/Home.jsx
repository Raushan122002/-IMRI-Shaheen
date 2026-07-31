import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  ArrowRight,
  Award,
  BadgeCheck,
  CheckCircle2,
  ChevronDown,
  Phone,
  ShieldCheck,
  Sparkles,
  Star,
  Users,
} from 'lucide-react'
import Reveal from '../components/Reveal'
import Icon from '../components/Icon'
import CountUp from '../components/CountUp'
import SectionHeader from '../components/SectionHeader'
import Ornament from '../components/Ornament'
import GlowCard from '../components/GlowCard'
import Parallax from '../components/Parallax'
import CtaBanner from '../components/CtaBanner'
import TestimonialSlider from '../components/TestimonialSlider'
import Faq from '../components/Faq'
import Gallery from '../components/Gallery'
import { doctors, facilities, hospital, specialties, stats, values } from '../data/site'

const heroImages = [
  {
    src: 'https://images.unsplash.com/photo-1586773860418-d37222d8fce3?auto=format&fit=crop&w=1200&q=70',
    alt: 'IMRI Shaheen Hospital building',
  },
  {
    src: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=700&q=70',
    alt: 'Doctor consultation',
  },
]

function Hero() {
  return (
    <section className="grain relative overflow-hidden bg-ink-950 text-white">
      <div className="pointer-events-none absolute inset-0" aria-hidden>
        <div className="animate-blob absolute -left-40 top-10 h-[36rem] w-[36rem] rounded-full bg-brand-900/50 blur-3xl" />
        <div className="animate-blob-delay absolute -right-40 bottom-0 h-[32rem] w-[32rem] rounded-full bg-gold-600/15 blur-3xl" />
        <div className="bg-dots-dark absolute inset-0" />
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold-500/60 to-transparent" />
      </div>

      {/* vertical side label */}
      <div className="pointer-events-none absolute right-6 top-1/2 z-[1] hidden -translate-y-1/2 lg:block" aria-hidden>
        <span className="writing-vertical flex items-center gap-4 text-[10px] font-bold uppercase tracking-[0.45em] text-white/30">
          <span className="h-16 w-px bg-gradient-to-b from-transparent to-gold-500/60" />
          Open 24 Hours · All 7 Days
          <span className="h-16 w-px bg-gradient-to-t from-transparent to-gold-500/60" />
        </span>
      </div>

      <div className="container-x relative z-[2] grid items-center gap-16 py-20 lg:grid-cols-2 lg:py-28">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-3"
          >
            <span className="h-px w-10 bg-gold-500/70" aria-hidden />
            <span className="text-[11px] font-bold uppercase tracking-[0.3em] text-gold-300">
              Est. in Patna · Multi-Speciality
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.1 }}
            className="mt-7 font-display text-[2.6rem] font-extrabold leading-[1.04] tracking-tight sm:text-6xl lg:text-[4.4rem]"
          >
            Advanced Care.{' '}
            <em className="serif-accent text-gradient animate-gradient-x">Affordable Hearts.</em>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.2 }}
            className="mt-7 max-w-xl text-lg leading-relaxed text-white/65"
          >
            IMRI Shaheen Hospital is a multi-speciality hospital in New Azimabad Colony, Patna — trusted for
            laparoscopic surgery, gynaecology, IVF &amp; infertility care, and 24x7 emergency treatment.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.3 }}
            className="mt-10 flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-center"
          >
            <Link to="/contact" className="btn-shine btn-gold w-full sm:w-auto">
              Book Appointment <ArrowRight className="h-4 w-4" />
            </Link>
            <a href={hospital.phoneLink} className="btn-outline w-full sm:w-auto">
              <Phone className="h-4 w-4" /> {hospital.phone}
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.9, delay: 0.45 }}
            className="mt-12 flex flex-wrap items-center gap-x-6 gap-y-4"
          >
            <div className="flex items-center gap-3">
              <div className="flex -space-x-2">
                {['KZ', 'YS', 'EC'].map((ini) => (
                  <span
                    key={ini}
                    className="grid h-10 w-10 place-items-center rounded-full bg-gradient-to-br from-brand-600 to-brand-800 font-display text-xs font-bold text-white ring-2 ring-ink-950"
                  >
                    {ini}
                  </span>
                ))}
              </div>
              <div>
                <p className="flex items-center gap-1 text-sm font-bold text-white">
                  <Star className="h-4 w-4 fill-gold-400 text-gold-400" /> {hospital.rating}/5
                </p>
                <p className="text-xs text-white/50">{hospital.reviews} patient reviews</p>
              </div>
            </div>
            <span className="hidden h-10 w-px bg-white/10 sm:block" aria-hidden />
            <div>
              <p className="font-display text-sm font-bold text-white">
                <CountUp end={10} suffix="+" />
              </p>
              <p className="text-xs text-white/50">Years of care</p>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.25 }}
          className="relative"
        >
          <Parallax speed={60}>
            <div className="relative">
              {/* gold offset frame */}
              <div className="pointer-events-none absolute -right-4 -top-4 hidden h-full w-full rounded-[2.5rem] border border-gold-500/40 sm:block" aria-hidden />

              <div className="grid gap-5 sm:grid-cols-2">
                <div className="group relative overflow-hidden rounded-[2rem]">
                  <img
                    src={heroImages[0].src}
                    alt={heroImages[0].alt}
                    loading="eager"
                    className="h-80 w-full rounded-[2rem] object-cover shadow-soft transition-transform duration-700 group-hover:scale-105 sm:h-[28rem]"
                  />
                  <span className="absolute inset-0 rounded-[2rem] bg-gradient-to-t from-ink-950/40 to-transparent" aria-hidden />
                </div>
                <div className="hidden flex-col gap-5 sm:flex">
                  <div className="group relative overflow-hidden rounded-[2rem]">
                    <img
                      src={heroImages[1].src}
                      alt={heroImages[1].alt}
                      loading="lazy"
                      className="h-[17rem] w-full rounded-[2rem] object-cover shadow-soft transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div className="animate-gradient-x relative flex flex-1 flex-col justify-center overflow-hidden rounded-[2rem] bg-gradient-to-br from-gold-600 via-gold-500 to-gold-400 p-6 text-ink-950 shadow-gold">
                    <div className="pointer-events-none absolute -right-8 -top-8 h-28 w-28 rounded-full bg-white/20 blur-xl" aria-hidden />
                    <div className="flex items-center gap-3">
                      <Award className="h-8 w-8" />
                      <p className="font-display text-5xl font-extrabold tracking-tight">24x7</p>
                    </div>
                    <p className="mt-2 text-sm font-bold text-ink-900/80">
                      Emergency &amp; Critical Care, any hour of any day
                    </p>
                  </div>
                </div>
              </div>

              {/* floating glass cards */}
              <div className="absolute -left-5 top-12 hidden animate-float rounded-2xl glass p-4 shadow-soft sm:block">
                <div className="flex items-center gap-3">
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-gold-500/20">
                    <Users className="h-6 w-6 text-gold-300" />
                  </span>
                  <div>
                    <p className="font-display text-xl font-extrabold text-white">
                      <CountUp end={25000} />+
                    </p>
                    <p className="text-xs font-medium text-white/55">Patients treated</p>
                  </div>
                </div>
              </div>

              <div className="absolute -bottom-5 right-4 hidden animate-float rounded-2xl glass p-4 shadow-soft [animation-delay:1.5s] sm:block">
                <div className="flex items-center gap-3">
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-brand-500/25">
                    <ShieldCheck className="h-6 w-6 text-brand-300" />
                  </span>
                  <div>
                    <p className="font-display text-xl font-extrabold text-white">
                      <CountUp end={4.9} decimals={1} /> ★
                    </p>
                    <p className="text-xs font-medium text-white/55">Google rating</p>
                  </div>
                </div>
              </div>
            </div>
          </Parallax>
        </motion.div>
      </div>

      {/* stats strip */}
      <div className="relative z-[2] border-t border-white/10">
        <div className="container-x grid grid-cols-2 gap-y-10 py-12 lg:grid-cols-4">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: i * 0.08 }}
              className="relative text-center lg:text-left"
            >
              {i > 0 && <span className="absolute -left-6 top-1/2 hidden h-12 w-px -translate-y-1/2 bg-white/10 lg:block" aria-hidden />}
              <p className="font-display text-4xl font-extrabold tracking-tight text-gold-400 sm:text-5xl">
                {i === 0 && <CountUp end={10} suffix="+" />}
                {i === 1 && <CountUp end={25000} suffix="+" />}
                {i === 2 && <CountUp end={4.9} suffix="★" decimals={1} />}
                {i === 3 && '24x7'}
              </p>
              <p className="mt-2 text-[11px] font-bold uppercase tracking-[0.25em] text-white/45">{s.label}</p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* scroll cue */}
      <div className="pointer-events-none absolute bottom-6 left-1/2 z-[2] hidden -translate-x-1/2 flex-col items-center gap-2 lg:flex" aria-hidden>
        <span className="text-[9px] font-bold uppercase tracking-[0.4em] text-white/30">Scroll</span>
        <motion.span
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ChevronDown className="h-5 w-5 text-gold-400" />
        </motion.span>
      </div>
    </section>
  )
}

function MarqueeStrip() {
  const items = [...facilities, ...facilities]
  return (
    <div className="border-b border-gold-100 bg-cream-100 py-6">
      <div className="mask-fade-x overflow-hidden">
        <div className="animate-marquee flex w-max items-center gap-12">
          {items.map((f, i) => (
            <span key={`${f}-${i}`} className="flex items-center gap-3 whitespace-nowrap">
              <Sparkles className="h-4 w-4 text-gold-500" />
              <span className="font-display text-lg font-medium text-ink-800/80">{f}</span>
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}

function Specialties() {
  return (
    <section className="relative overflow-hidden py-20 lg:py-28">
      <div className="pointer-events-none absolute right-0 top-40 h-96 w-96 rounded-full bg-gold-100/60 blur-3xl" aria-hidden />
      <div className="container-x relative">
        <SectionHeader
          eyebrow="What We Treat"
          title="Specialities that"
          accent="matter to families"
          desc="A complete multi-speciality hospital — from advanced surgery to everyday health, under one roof."
        />
        <Ornament tone="dark" />

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {specialties.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.06}>
              <GlowCard className="card-hover group relative h-full overflow-hidden rounded-3xl gradient-border bg-white p-8 shadow-card">
                <span className="absolute right-7 top-7 font-display text-4xl font-extrabold text-cream-200 transition-colors duration-500 group-hover:text-gold-200" aria-hidden>
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span className="grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-brand-700 to-brand-900 text-gold-200 shadow-soft transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110">
                  <Icon name={s.icon} className="h-7 w-7" />
                </span>
                <h3 className="mt-6 text-2xl font-extrabold text-ink-900">{s.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-500">{s.desc}</p>
                <ul className="mt-5 space-y-2">
                  {s.points.map((p) => (
                    <li key={p} className="flex items-center gap-2 text-sm font-medium text-slate-600">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-gold-500" /> {p}
                    </li>
                  ))}
                </ul>
                <Link
                  to={`/services#${s.id}`}
                  className="mt-6 inline-flex items-center gap-1.5 text-sm font-bold text-brand-700 transition-colors hover:text-gold-600"
                >
                  Learn more <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </GlowCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function WhyUs() {
  return (
    <section className="grain relative overflow-hidden bg-ink-950 py-20 text-white lg:py-28">
      <div className="pointer-events-none absolute inset-0" aria-hidden>
        <div className="animate-blob absolute -left-32 top-0 h-96 w-96 rounded-full bg-brand-900/60 blur-3xl" />
        <div className="animate-blob-delay absolute -right-32 bottom-0 h-96 w-96 rounded-full bg-gold-600/15 blur-3xl" />
        <div className="bg-dots-dark absolute inset-0" />
      </div>

      <div className="container-x relative z-[2] grid items-center gap-16 lg:grid-cols-2">
        <Reveal>
          <SectionHeader
            align="left"
            eyebrow="Why IMRI Shaheen"
            title="More than a hospital — a"
            accent="second home"
            tone="dark"
            desc="For over a decade, families across Patna have trusted us for treatment that is both world-class and honestly priced. Our patients call us their second home — and we intend to keep it that way."
          />
          <div className="mt-10 grid gap-5 sm:grid-cols-2">
            {values.map((v) => (
              <GlowCard
                key={v.title}
                className="group rounded-3xl gradient-border-dark p-6 backdrop-blur transition-all duration-300 hover:-translate-y-1"
              >
                <span className="grid h-11 w-11 place-items-center rounded-2xl bg-gold-500/15 text-gold-300 transition-transform duration-500 group-hover:scale-110">
                  <Icon name={v.icon} className="h-6 w-6" />
                </span>
                <h3 className="mt-4 font-display text-lg font-bold text-white">{v.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/55">{v.desc}</p>
              </GlowCard>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.15}>
          <Parallax speed={70}>
            <div className="relative">
              <div className="pointer-events-none absolute -left-4 -top-4 hidden h-full w-full rounded-[2.5rem] border border-gold-500/40 sm:block" aria-hidden />
              <div className="group relative overflow-hidden rounded-[2.5rem]">
                <img
                  src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=1000&q=70"
                  alt="Modern hospital facility"
                  loading="lazy"
                  className="h-80 w-full rounded-[2.5rem] object-cover shadow-soft transition-transform duration-700 group-hover:scale-105 sm:h-[32rem]"
                />
                <span className="absolute inset-0 rounded-[2.5rem] bg-gradient-to-t from-ink-950/50 to-transparent" aria-hidden />
              </div>
              <div className="absolute -bottom-7 -left-4 flex items-center gap-4 rounded-3xl glass p-6 shadow-soft lg:-left-10">
                <span className="grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-gold-600 to-gold-400 text-ink-950 shadow-gold">
                  <BadgeCheck className="h-7 w-7" />
                </span>
                <div>
                  <p className="font-display text-3xl font-extrabold text-white">
                    <CountUp end={100} suffix="%" />
                  </p>
                  <p className="text-sm font-semibold text-white/70">Hygiene &amp; sanitation focus</p>
                </div>
              </div>
            </div>
          </Parallax>
        </Reveal>
      </div>
    </section>
  )
}

function DoctorsPreview() {
  return (
    <section className="bg-gradient-to-b from-cream-50 to-white py-20 lg:py-28">
      <div className="container-x">
        <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeader
            align="left"
            eyebrow="Meet the Team"
            title="Doctors who treat you like"
            accent="family"
          />
          <Reveal delay={0.1}>
            <Link to="/doctors" className="btn-shine btn-primary">
              View All Doctors <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {doctors.map((d, i) => (
            <Reveal key={d.name} delay={i * 0.06}>
              <GlowCard className="card-hover group h-full overflow-hidden rounded-3xl gradient-border bg-white shadow-card">
                <div className="relative flex h-44 items-center justify-center overflow-hidden bg-ink-950">
                  <div className="bg-dots-dark absolute inset-0 opacity-60" aria-hidden />
                  <span className="absolute -left-6 -top-6 h-24 w-24 rounded-full bg-brand-800/60 blur-2xl transition-all duration-500 group-hover:scale-150" aria-hidden />
                  <span className="absolute -bottom-6 -right-6 h-24 w-24 rounded-full bg-gold-600/40 blur-2xl transition-all duration-500 group-hover:scale-150" aria-hidden />
                  <span className="relative grid h-24 w-24 place-items-center rounded-full bg-white/10 font-display text-3xl font-extrabold text-gold-200 ring-4 ring-gold-500/20 backdrop-blur transition-transform duration-500 group-hover:scale-110">
                    {d.initials}
                  </span>
                </div>
                <div className="p-6">
                  <h3 className="font-display text-xl font-bold text-ink-900">{d.name}</h3>
                  <p className="mt-1 text-[11px] font-bold uppercase tracking-widest text-gold-600">{d.role}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {d.tags.map((t) => (
                      <span key={t} className="rounded-full bg-brand-50 px-3 py-1 text-[11px] font-semibold text-brand-800">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </GlowCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function GallerySection() {
  return (
    <section className="py-20 lg:py-28">
      <div className="container-x">
        <SectionHeader
          eyebrow="A Glimpse Inside"
          title="Our hospital, at a"
          accent="glance"
          desc="Clean facilities, caring staff and a healing environment."
        />
        <div className="mt-12">
          <Gallery />
        </div>
      </div>
    </section>
  )
}

function TestimonialsSection() {
  return (
    <section className="grain relative overflow-hidden bg-gradient-to-b from-brand-50/80 to-cream-50 py-20 lg:py-28">
      <div className="pointer-events-none absolute -left-24 top-24 h-80 w-80 rounded-full bg-gold-100/70 blur-3xl" aria-hidden />
      <div className="container-x relative">
        <SectionHeader
          eyebrow="Patient Stories"
          title="Loved by the people of"
          accent="Patna"
          desc="Real reviews from the families who trust us with their health."
        />
        <Reveal className="mt-14" delay={0.1}>
          <TestimonialSlider />
        </Reveal>
      </div>
    </section>
  )
}

function Facilities() {
  return (
    <section className="py-20 lg:py-24">
      <div className="container-x">
        <SectionHeader
          eyebrow="Facilities"
          title="Everything under one"
          accent="roof"
        />
        <div className="mt-12 flex flex-wrap justify-center gap-4">
          {facilities.map((f, i) => (
            <Reveal key={f} delay={i * 0.04}>
              <span className="inline-flex items-center gap-2 rounded-full gradient-border bg-white px-6 py-3 text-sm font-bold text-ink-900 transition-all duration-300 hover:-translate-y-1 hover:shadow-card">
                <CheckCircle2 className="h-4 w-4 text-gold-500" /> {f}
              </span>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export default function Home() {
  return (
    <>
      <Hero />
      <MarqueeStrip />
      <Specialties />
      <WhyUs />
      <DoctorsPreview />
      <GallerySection />
      <TestimonialsSection />
      <Facilities />
      <Faq />
      <CtaBanner />
    </>
  )
}
