import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { faqs } from '../data/site'
import Reveal from './Reveal'
import SectionHeader from './SectionHeader'

export default function Faq() {
  const [open, setOpen] = useState(0)
  return (
    <section className="py-20 lg:py-28">
      <div className="container-x grid gap-12 lg:grid-cols-5">
        <Reveal className="lg:col-span-2">
          <SectionHeader
            align="left"
            eyebrow="Have Questions?"
            title="Frequently asked"
            accent="questions"
            desc="Everything you need to know about visiting IMRI Shaheen Hospital. Still unsure? Just call us."
          />
        </Reveal>
        <div className="space-y-4 lg:col-span-3">
          {faqs.map((f, i) => (
            <Reveal key={f.q} delay={i * 0.05}>
              <div
                className={`overflow-hidden rounded-2xl border transition-colors ${
                  open === i ? 'border-gold-300 bg-gold-50/40' : 'border-cream-200 bg-white'
                }`}
              >
                <button
                  onClick={() => setOpen(open === i ? -1 : i)}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                >
                  <span className="font-display text-lg font-bold text-ink-900">{f.q}</span>
                  <span
                    className={`grid h-8 w-8 shrink-0 place-items-center rounded-full transition-all ${
                      open === i ? 'rotate-180 bg-gold-500 text-ink-950' : 'bg-cream-100 text-gold-600'
                    }`}
                  >
                    <ChevronDown className="h-4 w-4" />
                  </span>
                </button>
                <div className={`grid transition-all duration-300 ${open === i ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
                  <div className="overflow-hidden">
                    <p className="px-6 pb-5 text-sm leading-relaxed text-slate-600">{f.a}</p>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
