import { useEffect } from 'react'
import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

/**
 * Drives the page with Lenis (smooth, eased scrolling) and keeps GSAP's
 * ScrollTrigger perfectly in sync by driving both off the same rAF tick.
 * Any gsap.timeline({ scrollTrigger: {...} }) elsewhere in the app will
 * now scrub against Lenis's eased scroll position, not raw window.scrollY.
 */
export default function SmoothScroll({ children }) {
  useEffect(() => {
    let isActive = true

    ScrollTrigger.config({ ignoreMobileResize: true })

    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 1.2,
    })

    window.__lumeLenis = lenis

    // Tell ScrollTrigger to re-measure whenever Lenis moves the page
    lenis.on('scroll', ScrollTrigger.update)

    let lastWidth = window.innerWidth
    const refresh = () => {
      if (isActive) {
        ScrollTrigger.refresh()
      }
    }
    const handleResize = () => {
      const nextWidth = window.innerWidth
      if (nextWidth !== lastWidth || nextWidth >= 1024) {
        lastWidth = nextWidth
        refresh()
      }
    }

    window.addEventListener('load', refresh)
    window.addEventListener('resize', handleResize)

    if (document.fonts?.ready) {
      document.fonts.ready.then(refresh)
    }

    // Drive Lenis from GSAP's ticker so both stay on one clock
    const update = (time) => lenis.raf(time * 1000)
    gsap.ticker.add(update)
    gsap.ticker.lagSmoothing(0)

    requestAnimationFrame(refresh)

    return () => {
      isActive = false
      if (window.__lumeLenis === lenis) {
        delete window.__lumeLenis
      }
      window.removeEventListener('load', refresh)
      window.removeEventListener('resize', handleResize)
      lenis.off?.('scroll', ScrollTrigger.update)
      gsap.ticker.remove(update)
      lenis.destroy()
    }
  }, [])

  return children
}
