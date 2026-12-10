"use client"

import { useRef } from "react"
import { FINE_POINTER, gsap, MOTION_OK, useGSAP } from "@/lib/gsap"

const INTERACTIVE = "a, button, [data-cursor]"

/**
 * A ring that trails the native cursor and swells over interactive elements.
 * The system cursor is left alone; this only adds to it, and only on devices
 * with a real pointer.
 */
export function Cursor() {
  const ring = useRef<HTMLDivElement>(null)

  useGSAP(() => {
    gsap.matchMedia().add(`${FINE_POINTER} and ${MOTION_OK}`, () => {
      const element = ring.current
      if (!element) return

      gsap.set(element, {
        xPercent: -50,
        yPercent: -50,
        scale: 0.35,
        autoAlpha: 0,
      })
      const x = gsap.quickTo(element, "x", { duration: 0.5, ease: "power3" })
      const y = gsap.quickTo(element, "y", { duration: 0.5, ease: "power3" })

      const onMove = (event: PointerEvent) => {
        x(event.clientX)
        y(event.clientY)
        const hovering = (event.target as Element | null)?.closest?.(
          INTERACTIVE
        )
        gsap.to(element, {
          autoAlpha: 1,
          scale: hovering ? 1 : 0.35,
          duration: 0.45,
          ease: "power3.out",
          overwrite: "auto",
        })
      }
      const onLeave = () => gsap.to(element, { autoAlpha: 0, duration: 0.3 })

      window.addEventListener("pointermove", onMove, { passive: true })
      document.documentElement.addEventListener("pointerleave", onLeave)
      return () => {
        window.removeEventListener("pointermove", onMove)
        document.documentElement.removeEventListener("pointerleave", onLeave)
      }
    })
  })

  return (
    <div
      ref={ring}
      aria-hidden="true"
      className="pointer-events-none invisible fixed top-0 left-0 z-[90] size-14 rounded-full border border-bone mix-blend-difference"
    />
  )
}
