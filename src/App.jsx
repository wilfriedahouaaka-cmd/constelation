import { useCallback, useRef } from 'react'
import { site } from './config.js'
import { startMusic, resetMusic } from './audio/journeyMusic.js'
import MusicToggle from './components/MusicToggle.jsx'
import StarfieldCanvas from './components/StarfieldCanvas.jsx'
import TitleStage from './components/TitleStage.jsx'
import JourneySection from './components/JourneySection.jsx'
import FinaleSection from './components/FinaleSection.jsx'
import useSmoothScroll from './hooks/useSmoothScroll.js'

/**
 * Racine de l'expérience.
 * Accueil, puis le long couloir de 25 paliers piloté au scroll.
 * « Entrer » démarre la musique et rejoint le premier palier.
 */
export default function App() {
  const lenisRef = useRef(null)
  useSmoothScroll(lenisRef)

  const handleEnter = useCallback(() => {
    const journey = document.querySelector('#journey')
    if (!journey) return

    startMusic()

    if (lenisRef.current) {
      lenisRef.current.scrollTo(journey, { duration: 2 })
      return
    }

    // Repli sans Lenis (prefers-reduced-motion) : saut direct, sans animation.
    journey.scrollIntoView({ behavior: 'auto' })
  }, [])

  const handleReplay = useCallback(() => {
    resetMusic()

    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { duration: 2.4 })
      return
    }

    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [])

  return (
    <>
      <a className="skip-link" href="#journey">
        Aller à la traversée
      </a>

      <StarfieldCanvas />

      <main>
        <section className="stage">
          <header className="stage__header">
            <span className="wordmark">{site.wordmark}</span>
          </header>

          <TitleStage onEnter={handleEnter} />

          <footer className="stage__footer" aria-hidden="true" />
        </section>

        <JourneySection />
        <FinaleSection onReplay={handleReplay} />
      </main>

      <MusicToggle />
    </>
  )
}
