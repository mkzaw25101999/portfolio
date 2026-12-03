import { useCallback, useRef, useState } from 'react'
import { profile } from './data/content'
import About from './components/About'
import Contact from './components/Contact'
import Education from './components/Education'
import Experience from './components/Experience'
import Footer from './components/Footer'
import Hero from './components/Hero'
import Nav from './components/Nav'
import Projects from './components/Projects'
import ResumeModal from './components/ResumeModal'
import { BackToTop, ScrollProgress, Toast } from './components/ScrollChrome'
import Skills from './components/Skills'

export default function App() {
  const [cvOpen, setCvOpen] = useState(false)
  const [toast, setToast] = useState('')
  const toastTimer = useRef()

  const showToast = useCallback((message) => {
    setToast(message)
    clearTimeout(toastTimer.current)
    toastTimer.current = setTimeout(() => setToast(''), 1800)
  }, [])

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      showToast('Email copied to clipboard')
    } catch {
      showToast(profile.email)
    }
  }

  const openCv = () => setCvOpen(true)

  return (
    <>
      <a
        href="#about"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[70] focus:rounded-md focus:bg-accent focus:px-3 focus:py-2 focus:text-accent-ink"
      >
        Skip to content
      </a>
      <ScrollProgress />
      <Nav />
      <main>
        <Hero onOpenCv={openCv} />
        <About />
        <Experience />
        <Projects />
        <Skills />
        <Education />
        <Contact onOpenCv={openCv} onCopyEmail={copyEmail} />
      </main>
      <Footer />
      <BackToTop />
      <Toast message={toast} />
      <ResumeModal open={cvOpen} onClose={() => setCvOpen(false)} />
    </>
  )
}
