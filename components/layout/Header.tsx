"use client"

import { useEffect, useState } from "react"
import clsx from "clsx"
import { getLenis } from "@/lib/lenis"
import { navLinks, site } from "@/lib/site"
import { useActiveSection } from "@/lib/use-active-section"

export function Header() {
  const active = useActiveSection()
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!open) return
    getLenis()?.stop()
    document.documentElement.style.overflow = "hidden"
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false)
    }
    window.addEventListener("keydown", onKey)
    return () => {
      getLenis()?.start()
      document.documentElement.style.overflow = ""
      window.removeEventListener("keydown", onKey)
    }
  }, [open])

  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-linear-to-b from-void/85 to-transparent">
      <div className="wrap flex h-18 items-center justify-between gap-6">
        <a
          href="#top"
          data-intro="fade"
          className="relative z-10 font-display text-sm font-semibold tracking-tight"
          onClick={() => setOpen(false)}
        >
          {site.name}
        </a>

        <nav
          aria-label="Sections"
          data-intro="fade"
          className="hidden rounded-full border border-line bg-void/55 px-6 py-2.5 backdrop-blur-md md:block"
        >
          <ul className="flex items-center gap-7 text-sm">
            {navLinks.map((link) => (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  aria-current={active === link.id ? "true" : undefined}
                  className={clsx(
                    "link-underline transition-colors duration-300",
                    active === link.id
                      ? "text-bone"
                      : "text-haze hover:text-bone"
                  )}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div
          data-intro="fade"
          className="relative z-10 flex items-center gap-3"
        >
          <a
            href="#contact"
            onClick={() => setOpen(false)}
            className="flex items-center gap-2.5 rounded-full border border-line bg-void/55 px-3.5 py-2 text-xs font-medium backdrop-blur-md transition-colors duration-300 hover:border-bone/40"
          >
            {site.openToWork ? (
              <>
                <span className="size-2 animate-pulse-dot rounded-full bg-green-400" />
                Open to work
              </>
            ) : (
              <>
                <span className="size-2 rounded-full bg-linear-to-tr from-ember to-uv" />
                {site.location}
              </>
            )}
          </a>
          <button
            type="button"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((value) => !value)}
            className="rounded-full border border-line bg-void/55 px-3.5 py-2 text-xs font-medium backdrop-blur-md md:hidden"
          >
            {open ? "Close" : "Menu"}
          </button>
        </div>
      </div>

      <div
        id="mobile-menu"
        inert={!open}
        className={clsx(
          "fixed inset-0 flex flex-col justify-center bg-void/95 backdrop-blur-xl transition-[clip-path,visibility] duration-700 ease-(--ease-out-expo) md:hidden",
          open
            ? "visible [clip-path:inset(0)]"
            : "invisible [clip-path:inset(0_0_100%_0)]"
        )}
      >
        <nav aria-label="Sections" className="wrap">
          <ul className="flex flex-col gap-2">
            {navLinks.map((link, index) => (
              <li key={link.id} className="overflow-hidden">
                <a
                  href={`#${link.id}`}
                  onClick={() => setOpen(false)}
                  style={{
                    transitionDelay: open ? `${120 + index * 60}ms` : "0ms",
                  }}
                  className={clsx(
                    "block py-1 font-display text-[clamp(2.25rem,11vw,4rem)] leading-tight font-medium tracking-tight transition-transform duration-700 ease-(--ease-out-expo)",
                    open ? "translate-y-0" : "translate-y-full"
                  )}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  )
}
