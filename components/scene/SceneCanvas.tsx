"use client"

import { useEffect, useRef } from "react"
import { gsap } from "@/lib/gsap"
import { emit, when } from "@/lib/signals"

/**
 * The fixed WebGL backdrop. three.js is loaded on demand so it never blocks
 * first paint; if WebGL is unavailable the CSS backdrop simply stays.
 */
export function SceneCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    let disposed = false
    let cleanup = () => {}

    import("./point-cloud")
      .then(({ PointCloud }) => {
        if (disposed) return
        const reducedMotion = window.matchMedia(
          "(prefers-reduced-motion: reduce)"
        ).matches
        const cloud = new PointCloud({
          canvas,
          sections: Array.from(
            document.querySelectorAll<HTMLElement>("[data-scene]")
          ),
          reducedMotion,
        })
        canvas.dataset.ready = "true"

        const stopWaiting = when("intro:done", () => {
          if (reducedMotion) return
          gsap.to(cloud.reveal, { value: 1, duration: 2.6, ease: "power3.out" })
        })

        cleanup = () => {
          stopWaiting()
          gsap.killTweensOf(cloud.reveal)
          cloud.dispose()
        }
      })
      .catch((error) => {
        console.warn("[scene] WebGL backdrop disabled:", error)
      })
      .finally(() => emit("scene:ready"))

    return () => {
      disposed = true
      cleanup()
    }
  }, [])

  return (
    <div aria-hidden="true" className="scene-backdrop">
      <canvas ref={canvasRef} className="scene-canvas" />
    </div>
  )
}
