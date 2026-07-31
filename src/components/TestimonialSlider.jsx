import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronLeft, ChevronRight, Quote, Star } from 'lucide-react'
import { testimonials } from '../data/site'

export default function TestimonialSlider() {
  const [index, setIndex] = useState(0)
  const [dir, setDir] = useState(1)

  const go = (d) => {
    setDir(d)
    setIndex((i) => (i + d + testimonials.length) % testimonials.length)
  }

  useEffect(() => {
    const t = setInterval(() => go(1), 6000)
    return () => clearInterval(t)
  }, [])

  const t = testimonials[index]

  return (
    <div className="relative mx-auto max-w-3xl">
      <div className="relative min-h-[20rem] overflow-hidden rounded-[2rem] gradient-border bg-white p-8 shadow-card sm:p-12">
        <div className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-gold-100/60 blur-3xl" aria-hidden />
        <span className="absolute right-8 top-8 font-display text-8xl font-extrabold leading-none text-cream-100" aria-hidden>
          “
        </span>
        <AnimatePresence mode="wait" custom={dir}>
          <motion.figure
            key={index}
            custom={dir}
            initial={{ opacity: 0, x: dir * 60 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: dir * -60 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex h-full flex-col"
          >
            <div className="flex items-center justify-between">
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-gold-500/15 to-gold-300/15">
                <Quote className="h-6 w-6 text-gold-600" />
              </span>
              <span className="flex items-center gap-1">
                {Array.from({ length: 5 }).map((_, s) => (
                  <Star key={s} className="h-4 w-4 fill-gold-400 text-gold-400" />
                ))}
              </span>
            </div>
            <blockquote className="mt-7 flex-1 font-display text-lg font-medium leading-relaxed text-ink-900 sm:text-2xl">
              “{t.quote}”
            </blockquote>
            <figcaption className="mt-8 border-t border-cream-100 pt-6">
              <p className="font-display text-lg font-bold text-ink-900">{t.name}</p>
              <p className="mt-1 text-[11px] font-bold uppercase tracking-widest text-gold-600">{t.role}</p>
            </figcaption>
          </motion.figure>
        </AnimatePresence>
      </div>

      <div className="mt-8 flex items-center justify-center gap-4">
        <button
          onClick={() => go(-1)}
          className="grid h-11 w-11 place-items-center rounded-full border border-cream-200 bg-white text-ink-900 transition-all hover:border-gold-500 hover:bg-gold-500 hover:text-ink-950"
          aria-label="Previous testimonial"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
        <div className="flex items-center gap-2">
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => {
                setDir(i > index ? 1 : -1)
                setIndex(i)
              }}
              className={`h-2.5 rounded-full transition-all duration-300 ${
                i === index ? 'w-8 bg-gradient-to-r from-gold-600 to-gold-400' : 'w-2.5 bg-cream-200 hover:bg-gold-300'
              }`}
              aria-label={`Go to testimonial ${i + 1}`}
            />
          ))}
        </div>
        <button
          onClick={() => go(1)}
          className="grid h-11 w-11 place-items-center rounded-full border border-cream-200 bg-white text-ink-900 transition-all hover:border-gold-500 hover:bg-gold-500 hover:text-ink-950"
          aria-label="Next testimonial"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>
    </div>
  )
}
