import { useState } from 'react'
import { CheckCircle2, Clock, Mail, MapPin, Phone, Send } from 'lucide-react'
import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'
import { hospital } from '../data/site'

const contactCards = [
  {
    icon: Phone,
    title: 'Call Us',
    lines: [hospital.phone],
    href: hospital.phoneLink,
    note: '24x7 Emergency & OPD',
  },
  {
    icon: MapPin,
    title: 'Visit Us',
    lines: ['Shaheen House Street, New Azimabad Colony,', 'Sandalpur, Patna, Bihar 800006'],
  },
  {
    icon: Clock,
    title: 'Timings',
    lines: ['Open 24 Hours', 'All 7 Days'],
    note: 'Including weekends & holidays',
  },
  {
    icon: Mail,
    title: 'Email',
    lines: [hospital.email],
    href: `mailto:${hospital.email}`,
  },
]

export default function Contact() {
  const [form, setForm] = useState({ name: '', phone: '', service: 'General Consultation', date: '', message: '' })
  const [sent, setSent] = useState(false)

  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const submit = (e) => {
    e.preventDefault()
    const text = encodeURIComponent(
      `Hello IMRI Shaheen Hospital!%0A%0AName: ${form.name}%0APhone: ${form.phone}%0AService: ${form.service}%0ADate: ${form.date || 'Flexible'}%0AMessage: ${form.message}`,
    )
    window.open(`${hospital.whatsapp}?text=${text}`, '_blank')
    setSent(true)
  }

  return (
    <>
      <PageHero
        eyebrow="Contact Us"
        title="Book your visit,"
        highlight="we're ready"
        desc="Walk in, call us, or send an appointment request — our team responds quickly and takes your health seriously."
        crumb="Contact"
      />

      <section className="py-20 lg:py-28">
        <div className="container-x">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {contactCards.map((c, i) => (
              <Reveal key={c.title} delay={i * 0.06}>
                <div className="card-hover h-full rounded-3xl gradient-border bg-white p-7 shadow-card">
                  <span className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-brand-500 to-brand-700 text-white shadow-glow">
                    <c.icon className="h-6 w-6" />
                  </span>
                  <h3 className="mt-5 font-display text-lg font-bold text-ink-900">{c.title}</h3>
                  {c.lines.map((l) =>
                    c.href ? (
                      <a
                        key={l}
                        href={c.href}
                        className="mt-1 block text-sm font-semibold text-gold-700 hover:underline"
                      >
                        {l}
                      </a>
                    ) : (
                      <p key={l} className="mt-1 text-sm text-slate-600">
                        {l}
                      </p>
                    ),
                  )}
                  {c.note && <p className="mt-2 text-xs font-semibold uppercase tracking-wide text-gold-600">{c.note}</p>}
                </div>
              </Reveal>
            ))}
          </div>

          <div className="mt-16 grid gap-10 lg:grid-cols-2">
            <Reveal>
              <div className="h-full rounded-[2rem] gradient-border bg-white p-8 shadow-card lg:p-10">
                <span className="eyebrow">Appointment Request</span>
                <h2 className="mt-4 font-display text-3xl font-extrabold text-ink-900 lg:text-4xl">
                  Send us a <em className="serif-accent text-gradient-teal">request</em>
                </h2>
                <p className="mt-3 text-slate-500">
                  Fill the form and we’ll confirm your appointment on WhatsApp or by phone shortly.
                </p>

                {sent ? (
                  <div className="mt-8 rounded-2xl bg-gold-50 p-8 text-center">
                    <CheckCircle2 className="mx-auto h-12 w-12 text-gold-600" />
                    <h3 className="mt-4 font-display text-xl font-bold text-ink-900">Almost done!</h3>
                    <p className="mt-2 text-sm text-slate-600">
                      WhatsApp should have opened with your request. If not, call us on{' '}
                      <a href={hospital.phoneLink} className="font-semibold text-gold-700">
                        {hospital.phone}
                      </a>
                      .
                    </p>
                    <button
                      onClick={() => setSent(false)}
                      className="btn-gold"
                    >
                      Send Another Request
                    </button>
                  </div>
                ) : (
                  <form onSubmit={submit} className="mt-8 space-y-5">
                    <div className="grid gap-5 sm:grid-cols-2">
                      <div>
                        <label className="mb-1.5 block text-sm font-semibold text-ink-900">Full Name</label>
                        <input
                          required
                          name="name"
                          value={form.name}
                          onChange={update}
                          placeholder="Your name"
                          className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-ink-900 outline-none transition-colors focus:border-gold-500 focus:bg-white"
                        />
                      </div>
                      <div>
                        <label className="mb-1.5 block text-sm font-semibold text-ink-900">Phone Number</label>
                        <input
                          required
                          name="phone"
                          value={form.phone}
                          onChange={update}
                          placeholder="+91 XXXXX XXXXX"
                          className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-ink-900 outline-none transition-colors focus:border-gold-500 focus:bg-white"
                        />
                      </div>
                    </div>
                    <div className="grid gap-5 sm:grid-cols-2">
                      <div>
                        <label className="mb-1.5 block text-sm font-semibold text-ink-900">Service Needed</label>
                        <select
                          name="service"
                          value={form.service}
                          onChange={update}
                          className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-ink-900 outline-none transition-colors focus:border-gold-500 focus:bg-white"
                        >
                          <option>General Consultation</option>
                          <option>Laparoscopic Surgery</option>
                          <option>IVF / Infertility</option>
                          <option>Gynaecology</option>
                          <option>Obstetrics / Delivery</option>
                          <option>Endocrine / Diabetes</option>
                          <option>Emergency</option>
                        </select>
                      </div>
                      <div>
                        <label className="mb-1.5 block text-sm font-semibold text-ink-900">Preferred Date</label>
                        <input
                          type="date"
                          name="date"
                          value={form.date}
                          onChange={update}
                          className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-ink-900 outline-none transition-colors focus:border-gold-500 focus:bg-white"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="mb-1.5 block text-sm font-semibold text-ink-900">Message</label>
                      <textarea
                        name="message"
                        value={form.message}
                        onChange={update}
                        rows={4}
                        placeholder="Briefly describe your concern..."
                        className="w-full resize-none rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-ink-900 outline-none transition-colors focus:border-gold-500 focus:bg-white"
                      />
                    </div>
                    <button type="submit" className="btn-shine btn-gold w-full">
                      <Send className="h-4 w-4" /> Send via WhatsApp
                    </button>
                  </form>
                )}
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="flex h-full flex-col overflow-hidden rounded-[2rem] gradient-border bg-white shadow-card">
                <div className="flex-1">
                  <iframe
                    title="IMRI Shaheen Hospital location"
                    src={hospital.mapEmbed}
                    className="h-[22rem] w-full border-0 lg:h-full lg:min-h-[26rem]"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    allowFullScreen
                  />
                </div>
                <div className="flex flex-col justify-between gap-4 p-8 sm:flex-row sm:items-center">
                  <div>
                    <h3 className="font-display text-lg font-bold text-ink-900">Find us easily</h3>
                    <p className="mt-1 text-sm text-slate-500">
                      Near Gulzarbagh railway station · New Azimabad Colony, Patna
                    </p>
                  </div>
                  <a
                    href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(hospital.mapQuery)}`}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-shine btn-gold shrink-0"
                  >
                    Get Directions
                  </a>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  )
}
