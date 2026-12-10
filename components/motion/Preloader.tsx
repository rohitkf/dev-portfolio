"use client"

import { useRef } from "react"
import { gsap, useGSAP } from "@/lib/gsap"
import { emit, whenAsync } from "@/lib/signals"

const MAX_WAIT_MS = 3500

const timeout = (ms: number) =>
  new Promise<void>((resolve) => setTimeout(resolve, ms))

/**
 * Covers the page until fonts and the WebGL scene are ready, then lifts like
 * a curtain and hands over to the intro animation via the "intro:done" signal.
 */
export function Preloader() {
  const root = useRef<HTMLDivElement>(null)
  const count = useRef<HTMLSpanElement>(null)
  const bar = useRef<HTMLSpanElement>(null)

  useGSAP(
    () => {
      const overlay = root.current
      if (!overlay) return

      const finish = () => {
        delete document.documentElement.dataset.loading
        emit("intro:done")
      }
      const ready = Promise.race([
        Promise.all([document.fonts.ready, whenAsync("scene:ready")]),
        timeout(MAX_WAIT_MS),
      ])

      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        ready.then(() => {
          finish()
          overlay.style.display = "none"
        })
        return
      }

      const state = { value: 0 }
      const render = () => {
        if (count.current) {
          count.current.textContent = String(Math.round(state.value)).padStart(
            3,
            "0"
          )
        }
        if (bar.current)
          bar.current.style.transform = `scaleX(${state.value / 100})`
      }

      // Climb most of the way on a timer, then finish once assets are in.
      const climb = gsap.to(state, {
        value: 86,
        duration: 1.3,
        ease: "power2.out",
        onUpdate: render,
      })

      let cancelled = false
      Promise.all([ready, climb.then()]).then(() => {
        if (cancelled) return
        gsap
          .timeline()
          .to(state, {
            value: 100,
            duration: 0.45,
            ease: "power2.inOut",
            onUpdate: render,
          })
          .to("[data-preloader-item]", {
            yPercent: -120,
            duration: 0.6,
            ease: "power3.in",
            stagger: 0.05,
          })
          .add(finish)
          .to(
            overlay,
            { yPercent: -100, duration: 1.1, ease: "expo.inOut" },
            "<"
          )
          .set(overlay, { display: "none" })
      })

      return () => {
        cancelled = true
      }
    },
    { scope: root }
  )

  return (
    <div ref={root} className="preloader" role="status" aria-label="Loading">
      <div className="wrap flex h-full flex-col justify-end pb-8 md:pb-10">
        <div className="overflow-hidden">
          <p data-preloader-item className="label text-haze">
            Sampling points
          </p>
        </div>
        <div className="overflow-hidden">
          <span
            ref={count}
            data-preloader-item
            aria-hidden="true"
            className="block font-display text-[clamp(4.5rem,20vw,15rem)] leading-[0.9] font-medium tracking-tighter tabular-nums"
          >
            000
          </span>
        </div>
        <span className="mt-6 block h-px w-full bg-line" aria-hidden="true">
          <span
            ref={bar}
            className="block h-full origin-left scale-x-0 bg-linear-to-r from-ember to-uv"
          />
        </span>
      </div>
    </div>
  )
}
