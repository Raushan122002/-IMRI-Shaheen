import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronLeft, ChevronRight, Expand } from 'lucide-react'
import Reveal from './Reveal'
import { galleryImages } from '../data/site'

export default function Gallery() {
  const [lightbox, setLightbox] = useState(null)

  return (
    <>
      <div className="grid gap-5 sm:grid-cols-3">
        {galleryImages.map((img, i) => (
          <Reveal key={img.src} delay={i * 0.08}>
            <button
              onClick={() => setLightbox(i)}
              className="group relative block h-64 w-full overflow-hidden rounded-3xl shadow-card focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 sm:h-80"
            >
              <img
                src={img.src}
                alt={img.label}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <span className="absolute inset-0 bg-gradient-to-t from-ink-950/80 via-ink-950/10 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" aria-hidden />
              <span className="absolute inset-x-0 bottom-0 flex items-center justify-between p-5 opacity-0 transition-all duration-500 group-hover:opacity-100">
                <span className="font-display font-bold text-white">{img.label}</span>
                <span className="grid h-10 w-10 place-items-center rounded-full bg-white/20 text-white backdrop-blur">
                  <Expand className="h-5 w-5" />
                </span>
              </span>
            </button>
          </Reveal>
        ))}
      </div>

      <AnimatePresence>
        {lightbox !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[90] flex items-center justify-center bg-ink-950/90 p-6 backdrop-blur-sm"
            onClick={() => setLightbox(null)}
          >
            <button
              className="absolute right-6 top-6 grid h-12 w-12 place-items-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
              onClick={() => setLightbox(null)}
              aria-label="Close"
            >
              ✕
            </button>
            <motion.img
              key={lightbox}
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.92 }}
              src={galleryImages[lightbox].src}
              alt={galleryImages[lightbox].label}
              className="max-h-[85vh] max-w-full rounded-2xl object-contain shadow-soft"
            />
            <div className="absolute bottom-8 flex w-full items-center justify-center gap-4 px-6">
              <button
                onClick={(e) => {
                  e.stopPropagation()
                  setLightbox((lightbox - 1 + galleryImages.length) % galleryImages.length)
                }}
                className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-white/10 text-white backdrop-blur transition-colors hover:bg-white/25"
                aria-label="Previous image"
              >
                <ChevronLeft className="h-6 w-6" />
              </button>
              <p className="hidden max-w-[40vw] truncate text-center font-display font-semibold text-white sm:block">
                {galleryImages[lightbox].label}
              </p>
              <button
                onClick={(e) => {
                  e.stopPropagation()
                  setLightbox((lightbox + 1) % galleryImages.length)
                }}
                className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-white/10 text-white backdrop-blur transition-colors hover:bg-white/25"
                aria-label="Next image"
              >
                <ChevronRight className="h-6 w-6" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
