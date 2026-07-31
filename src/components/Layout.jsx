import { useEffect } from 'react'
import { Outlet, useLocation, Link } from 'react-router-dom'
import { CalendarHeart, Send } from 'lucide-react'
import Navbar from './Navbar'
import Footer from './Footer'
import Preloader from './Preloader'
import BackToTop from './BackToTop'
import ScrollProgress from './ScrollProgress'
import { hospital } from '../data/site'

function ScrollToTop() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (hash) {
      const el = document.querySelector(hash)
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' })
        return
      }
    }
    window.scrollTo({ top: 0 })
  }, [pathname, hash])
  return null
}

export default function Layout() {
  return (
    <div className="flex min-h-screen flex-col">
      <ScrollToTop />
      <Preloader />
      <ScrollProgress />
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
      <BackToTop />

      <a
        href={hospital.whatsapp}
        target="_blank"
        rel="noreferrer"
        className="fixed bottom-6 right-6 z-40 grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-soft transition-transform hover:scale-110"
        aria-label="Chat on WhatsApp"
      >
        <Send className="h-7 w-7" />
      </a>
      <Link
        to="/contact"
        className="fixed bottom-24 right-6 z-40 hidden h-14 w-14 place-items-center rounded-full bg-gradient-to-br from-gold-600 to-gold-400 text-ink-950 shadow-gold transition-transform hover:scale-110 sm:grid"
        aria-label="Book appointment"
      >
        <CalendarHeart className="h-6 w-6" />
      </Link>
    </div>
  )
}
