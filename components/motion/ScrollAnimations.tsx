"use client"

import { gsap, MOTION_OK, ScrollTrigger, SplitText, useGSAP } from "@/lib/gsap"
import { when } from "@/lib/signals"

/**
 * All declarative page motion lives here, so sections can stay server
 * components and opt in with data attributes:
 *
 *   data-intro            plays once the preloader lifts (hero, header)
 *   data-split            heading whose lines rise out of a mask
 *   data-reveal           fades up when scrolled into view
 *   data-reveal-group     staggers its [data-reveal-item] children
 *   data-scrub-words      words brighten as the block scrolls past
 *   data-draw             horizontal rule that draws in from the left
 *   data-speed="0.2"      parallax, as a fraction of scroll distance
 *   data-scroll-x="-12"   horizontal drift in % across the viewport pass
 *
 * Nothing is hidden in CSS: without JavaScript or with reduced motion the
 * page renders complete and static.
 */
export function ScrollAnimations() {
  useGSAP(() => {
    const media = gsap.matchMedia()

    media.add(MOTION_OK, (context) => {
      const select = <T extends Element = HTMLElement>(selector: string) =>
        gsap.utils.toArray<T>(selector)

      // The signal may fire after this callback returns, so the work is added
      // to the context explicitly; that way cleanup still reverts all of it.
      const build = () => {
        // ---- Intro ---------------------------------------------------
        const intro = gsap.timeline({ defaults: { ease: "expo.out" } })

        select("[data-intro='split']").forEach((element) => {
          SplitText.create(element, {
            type: "lines",
            mask: "lines",
            linesClass: "split-line",
            autoSplit: true,
            onSplit: (self) =>
              intro.from(
                self.lines,
                { yPercent: 115, duration: 1.3, stagger: 0.1 },
                0.25
              ),
          })
        })
        intro.from(
          "[data-intro='fade']",
          { autoAlpha: 0, y: 24, duration: 1.1, stagger: 0.08 },
          0.6
        )

        // ---- Headings --------------------------------------------------
        select("[data-split]").forEach((element) => {
          SplitText.create(element, {
            type: "lines",
            mask: "lines",
            linesClass: "split-line",
            autoSplit: true,
            onSplit: (self) =>
              gsap.from(self.lines, {
                yPercent: 115,
                duration: 1.2,
                ease: "expo.out",
                stagger: 0.09,
                scrollTrigger: {
                  trigger: element,
                  start: "top 92%",
                  once: true,
                },
              }),
          })
        })

        // ---- Reveals ---------------------------------------------------
        select("[data-reveal]").forEach((element) => {
          gsap.from(element, {
            autoAlpha: 0,
            y: 36,
            duration: 1.1,
            ease: "expo.out",
            scrollTrigger: { trigger: element, start: "top 94%", once: true },
          })
        })

        select("[data-reveal-group]").forEach((group) => {
          gsap.from(group.querySelectorAll("[data-reveal-item]"), {
            autoAlpha: 0,
            y: 28,
            duration: 0.9,
            ease: "expo.out",
            stagger: 0.045,
            scrollTrigger: { trigger: group, start: "top 94%", once: true },
          })
        })

        select("[data-draw]").forEach((line) => {
          gsap.from(line, {
            scaleX: 0,
            transformOrigin: "left center",
            duration: 1.4,
            ease: "expo.out",
            scrollTrigger: { trigger: line, start: "top 96%", once: true },
          })
        })

        // ---- Scroll-linked ---------------------------------------------
        select("[data-scrub-words]").forEach((element) => {
          SplitText.create(element, {
            type: "words",
            autoSplit: true,
            onSplit: (self) =>
              gsap.fromTo(
                self.words,
                { opacity: 0.16 },
                {
                  opacity: 1,
                  ease: "none",
                  stagger: 0.1,
                  scrollTrigger: {
                    trigger: element,
                    start: "top 82%",
                    end: "bottom 48%",
                    scrub: true,
                  },
                }
              ),
          })
        })

        select("[data-speed]").forEach((element) => {
          const speed = Number(element.dataset.speed)
          gsap.fromTo(
            element,
            { yPercent: speed * 100 },
            {
              yPercent: speed * -100,
              ease: "none",
              scrollTrigger: {
                trigger: element.parentElement,
                start: "top bottom",
                end: "bottom top",
                scrub: true,
              },
            }
          )
        })

        select("[data-scroll-x]").forEach((element) => {
          gsap.to(element, {
            xPercent: Number(element.dataset.scrollX),
            ease: "none",
            scrollTrigger: {
              trigger: element,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.6,
            },
          })
        })

        ScrollTrigger.refresh()
      }

      return when("intro:done", () => context.add(build))
    })
  })

  return null
}
