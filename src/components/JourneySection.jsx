import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { site } from '../config.js'
import { setMusicChapter } from '../audio/journeyMusic.js'
import JourneyChapter from './JourneyChapter.jsx'
import JourneyLines from './JourneyLines.jsx'
import JourneyStars from './JourneyStars.jsx'

gsap.registerPlugin(ScrollTrigger)

const TOTAL = site.chapters

function pad(value) {
  return String(value).padStart(2, '0')
}

/**
 * Section de 25 paliers : un long couloir de scroll et un plateau « sticky »
 * qui reste fixe pendant toute la traversée. Un ScrollTrigger lit la
 * progression et met à jour le compteur de test (01 → 25).
 *
 * Les étoiles (étape 6), les lignes (étape 8) et les phrases (étape 9)
 * viendront se poser dans `.journey__stage`.
 */
export default function JourneySection() {
  const containerRef = useRef(null)
  const currentRef = useRef(1)
  const [chapter, setChapter] = useState(1)

  useEffect(() => {
    const trigger = ScrollTrigger.create({
      trigger: containerRef.current,
      start: 'top top',
      end: 'bottom bottom',
      onUpdate: (self) => {
        const next = Math.min(
          TOTAL,
          Math.max(1, Math.floor(self.progress * TOTAL) + 1),
        )

        // On ne re-rend que lorsque le palier change réellement.
        if (next !== currentRef.current) {
          currentRef.current = next
          setChapter(next)
        }
      },
    })

    return () => trigger.kill()
  }, [])

  useEffect(() => {
    setMusicChapter(chapter)
  }, [chapter])

  return (
    <section
      ref={containerRef}
      id="journey"
      className="journey"
      style={{ '--chapter-count': TOTAL }}
      aria-label="Traversée en vingt-cinq paliers"
    >
      <div className="journey__viewport">
        <div className="journey__stage">
          <JourneyLines litCount={chapter} />
          <JourneyStars litCount={chapter} />
          <JourneyChapter chapter={chapter} />
        </div>

        <p className="journey__counter" data-chapter={chapter} aria-hidden="true">
          Palier {pad(chapter)} / {TOTAL}
        </p>
      </div>
    </section>
  )
}
