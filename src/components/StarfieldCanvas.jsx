import { useEffect, useRef } from 'react'
import { starfield } from '../config.js'

/**
 * Ciel de fond décoratif : `starfield.count` étoiles qui scintillent.
 * - Rendu Canvas 2D, plein écran, derrière le contenu (z-index 0).
 * - Densité multipliée par le devicePixelRatio (plafonné à 2) pour rester net.
 * - Animation suspendue quand l'onglet est caché.
 * - prefers-reduced-motion : rendu statique, aucun scintillement.
 */
export default function StarfieldCanvas() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return undefined

    const context = canvas.getContext('2d', { alpha: false })
    if (!context) return undefined

    const reducedMotionQuery = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    )
    let prefersReduced = reducedMotionQuery.matches
    let frameId = 0
    let isVisible = !document.hidden
    let viewWidth = 0
    let viewHeight = 0
    let activeCount = starfield.count
    let lastDraw = 0

    // Générateur pseudo-aléatoire déterministe : le ciel est identique
    // à chaque chargement, quel que soit l'écran.
    let seed = starfield.seed
    const random = () => {
      seed = (seed * 16807) % 2147483647
      return (seed - 1) / 2147483646
    }

    const stars = Array.from({ length: starfield.count }, () => ({
      x: random(),
      y: random(),
      radius:
        starfield.minRadius +
        random() * (starfield.maxRadius - starfield.minRadius),
      alpha:
        starfield.minAlpha + random() * (starfield.maxAlpha - starfield.minAlpha),
      phase: random() * Math.PI * 2,
      speed:
        starfield.minSpeed + random() * (starfield.maxSpeed - starfield.minSpeed),
      isBlue: random() < starfield.blueRatio,
    }))

    const dpr = Math.min(window.devicePixelRatio || 1, 2)

    function resize() {
      const width = window.innerWidth
      const height = window.innerHeight
      viewWidth = width
      viewHeight = height
      activeCount =
        width < 768 ? Math.round(stars.length * starfield.mobileRatio) : stars.length
      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      context.setTransform(dpr, 0, 0, dpr, 0, 0)
      canvas.dataset.starCount = String(activeCount)

      // En mode réduit, on fige immédiatement le ciel à sa nouvelle taille.
      if (prefersReduced) draw(0)
    }

    function draw(time) {
      const width = viewWidth
      const height = viewHeight
      const elapsed = time * 0.001

      context.fillStyle = starfield.background
      context.fillRect(0, 0, width, height)

      for (let index = 0; index < activeCount; index += 1) {
        const star = stars[index]
        const twinkle = prefersReduced
          ? 1
          : starfield.twinkleFloor +
            starfield.twinkleRange * Math.sin(elapsed * star.speed + star.phase)
        const alpha = star.alpha * twinkle

        context.beginPath()
        context.arc(star.x * width, star.y * height, star.radius, 0, Math.PI * 2)
        context.fillStyle = star.isBlue
          ? `rgba(143, 180, 255, ${alpha.toFixed(3)})`
          : `rgba(245, 240, 225, ${alpha.toFixed(3)})`
        context.fill()
      }
    }

    const minFrameMs = 1000 / starfield.targetFps

    function loop(time) {
      // Le scintillement est lent : 30 fps suffisent et économisent la batterie.
      if (time - lastDraw >= minFrameMs) {
        draw(time)
        lastDraw = time
      }
      frameId = window.requestAnimationFrame(loop)
    }

    function start() {
      if (prefersReduced || !isVisible || frameId) return
      frameId = window.requestAnimationFrame(loop)
    }

    function stop() {
      if (!frameId) return
      window.cancelAnimationFrame(frameId)
      frameId = 0
    }

    function handleVisibilityChange() {
      isVisible = !document.hidden
      if (isVisible) start()
      else stop()
    }

    function handleMotionPreference(event) {
      prefersReduced = event.matches
      canvas.dataset.motion = prefersReduced ? 'reduced' : 'animated'
      if (prefersReduced) {
        stop()
        draw(0)
      } else {
        start()
      }
    }

    resize()
    canvas.dataset.motion = prefersReduced ? 'reduced' : 'animated'
    start()

    window.addEventListener('resize', resize)
    document.addEventListener('visibilitychange', handleVisibilityChange)
    reducedMotionQuery.addEventListener('change', handleMotionPreference)

    return () => {
      stop()
      window.removeEventListener('resize', resize)
      document.removeEventListener('visibilitychange', handleVisibilityChange)
      reducedMotionQuery.removeEventListener('change', handleMotionPreference)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="starfield"
      role="presentation"
      aria-hidden="true"
    />
  )
}
