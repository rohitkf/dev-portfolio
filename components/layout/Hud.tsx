"use client"

import { useRef } from "react"
import { gsap, MOTION_OK, ScrollTrigger, useGSAP } from "@/lib/gsap"
import { sections } from "@/lib/site"
import { useActiveSection } from "@/lib/use-active-section"

/**
 * Fixed chart furniture: a caption naming the shape the point cloud is
 * currently forming, and a scroll-progress rule along the bottom edge.
 */
export function Hud() {
  const active = useActiveSection()
  const progress = useRef<HTMLSpanElement>(null)
  const index = sections.findIndex((section) => section.id === active)
  const figure = sections[index]?.figure

  useGSAP(() => {
    gsap.set(progress.current, { scaleX: 0 })
    const trigger = ScrollTrigger.create({
      start: 0,
      end: "max",
      onUpdate: (self) => gsap.set(progress.current, { scaleX: self.progress }),
    })
    return () => trigger.kill()
  })

  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION_OK, () => {
        gsap.from("[data-figure]", {
          yPercent: 100,
          duration: 0.7,
          ease: "expo.out",
        })
      })
    },
    { dependencies: [figure] }
  )

  return (
    <div
      aria-hidden="true"
      data-intro="fade"
      className="pointer-events-none fixed inset-x-0 bottom-0 z-40"
    >
      {/* Scrim: page content fades out under the labels instead of colliding. */}
      <div className="hidden bg-linear-to-t from-void via-void/85 to-transparent pt-12 md:block">
        <div className="wrap flex items-end justify-between pb-5">
          <p className="label text-haze">
            Fig. {index + 1} / {sections.length}
          </p>
          <p className="overflow-hidden label text-haze">
            <span data-figure className="block">
              {figure}
            </span>
          </p>
        </div>
      </div>
      <span className="block h-px w-full bg-line">
        <span
          ref={progress}
          className="block h-full origin-left bg-linear-to-r from-ember to-uv"
        />
      </span>
    </div>
  )
}
