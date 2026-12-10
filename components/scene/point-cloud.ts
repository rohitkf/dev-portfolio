import {
  AdditiveBlending,
  BufferAttribute,
  BufferGeometry,
  Color,
  PerspectiveCamera,
  Points,
  Scene,
  ShaderMaterial,
  Vector2,
  WebGLRenderer,
} from "three"
import { generateCloud, SHAPE_COUNT } from "./shapes"
import { fragmentShader, vertexShader } from "./shaders"

type Pose = {
  /** Horizontal offset as a fraction of half the visible width. */
  x: number
  /** Vertical offset as a fraction of half the visible height. */
  y: number
  scale: number
  tilt: number
  /** Radians per second around the vertical axis. */
  spin: number
  opacity: number
}

/** Where the cloud sits for each shape on landscape screens. */
const POSES: Pose[] = [
  { x: 0.5, y: -0.18, scale: 0.95, tilt: 0.62, spin: 0.1, opacity: 0.9 },
  { x: -0.52, y: 0.0, scale: 0.92, tilt: 0.12, spin: 0.16, opacity: 0.8 },
  { x: 0.76, y: 0.0, scale: 0.8, tilt: 0.2, spin: 0.3, opacity: 0.6 },
  { x: 0.0, y: 0.0, scale: 1.0, tilt: 0.08, spin: 0.05, opacity: 0.5 },
  { x: 0.0, y: -0.62, scale: 1.25, tilt: 0.3, spin: 0.04, opacity: 0.5 },
  { x: 0.0, y: 0.02, scale: 1.0, tilt: 1.12, spin: 0.14, opacity: 0.9 },
]

const CAMERA_DISTANCE = 6
const FOV = 45

const lerp = (a: number, b: number, t: number) => a + (b - a) * t
const smooth = (t: number) => t * t * (3 - 2 * t)

export type PointCloudOptions = {
  canvas: HTMLCanvasElement
  /** Elements whose scroll positions drive the morph, one per shape. */
  sections: HTMLElement[]
  reducedMotion: boolean
}

export class PointCloud {
  private renderer: WebGLRenderer
  private scene = new Scene()
  private camera = new PerspectiveCamera(FOV, 1, 0.1, 50)
  private geometry = new BufferGeometry()
  private material: ShaderMaterial
  private points: Points

  private sections: HTMLElement[]
  private tracks: { start: number; end: number }[] = []
  private reducedMotion: boolean

  private progress = 0
  private angle = 0
  private pointer = new Vector2(0, 0)
  private pointerTarget = new Vector2(0, 0)
  private pointerActive = 0
  private pointerActiveTarget = 0
  private portrait = false

  private frame = 0
  private lastTime = 0
  private running = false
  private resizeObserver: ResizeObserver

  constructor({ canvas, sections, reducedMotion }: PointCloudOptions) {
    this.sections = sections
    this.reducedMotion = reducedMotion

    const compact = window.matchMedia("(max-width: 768px)").matches
    const lowPower = (navigator.hardwareConcurrency ?? 8) <= 4
    const count = compact || lowPower ? 11000 : 26000

    this.renderer = new WebGLRenderer({
      canvas,
      alpha: true,
      antialias: false,
      powerPreference: "high-performance",
    })
    this.renderer.setClearColor(0x000000, 0)

    const cloud = generateCloud(count)
    // Three needs a "position" attribute; the shader ignores it.
    this.geometry.setAttribute(
      "position",
      new BufferAttribute(cloud.shapes[0], 3)
    )
    cloud.shapes.forEach((shape, index) => {
      this.geometry.setAttribute(
        `aShape${index}`,
        new BufferAttribute(shape, 3)
      )
    })
    this.geometry.setAttribute("aRandom", new BufferAttribute(cloud.random, 4))
    this.geometry.setAttribute(
      "aCluster",
      new BufferAttribute(cloud.cluster, 1)
    )

    const style = getComputedStyle(document.documentElement)
    const color = (name: string, fallback: string) =>
      new Color(style.getPropertyValue(name).trim() || fallback)

    this.material = new ShaderMaterial({
      vertexShader,
      fragmentShader,
      transparent: true,
      depthTest: false,
      depthWrite: false,
      blending: AdditiveBlending,
      uniforms: {
        uProgress: { value: 0 },
        uReveal: { value: reducedMotion ? 1 : 0 },
        uTime: { value: 0 },
        uSize: { value: 1 },
        uAspect: { value: 1 },
        uOpacity: { value: 1 },
        uPointer: { value: this.pointer },
        uPointerStrength: { value: 0 },
        uColorA: { value: color("--color-uv", "#8f5bff") },
        uColorB: { value: color("--color-ember", "#ff7a4d") },
        uColorC: { value: color("--color-rose", "#ff5c9a") },
        uColorD: { value: color("--color-bone", "#efeae2") },
      },
    })

    this.points = new Points(this.geometry, this.material)
    this.points.frustumCulled = false
    this.scene.add(this.points)
    this.camera.position.z = CAMERA_DISTANCE

    this.resize()
    this.resizeObserver = new ResizeObserver(this.resize)
    this.resizeObserver.observe(document.body)
    window.addEventListener("pointermove", this.onPointerMove, {
      passive: true,
    })
    document.addEventListener("pointerleave", this.onPointerLeave)
    document.addEventListener("visibilitychange", this.onVisibility)

    this.progress = this.targetProgress()
    this.render(0)
    this.start()
  }

