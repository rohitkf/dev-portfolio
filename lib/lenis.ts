import type Lenis from "lenis"

let instance: Lenis | null = null

export const setLenis = (lenis: Lenis | null) => {
  instance = lenis
}

/** The active smooth-scroll instance, or null (reduced motion, not mounted). */
export const getLenis = () => instance
