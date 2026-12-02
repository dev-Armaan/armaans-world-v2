// Shared cut-paper engine: seeded randomness, torn-edge outlines and paper surfaces.
// Lengths are in `em`, so a cutout scales with the font-size of its container.

export type Rng = (() => number) & {
  range: (lo: number, hi: number) => number
  pick: <T>(items: readonly T[]) => T
  chance: (p: number) => boolean
}

export function rng(seed: number): Rng {
  let a = seed >>> 0
  const next = () => {
    a |= 0
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
  const r = next as Rng
  r.range = (lo, hi) => lo + next() * (hi - lo)
  r.pick = (items) => items[Math.floor(next() * items.length)]
  r.chance = (p) => next() < p
  return r
}

/** Stable seed from a string, so a word always tears the same way */
export function seedOf(text: string) {
  let h = 2166136261
  for (let i = 0; i < text.length; i++) h = Math.imul(h ^ text.charCodeAt(i), 16777619)
  return h >>> 0
}

const em = (n: number) => `${+n.toFixed(2)}em`

/**
 * Outline of a cutout `w` by `h`: straight sides are hand-cut (corners nudged), torn sides
 * (any of "trbl") wander inward. `rim` is the same outline pushed back out along torn sides,
 * painted in the paper's pale core behind it.
 */
export function tilePolygon(R: Rng, w: number, h: number, torn: string) {
  const c: [number, number][] = [
    [R.range(0, 2), R.range(0, 2)],
    [w - R.range(0, 2), R.range(0, 2)],
    [w - R.range(0, 2), h - R.range(0, 2)],
    [R.range(0, 2), h - R.range(0, 2)],
  ]
  const pts: [number, number][] = []
  const rim: [number, number][] = []
  const side = (a: [number, number], b: [number, number], isTorn: boolean, inward: [number, number]) => {
    pts.push(a)
    rim.push(a)
    if (!isTorn) return
    const len = Math.hypot(b[0] - a[0], b[1] - a[1])
    const n = Math.max(3, Math.round(len / R.range(4, 7)))
    let walk = 2
    for (let k = 1; k < n; k++) {
      const t = k / n + R.range(-0.25, 0.25) / n
      walk = Math.max(0, Math.min(5, walk + R.range(-1.7, 1.7)))
      const rimW = R.range(1, 2.6)
      const d = rimW + walk + R.range(0, 1.2)
      const bx = a[0] + (b[0] - a[0]) * t
      const by = a[1] + (b[1] - a[1]) * t
      pts.push([bx + inward[0] * d, by + inward[1] * d])
      rim.push([bx + inward[0] * (d - rimW), by + inward[1] * (d - rimW)])
    }
  }
  side(c[0], c[1], torn.includes("t"), [0, 1])
  side(c[1], c[2], torn.includes("r"), [-1, 0])
  side(c[2], c[3], torn.includes("b"), [0, -1])
  side(c[3], c[0], torn.includes("l"), [1, 0])
  const poly = (ps: [number, number][]) => `polygon(${ps.map(([x, y]) => `${em(x)} ${em(y)}`).join(",")})`
  return { poly: poly(pts), rim: torn ? poly(rim) : "none" }
}

/**
 * Torn outline in percentages, for cutouts that size themselves to their text
 * (page headings and labels), so nothing has to be measured.
 */
export function stripPolygon(seed: number, torn: string) {
  const R = rng(seed)
  const pts: string[] = []
  const rim: string[] = []
  const p = (x: number, y: number) => `${x.toFixed(2)}% ${y.toFixed(2)}%`
  const edge = (from: [number, number], to: [number, number], isTorn: boolean, inward: [number, number], amp: [number, number]) => {
    pts.push(p(...from))
    rim.push(p(...from))
    if (!isTorn) return
    const n = 18
    for (let k = 1; k < n; k++) {
      const t = k / n
      const d = R.range(0.25, 1)
      const x = from[0] + (to[0] - from[0]) * t
      const y = from[1] + (to[1] - from[1]) * t
      pts.push(p(x + inward[0] * d * amp[0], y + inward[1] * d * amp[1]))
      rim.push(p(x + inward[0] * d * amp[0] * 0.35, y + inward[1] * d * amp[1] * 0.35))
    }
  }
  const j = () => R.range(0, 1.2)
  const corners: [number, number][] = [[j(), j() * 2], [100 - j(), j() * 2], [100 - j(), 100 - j() * 2], [j(), 100 - j() * 2]]
  edge(corners[0], corners[1], torn.includes("t"), [0, 1], [0, 9])
  edge(corners[1], corners[2], torn.includes("r"), [-1, 0], [2.2, 0])
  edge(corners[2], corners[3], torn.includes("b"), [0, -1], [0, 9])
  edge(corners[3], corners[0], torn.includes("l"), [1, 0], [2.2, 0])
  return { poly: `polygon(${pts.join(",")})`, rim: torn ? `polygon(${rim.join(",")})` : null }
}

/** The paper colours, measured from the README banner (plus a few extras for variety) */
export const PAPERS: Record<string, readonly [string, "dark" | "light"]> = {
  cream: ["#DDD5C7", "dark"], news: ["#D2CEC4", "dark"], white: ["#ECE9E2", "dark"], white2: ["#EAE6DE", "dark"],
  kraft: ["#AD8153", "dark"], mustard: ["#DAA829", "dark"], blush: ["#E5BCA5", "dark"], sky: ["#BDC7C3", "dark"],
  sage: ["#B7C3A1", "dark"], orange: ["#E0652D", "dark"], red: ["#C4392F", "light"], red2: ["#B8372E", "light"],
  navy: ["#283A78", "light"], charcoal: ["#39383D", "light"], black: ["#1A1918", "light"], teal: ["#1E5F5C", "light"],
}

export const INK: Record<string, string> = {
  dark: "#201A18", light: "#F6F0E6", red: "#C5372C", navy: "#233878", mustard: "#E1B12F", blush: "#E8BEAD", cream: "#E7DFCF",
}

/** Torn paper shows its pale core: barely lighter on light stock, near-white fibres on dark stock */
export function rimColor(paper: string) {
  const [hex, tone] = PAPERS[paper]
  if (tone === "light") return "#E4DED2"
  const c = [1, 3, 5].map((k) => parseInt(hex.slice(k, k + 2), 16))
  return "#" + c.map((v) => Math.round(v + (255 - v) * 0.38).toString(16).padStart(2, "0")).join("")
}
