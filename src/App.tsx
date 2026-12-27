import { bind } from "cuelume"
import { useEffect } from "react"
import { BrowserRouter, Navigate, Route, Routes, useLocation } from "react-router-dom"
import Background from './components/Background'
import Contact from './components/Contact'
import Footer from './components/Footer'
import Hero from './components/Hero'
import Navbar from './components/Navbar'
import Privacy from './components/Privacy'
import Projects from './components/Projects'
import Skills from './components/Skills'
import Timeline from './components/Timeline'
import { LanguageProvider } from './context/LanguageContext'
import { useSectionTracking } from './hooks/useAnalytics'
import useTheme from './hooks/useTheme'

bind()

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return null
}

function Home({ dark, onToggle }: { dark: boolean; onToggle: () => void }) {
  useSectionTracking(['home', 'skills', 'timeline', 'projects', 'contact'])

  return (
    <div className="relative min-h-svh">
      <Background />
      <Navbar dark={dark} onToggle={onToggle} />
      <main>
        <Hero />
        <Skills />
        <Timeline />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}

function PrivacyPage({ dark, onToggle }: { dark: boolean; onToggle: () => void }) {
  return (
    <div className="relative min-h-svh">
      <Background />
      <Privacy dark={dark} onToggle={onToggle} />
      <Footer />
    </div>
  )
}

export default function App() {
  const { dark, toggle } = useTheme()

  return (
    <BrowserRouter>
      <LanguageProvider>
        <ScrollToTop />
        <Routes>
          <Route path="/" element={<Home dark={dark} onToggle={toggle} />} />
          <Route path="/privacy" element={<PrivacyPage dark={dark} onToggle={toggle} />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </LanguageProvider>
    </BrowserRouter>
  )
}
