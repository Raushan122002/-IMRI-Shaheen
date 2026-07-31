import { motion, AnimatePresence } from 'framer-motion'
import { HeartPulse } from 'lucide-react'
import { useEffect, useState } from 'react'

export default function Preloader() {
  const [gone, setGone] = useState(false)
  const [done, setDone] = useState(false)

  useEffect(() => {
    const t = setTimeout(() => setDone(true), 1400)
    const t2 = setTimeout(() => setGone(true), 2100)
    return () => {
      clearTimeout(t)
      clearTimeout(t2)
    }
  }, [])

  return (
    <AnimatePresence>
      {!gone && (
        <motion.div
          className="fixed inset-0 z-[100] grid place-items-center bg-ink-950"
          exit={{ opacity: 0, transition: { duration: 0.7, ease: 'easeInOut' } }}
        >
          <div className="pointer-events-none absolute -left-32 top-10 h-96 w-96 rounded-full bg-brand-600/25 blur-3xl" aria-hidden />
          <div className="pointer-events-none absolute -right-32 bottom-10 h-96 w-96 rounded-full bg-gold-500/15 blur-3xl" aria-hidden />
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="relative flex flex-col items-center"
          >
            <motion.span
              className="relative grid h-20 w-20 place-items-center rounded-[1.6rem] bg-gradient-to-br from-brand-800 to-brand-950 text-gold-300 shadow-gold ring-1 ring-gold-500/40"
              animate={done ? { scale: 1.08 } : { scale: 1 }}
              transition={{ duration: 0.5 }}
            >
              <HeartPulse className="h-10 w-10" />
              <motion.span
                className="absolute inset-0 rounded-[1.6rem] border-2 border-gold-400"
                animate={{ opacity: [0.8, 0], scale: [1, 1.35] }}
                transition={{ duration: 1.4, repeat: Infinity, ease: 'easeOut' }}
              />
            </motion.span>
            <h1 className="mt-6 font-display text-3xl font-extrabold tracking-tight text-white">
              IMRI Shaheen<span className="text-gold-400"> Hospital</span>
            </h1>
            <p className="mt-2 text-[10px] font-bold uppercase tracking-[0.35em] text-white/40">
              Advanced Care · Affordable Hearts
            </p>
            <div className="mt-8 h-1 w-44 overflow-hidden rounded-full bg-white/10">
              <motion.div
                className="h-full rounded-full bg-gradient-to-r from-gold-600 to-gold-300"
                initial={{ width: '0%' }}
                animate={{ width: '100%' }}
                transition={{ duration: 1.4, ease: 'easeInOut' }}
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
