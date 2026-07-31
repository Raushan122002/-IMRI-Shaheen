import { useRef } from 'react'

export default function GlowCard({ children, className = '' }) {
  const ref = useRef(null)

  const onMove = (e) => {
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    el.style.setProperty('--gx', `${e.clientX - rect.left}px`)
    el.style.setProperty('--gy', `${e.clientY - rect.top}px`)
  }

  return (
    <div ref={ref} onMouseMove={onMove} className={`glow-card ${className}`}>
      {children}
    </div>
  )
}
