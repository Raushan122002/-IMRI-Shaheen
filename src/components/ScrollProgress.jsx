import { useLocation } from 'react-router-dom'
import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { HeartPulse } from 'lucide-react'

export default function ScrollProgress() {
  const [width, setWidth] = useState(0)
  const { pathname } = useLocation()

  useEffect(() => {
    setWidth(0)
    const onScroll = () => {
      const h = document.documentElement
      const max = h.scrollHeight - h.clientHeight
      setWidth(max > 0 ? (h.scrollTop / max) * 100 : 0)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [pathname])

  return (
    <motion.div
      className="fixed inset-x-0 top-0 z-[60] h-1 origin-left bg-gradient-to-r from-gold-600 via-gold-400 to-brand-500"
      style={{ width: `${width}%` }}
      aria-hidden
    />
  )
}

export function LogoBadge() {
  return (
    <span className="grid h-11 w-11 place-items-center rounded-2xl bg-gradient-to-br from-brand-500 to-brand-700 text-white shadow-glow">
      <HeartPulse className="h-6 w-6" />
    </span>
  )
}