  /** The intro uniform: 0 is scattered noise, 1 is the formed shape. */
  get reveal(): { value: number } {
    return this.material.uniforms.uReveal
  }

  private resize = () => {
    const width = window.innerWidth
    const height = window.innerHeight
    const pixelRatio = Math.min(window.devicePixelRatio, width < 768 ? 1.5 : 2)

    this.portrait = width / height < 1
    this.renderer.setPixelRatio(pixelRatio)
    this.renderer.setSize(width, height, false)
    this.camera.aspect = width / height
    this.camera.updateProjectionMatrix()
    this.material.uniforms.uAspect.value = width / height
    // Point size is defined in CSS pixels at one unit from the camera.
    this.material.uniforms.uSize.value = height * 0.026 * pixelRatio

    this.tracks = this.sections.map((section) => {
      const top = section.getBoundingClientRect().top + window.scrollY
      return {
        start: top,
        end: Math.max(top, top + section.offsetHeight - height),
      }
    })
    if (!this.running) this.render(0)
  }

  /**
   * A section "holds" its shape while it fills the viewport; the morph to the
   * next shape happens across the scroll distance between the two.
   */
  private targetProgress() {
    const y = window.scrollY
    const last = this.tracks.length - 1
    for (let i = 0; i <= last; i++) {
      const track = this.tracks[i]
      if (y <= track.end || i === last) return Math.min(i, SHAPE_COUNT - 1)
      const next = this.tracks[i + 1]
      if (y < next.start) {
        return i + (y - track.end) / Math.max(next.start - track.end, 1)
      }
    }
    return 0
  }

  private onPointerMove = (event: PointerEvent) => {
    if (event.pointerType !== "mouse") return
    this.pointerTarget.set(
      (event.clientX / window.innerWidth) * 2 - 1,
      -(event.clientY / window.innerHeight) * 2 + 1
    )
    this.pointerActiveTarget = 1
  }

  private onPointerLeave = () => {
    this.pointerActiveTarget = 0
  }

  private onVisibility = () => {
    if (document.hidden) this.stop()
    else this.start()
  }

  private start() {
    if (this.running) return
    this.running = true
    this.lastTime = performance.now()
    this.frame = requestAnimationFrame(this.tick)
  }

  private stop() {
    this.running = false
    cancelAnimationFrame(this.frame)
  }

  private tick = (now: number) => {
    if (!this.running) return
    const delta = Math.min((now - this.lastTime) / 1000, 0.1)
    this.lastTime = now
    this.render(delta)
    this.frame = requestAnimationFrame(this.tick)
  }

  private render(delta: number) {
    const { uniforms } = this.material
    const motion = this.reducedMotion ? 0 : 1

    const target = this.targetProgress()
    this.progress = this.reducedMotion
      ? Math.round(target)
      : lerp(this.progress, target, 1 - Math.exp(-delta * 5))

    const index = Math.min(Math.floor(this.progress), SHAPE_COUNT - 2)
    const blend = smooth(Math.min(Math.max(this.progress - index, 0), 1))
    const from = POSES[index]
    const to = POSES[index + 1]
    const pose = (key: keyof Pose) => lerp(from[key], to[key], blend)

    const follow = 1 - Math.exp(-delta * 4)
    this.pointer.lerp(this.pointerTarget, follow)
    this.pointerActive = lerp(
      this.pointerActive,
      this.pointerActiveTarget,
      follow
    )

    const halfHeight = Math.tan((FOV * Math.PI) / 360) * CAMERA_DISTANCE
    const halfWidth = halfHeight * this.camera.aspect
    // On portrait screens the cloud sits centred behind the copy, dimmed.
    const xFactor = this.portrait ? 0 : 1
    const scaleFactor = this.portrait
      ? Math.max(this.camera.aspect * 1.25, 0.6)
      : 1

    this.angle += pose("spin") * delta * motion
    this.points.position.set(
      pose("x") * halfWidth * xFactor,
      pose("y") * halfHeight,
      0
    )
    this.points.scale.setScalar(pose("scale") * scaleFactor)
    this.points.rotation.set(
      pose("tilt") + this.pointer.y * -0.08 * motion,
      this.angle + this.pointer.x * 0.12 * motion,
      0
    )

    uniforms.uTime.value += delta * motion
    uniforms.uProgress.value = this.progress
    uniforms.uOpacity.value = pose("opacity") * (this.portrait ? 0.45 : 1)
    uniforms.uPointerStrength.value = this.pointerActive * motion

    this.renderer.render(this.scene, this.camera)
  }

  dispose() {
    this.stop()
    this.resizeObserver.disconnect()
    window.removeEventListener("pointermove", this.onPointerMove)
    document.removeEventListener("pointerleave", this.onPointerLeave)
    document.removeEventListener("visibilitychange", this.onVisibility)
    this.geometry.dispose()
    this.material.dispose()
    this.renderer.dispose()
  }
}
