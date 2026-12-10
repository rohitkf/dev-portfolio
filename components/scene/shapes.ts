/**
 * Target positions for the point cloud. Every shape is a Float32Array of
 * xyz triples of the same length, so the vertex shader can blend any two.
 * Order must match `sections` in lib/site.ts.
 */

export const SHAPE_COUNT = 6
export const CLUSTER_COUNT = 4

/** Small seeded PRNG so the cloud is identical on every visit. */
function mulberry32(seed: number) {
  let a = seed
  return () => {
    a |= 0
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

function gaussian(random: () => number) {
  const u = Math.max(random(), 1e-6)
  const v = random()
  return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v)
}

type Shape = (
  i: number,
  n: number,
  random: () => number,
  out: Float32Array
) => void

/** The classic 3D-plot ripple, z = sin(r) / r, on a jittered grid. */
const surface: Shape = (i, n, random, out) => {
  const side = Math.ceil(Math.sqrt(n))
  const u = ((i % side) + random() * 0.6) / side - 0.5
  const v = (Math.floor(i / side) + random() * 0.6) / side - 0.5
  const x = u * 4.4
  const z = v * 4.4
  const r = Math.hypot(x, z) * 5.2 + 1e-4
  out[0] = x
  out[1] = (Math.sin(r) / r) * 1.25 - 0.2
  out[2] = z
}

/** Lorenz system, integrated once and sampled along the trajectory. */
function lorenzTrajectory(n: number) {
  const points = new Float32Array(n * 3)
  let x = 0.1
  let y = 0
  let z = 0
  const dt = 0.006
  for (let step = -400; step < n; step++) {
    const dx = 10 * (y - x)
    const dy = x * (28 - z) - y
    const dz = x * y - (8 / 3) * z
    x += dx * dt
    y += dy * dt
    z += dz * dt
    if (step >= 0) {
      points[step * 3] = x * 0.078
      points[step * 3 + 1] = (z - 25) * 0.078
      points[step * 3 + 2] = y * 0.078
    }
  }
  return points
}

const helix: Shape = (i, n, random, out) => {
  const t = i / n
  const strand = i % 2
  const angle = t * Math.PI * 9 + strand * Math.PI
  const rung = random() < 0.16
  // A rung point sits somewhere on the line between the two strands.
  const radius = rung
    ? (random() * 2 - 1) * 0.72
    : 0.72 + gaussian(random) * 0.035
  out[0] = Math.cos(angle) * radius
  out[1] = (t - 0.5) * 4.6
  out[2] = Math.sin(angle) * radius
}

const CLUSTER_CENTERS = [
  [-1.75, 0.75, 0.2],
  [1.6, 0.95, -0.4],
  [-1.05, -0.95, -0.3],
  [1.35, -0.8, 0.5],
]

const clusters: Shape = (i, _n, random, out) => {
  const center = CLUSTER_CENTERS[i % CLUSTER_COUNT]
  const spread = 0.34
  out[0] = center[0] + gaussian(random) * spread
  out[1] = center[1] + gaussian(random) * spread
  out[2] = center[2] + gaussian(random) * spread
}

/** A floor of concentric rings, like a polar plot seen at a low angle. */
const polarGrid: Shape = (i, _n, random, out) => {
  const rings = 26
  const ring = Math.floor(random() * rings) + 1
  const radius = (ring / rings) * 6
  const angle = random() * Math.PI * 2
  const onSpoke = random() < 0.18
  const a = onSpoke
    ? (Math.round((angle / (Math.PI * 2)) * 24) / 24) * Math.PI * 2
    : angle
  const r = onSpoke ? random() * 6 : radius
  out[0] = Math.cos(a) * r
  out[1] = -0.2
  out[2] = Math.sin(a) * r
  void i
}

const torus: Shape = (i, _n, random, out) => {
  const dust = random() < 0.14
  const u = random() * Math.PI * 2
  const v = random() * Math.PI * 2
  if (dust) {
    // Sparse shell around the ring.
    const radius = 2.5 + random() * 0.5
    const phi = Math.acos(2 * random() - 1)
    out[0] = Math.sin(phi) * Math.cos(u) * radius
    out[1] = Math.cos(phi) * radius
    out[2] = Math.sin(phi) * Math.sin(u) * radius
    return
  }
  const major = 1.55
  const minor = 0.2 + gaussian(random) * 0.02
  out[0] = (major + minor * Math.cos(v)) * Math.cos(u)
  out[1] = minor * Math.sin(v)
  out[2] = (major + minor * Math.cos(v)) * Math.sin(u)
  void i
}

export type CloudData = {
  shapes: Float32Array[]
  /** xyz: unit-ish scatter direction, w: 0–1 seed. */
  random: Float32Array
  cluster: Float32Array
}

export function generateCloud(count: number): CloudData {
  const random = mulberry32(20240923)
  const generators: Shape[] = [
    surface,
    () => {},
    helix,
    clusters,
    polarGrid,
    torus,
  ]
  const shapes = generators.map(() => new Float32Array(count * 3))
  shapes[1] = lorenzTrajectory(count)

  const scratch = new Float32Array(3)
  generators.forEach((generate, shapeIndex) => {
    if (shapeIndex === 1) return
    const target = shapes[shapeIndex]
    for (let i = 0; i < count; i++) {
      generate(i, count, random, scratch)
      target.set(scratch, i * 3)
    }
  })

  const scatter = new Float32Array(count * 4)
  const cluster = new Float32Array(count)
  for (let i = 0; i < count; i++) {
    scatter[i * 4] = gaussian(random)
    scatter[i * 4 + 1] = gaussian(random)
    scatter[i * 4 + 2] = gaussian(random)
    scatter[i * 4 + 3] = random()
    cluster[i] = i % CLUSTER_COUNT
  }

  return { shapes, random: scatter, cluster }
}
