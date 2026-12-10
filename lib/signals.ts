/**
 * One-shot, page-lifetime signals shared between otherwise unrelated client
 * components (preloader, WebGL scene, intro animations). A signal that has
 * already fired calls late subscribers immediately.
 */
export type Signal = "scene:ready" | "intro:done"

const fired = new Set<Signal>()
const listeners = new Map<Signal, Set<() => void>>()

export function emit(signal: Signal) {
  if (fired.has(signal)) return
  fired.add(signal)
  listeners.get(signal)?.forEach((listener) => listener())
  listeners.delete(signal)
}

export function when(signal: Signal, listener: () => void): () => void {
  if (fired.has(signal)) {
    listener()
    return () => {}
  }
  const set = listeners.get(signal) ?? new Set()
  listeners.set(signal, set)
  set.add(listener)
  return () => set.delete(listener)
}

export function whenAsync(signal: Signal): Promise<void> {
  return new Promise((resolve) => when(signal, resolve))
}
