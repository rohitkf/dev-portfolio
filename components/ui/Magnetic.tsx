"use client"

import { useRef, type ReactNode } from "react"
import { FINE_POINTER, gsap, MOTION_OK, useGSAP } from "@/lib/gsap"

/** Pulls its child toward the cursor while hovered, then springs back. */
export function Magnetic({
  children,
  strength = 0.35,
  className,
}: {
  children: ReactNode
  strength?: number
  className?: string
}) {
  const root = useRef<HTMLSpanElement>(null)

  useGSAP(
    () => {
      gsap.matchMedia().add(`${FINE_POINTER} and ${MOTION_OK}`, () => {
        const element = root.current
        if (!element) return
        const x = gsap.quickTo(element, "x", {
          duration: 0.9,
          ease: "elastic.out(1, 0.45)",
        })
        const y = gsap.quickTo(element, "y", {
          duration: 0.9,
          ease: "elastic.out(1, 0.45)",
        })

        const onMove = (event: PointerEvent) => {
          const bounds = element.getBoundingClientRect()
          x((event.clientX - (bounds.left + bounds.width / 2)) * strength)
          y((event.clientY - (bounds.top + bounds.height / 2)) * strength)
        }
        const onLeave = () => {
          x(0)
          y(0)
        }

        element.addEventListener("pointermove", onMove)
        element.addEventListener("pointerleave", onLeave)
        return () => {
          element.removeEventListener("pointermove", onMove)
          element.removeEventListener("pointerleave", onLeave)
        }
      })
    },
    { scope: root }
  )

  return (
    <span ref={root} className={className ?? "inline-block"}>
      {children}
    </span>
  )
}
