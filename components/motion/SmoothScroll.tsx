"use client"

import { useEffect } from "react"
import Lenis from "lenis"
import "lenis/dist/lenis.css"
import { gsap, ScrollTrigger } from "@/lib/gsap"
import { setLenis } from "@/lib/lenis"

/**
 * Inertial scrolling, driven by GSAP's ticker so scroll-linked animations and
 * the scroll position never drift apart. Skipped entirely for visitors who
 * prefer reduced motion; they get native scrolling.
 */
export function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return

    const lenis = new Lenis({
      autoRaf: false,
      anchors: true,
      lerp: 0.1,
    })
    setLenis(lenis)

    lenis.on("scroll", ScrollTrigger.update)
    const update = (time: number) => lenis.raf(time * 1000)
    gsap.ticker.add(update)
    gsap.ticker.lagSmoothing(0)

    return () => {
      gsap.ticker.remove(update)
      lenis.destroy()
      setLenis(null)
    }
  }, [])

  return null
}
