import { Routes, Route, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import { AnimatePresence } from 'framer-motion'
import Layout from './components/Layout'
import PageTransition from './components/PageTransition'
import Home from './pages/Home'
import About from './pages/About'
import Services from './pages/Services'
import Doctors from './pages/Doctors'
import Contact from './pages/Contact'

function Title() {
  const location = useLocation()
  useEffect(() => {
    const map = {
      '/': 'IMRI Shaheen Hospital | Multi-Speciality Care in Patna',
      '/about': 'About Us | IMRI Shaheen Hospital, Patna',
      '/services': 'Services | IMRI Shaheen Hospital, Patna',
      '/doctors': 'Doctors | IMRI Shaheen Hospital, Patna',
      '/contact': 'Contact & Appointments | IMRI Shaheen Hospital, Patna',
    }
    document.title = map[location.pathname] || 'IMRI Shaheen Hospital'
  }, [location.pathname])
  return null
}

const pages = [
  { path: '/', el: <Home /> },
  { path: '/about', el: <About /> },
  { path: '/services', el: <Services /> },
  { path: '/doctors', el: <Doctors /> },
  { path: '/contact', el: <Contact /> },
  { path: '*', el: <Home /> },
]

export default function App() {
  const location = useLocation()
  return (
    <>
      <Title />
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route element={<Layout />}>
            {pages.map((p) => (
              <Route key={p.path} path={p.path} element={<PageTransition>{p.el}</PageTransition>} />
            ))}
          </Route>
        </Routes>
      </AnimatePresence>
    </>
  )
}
