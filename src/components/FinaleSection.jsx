import { Fragment, useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { finale, stars } from '../config.js'
import { setMusicChapter } from '../audio/journeyMusic.js'

gsap.registerPlugin(ScrollTrigger)

const TOTAL = stars.length

const CONVERGE_END = 0.32
const ROTATE_END = 0.46
const CONTRACT_START = 0.46
const CONTRACT_END = 0.62
const FLASH_START = 0.62
const FLASH_PEAK = 0.66
const FLASH_END = 0.72
const MESSAGE_START = 0.72
const MESSAGE_END = 0.9
const REPLAY_START = 0.93

const MESSAGE_WORDS = []
let messageLength = 0
finale.message.split(' ').forEach((word) => {
  const chars = [...word]
  MESSAGE_WORDS.push({ chars, start: messageLength })
  messageLength += chars.length
})

function clamp(value, min = 0, max = 1) {
  return Math.min(max, Math.max(min, value))
}

function smoothstep(value) {
  const t = clamp(value)
  return t * t * (3 - 2 * t)
}

export default function FinaleSection({ onReplay }) {
  const sectionRef = useRef(null)
  const stageRef = useRef(null)
  const haloRef = useRef(null)
  const flashRef = useRef(null)
  const replayRef = useRef(null)
  const starRefs = useRef([])
  const lineRefs = useRef([])
  const letterRefs = useRef([])

  useEffect(() => {
    const section = sectionRef.current
    const stage = stageRef.current
    if (!section || !stage) return

    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches

    const draw = (progress) => {
      const width = stage.clientWidth
      const height = stage.clientHeight
      if (!width || !height) return

      const t = smoothstep(progress / CONVERGE_END)
      const rotation =
        smoothstep((progress - CONVERGE_END) / (ROTATE_END - CONVERGE_END)) *
        finale.rotation
      const haloIn = smoothstep(
        (progress - CONVERGE_END) / (ROTATE_END - CONVERGE_END),
      )
      const contraction = smoothstep(
        (progress - CONTRACT_START) / (CONTRACT_END - CONTRACT_START),
      )
      const radiusScale = 1 - contraction
      const centerX = width / 2
      const centerY = height / 2
      const radius = Math.min(width, height) * finale.radius
      const positions = []

      stars.forEach((star, index) => {
        const startX = (star.x / 100) * width
        const startY = (star.y / 100) * height
        const angle =
          -Math.PI / 2 + (index / TOTAL) * Math.PI * 2 + rotation
        const endX = centerX + Math.cos(angle) * radius * radiusScale
        const endY = centerY + Math.sin(angle) * radius * radiusScale
        const x = startX + (endX - startX) * t
        const y = startY + (endY - startY) * t

        positions.push({ x, y })

        const node = starRefs.current[index]
        if (node) {
          const scale = 1 - contraction * 0.6
          node.style.transform = `translate3d(${x}px, ${y}px, 0) scale(${scale.toFixed(
            3,
          )})`
        }
      })

      const lineOpacity =
        0.55 * (1 - 0.78 * Math.sin(Math.PI * t)) * (1 - contraction)

      positions.forEach((point, index) => {
        const next = positions[(index + 1) % TOTAL]
        const line = lineRefs.current[index]
        if (!line) return

        line.setAttribute('x1', (point.x / width) * 1000)
        line.setAttribute('y1', (point.y / height) * 1000)
        line.setAttribute('x2', (next.x / width) * 1000)
        line.setAttribute('y2', (next.y / height) * 1000)

        if (index === TOTAL - 1) {
          line.style.opacity =
            lineOpacity * smoothstep((t - 0.1) / 0.5)
        } else {
          line.style.opacity = lineOpacity
        }
      })

      if (haloRef.current) {
        const haloOpacity = 0.55 * haloIn + 0.3 * contraction
        const haloScale = 0.9 + 0.2 * haloIn - 0.75 * contraction
        haloRef.current.style.opacity = haloOpacity.toFixed(3)
        haloRef.current.style.transform = `translate(-50%, -50%) scale(${haloScale.toFixed(
          3,
        )})`
      }

      if (flashRef.current) {
        const flashIn = smoothstep(
          (progress - FLASH_START) / (FLASH_PEAK - FLASH_START),
        )
        const flashOut =
          1 - smoothstep((progress - FLASH_PEAK) / (FLASH_END - FLASH_PEAK))
        const flash = progress < FLASH_PEAK ? flashIn : flashOut
        flashRef.current.style.opacity = (flash * 0.95).toFixed(3)
      }

      const letterStep = (MESSAGE_END - MESSAGE_START) / messageLength
      letterRefs.current.forEach((node, index) => {
        if (!node) return
        const reveal = smoothstep(
          (progress - (MESSAGE_START + index * letterStep)) / 0.025,
        )
        node.style.opacity = reveal.toFixed(3)
        node.style.transform = `translateY(${((1 - reveal) * 0.28).toFixed(
          3,
        )}em)`
      })

      if (replayRef.current) {
        const reveal = smoothstep((progress - REPLAY_START) / 0.04)
        replayRef.current.style.opacity = reveal.toFixed(3)
        replayRef.current.style.visibility = reveal > 0.01 ? 'visible' : 'hidden'
        replayRef.current.style.pointerEvents =
          reveal > 0.01 ? 'auto' : 'none'
      }

      stage.dataset.ready = 'true'
    }

    if (reducedMotion) {
      draw(1)

      const onResize = () => draw(1)
      window.addEventListener('resize', onResize)
      return () => window.removeEventListener('resize', onResize)
    }

    const trigger = ScrollTrigger.create({
      trigger: section,
      start: 'top top',
      end: 'bottom bottom',
      onEnter: () => setMusicChapter(25),
      onUpdate: (self) => draw(self.progress),
    })

    draw(trigger.progress)

    const onResize = () => {
      trigger.refresh()
      draw(trigger.progress)
    }

    window.addEventListener('resize', onResize)

    return () => {
      window.removeEventListener('resize', onResize)
      trigger.kill()
    }
  }, [])

  return (
    <section
      ref={sectionRef}
      id="finale"
      className="finale"
      style={{ '--finale-length': finale.length }}
      aria-label="Finale : la constellation se referme"
    >
      <div className="finale__viewport">
        <div ref={stageRef} className="finale__stage">
          <div ref={haloRef} className="finale-halo" aria-hidden="true" />

          <svg
            className="finale-lines"
            viewBox="0 0 1000 1000"
            preserveAspectRatio="none"
            aria-hidden="true"
            focusable="false"
          >
            {stars.map((star, index) => (
              <line
                key={`${star.x}-${star.y}`}
                ref={(node) => {
                  lineRefs.current[index] = node
                }}
                className="finale-line"
                vectorEffect="non-scaling-stroke"
                data-line={index + 1}
              />
            ))}
          </svg>

          <div ref={flashRef} className="finale-flash" aria-hidden="true" />

          <div className="finale-stars" aria-hidden="true">
            {stars.map((star, index) => (
              <span
                key={`${star.x}-${star.y}`}
                ref={(node) => {
                  starRefs.current[index] = node
                }}
                className={
                  star.tone === 'blue'
                    ? 'finale-star finale-star--blue'
                    : 'finale-star'
                }
                style={{ '--size': `${star.size}px` }}
                data-star={index + 1}
              />
            ))}
          </div>

          <p className="finale-message">
            <span className="finale-message__text">
              {MESSAGE_WORDS.map((word, wordIndex) => (
                <Fragment key={wordIndex}>
                  <span className="finale-word">
                    {word.chars.map((char, charIndex) => {
                      const index = word.start + charIndex
                      return (
                        <span
                          key={charIndex}
                          ref={(node) => {
                            letterRefs.current[index] = node
                          }}
                          className="finale-letter"
                        >
                          {char}
                        </span>
                      )
                    })}
                  </span>
                  {wordIndex < MESSAGE_WORDS.length - 1 ? ' ' : null}
                </Fragment>
              ))}
            </span>
          </p>

          <button
            ref={replayRef}
            type="button"
            className="finale-replay"
            onClick={(event) => {
              event.currentTarget.blur()
              onReplay?.()
            }}
          >
            {finale.replay}
          </button>
        </div>
      </div>
    </section>
  )
}
