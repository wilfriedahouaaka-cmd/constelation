import { useEffect } from 'react'
import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { scroll } from '../config.js'

gsap.registerPlugin(ScrollTrigger)

/**
 * Branche Lenis sur le scroll natif et synchronise ScrollTrigger.
 * - Un seul ticker (celui de GSAP) pilote Lenis, pour éviter deux boucles.
 * - Le lissage est désactivé si l'utilisateur préfère réduire les animations :
 *   on garde alors le scroll natif et ScrollTrigger continue de fonctionner.
 * - `lenisRef` permet au bouton « Entrer » de déclencher le voyage.
 */
export default function useSmoothScroll(lenisRef) {
  useEffect(() => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches

    if (prefersReduced) return undefined

    const lenis = new Lenis({
      duration: scroll.duration,
      wheelMultiplier: scroll.wheelMultiplier,
      touchMultiplier: scroll.touchMultiplier,
      autoRaf: false,
    })

    if (lenisRef) lenisRef.current = lenis

    function syncScrollTrigger() {
      ScrollTrigger.update()
    }

    function tick(time) {
      lenis.raf(time * 1000)
    }

    lenis.on('scroll', syncScrollTrigger)
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)

    // Accès de debug en développement (tests Playwright, réglages caméra).
    if (import.meta.env.DEV) window.__lenis = lenis

    return () => {
      gsap.ticker.remove(tick)
      gsap.ticker.lagSmoothing(500, 33)
      lenis.off('scroll', syncScrollTrigger)
      lenis.destroy()
      if (lenisRef) lenisRef.current = null
      if (import.meta.env.DEV) delete window.__lenis
    }
  }, [lenisRef])
}
