// Generates the intro: letters arrive one at a time, flicker through typefaces, cases, papers,
// ink colours and sizes, then come to rest on the README layout. Every frame is planned
// up front on a 24fps grid, knowing what the other letters show, so no two letters ever share
// a typeface and neighbouring cutouts never share a paper.
import nameData from "./name.json"
import fontData from "./intro-fonts.json"
import { INK, PAPERS, rimColor, rng, tilePolygon, type Rng } from "./paper"

export const FRAME = 1000 / 24
export const TIMING = { first: 160, step: 150, wordGap: 90, flickerOn: 800, hold: 550 }

type PoolFont = { id: string; family: string; src: string; weight: number; style: string; fvs: string | null; group: string }
type Metric = { fa: number; fd: number; g: Record<string, number[]> }

export const POOL = fontData.pool as PoolFont[]
const FONT = Object.fromEntries(POOL.map((f) => [f.id, f])) as Record<string, PoolFont>
const METRICS = fontData.metrics as Record<string, Metric>
const ILLEGIBLE = fontData.illegible as Record<string, string>
const TILES = nameData.tiles
const NAME = TILES.map((t) => t.final)
const FINAL_FONTS = new Set(NAME.map((f) => f.font))
const WORD_OF = TILES.map((_, i) => (i >= 6 ? 1 : 0))

export type Look = {
  hidden?: boolean
  w: number; h: number; rot: number; scale: number; dx: number; dy: number; z: number; lift: boolean
  paper: string; bg: string; image: string; size: string; position: string; repeat: string; blend: string
  poly: string; rim: string; rimColor: string
  font?: string
  glyph?: { text: string; family: string; weight: number; style: string; fvs: string | null; size: number; x: number; y: number; color: string }
  img?: { src: string; x: number; y: number; w: number; h: number }
}
export type Keyframe = Look & { t: number }

const em = (n: number) => `${+n.toFixed(2)}em`
const desc = (ch: string) => "gpqyj".includes(ch)
const xh = (ch: string) => ch === ch.toLowerCase() && !"bdfhklt".includes(ch)
const lum = (hex: string) => {
  const c = [1, 3, 5].map((k) => parseInt(hex.slice(k, k + 2), 16) / 255).map((v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4))
  return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]
}
const legible = (font: string, glyph: string) => !(ILLEGIBLE[font] || "").includes(glyph)
// a letter may flicker through any face except the ones other letters will land on
const fontsFor = (i: number) => POOL.map((p) => p.id).filter((id) => !FINAL_FONTS.has(id) || NAME[i].font === id)

function paperLayers(paper: string, h: number, rules: boolean, halftone: boolean, texX: number, texY: number) {
  const [bg, tone] = PAPERS[paper]
  const onDark = tone === "light"
  const image: string[] = [], size: string[] = [], position: string[] = [], repeat: string[] = [], blend: string[] = []
  if (rules) {
    const c = onDark ? "rgba(243,238,228,.75)" : "rgba(32,26,24,.85)"
    image.push(`linear-gradient(${c},${c})`, `linear-gradient(${c},${c})`)
    size.push("100% 0.9em", "100% 2.2em")
    position.push(`0 ${em(h - 13)}`, `0 ${em(h - 8)}`)
    repeat.push("no-repeat", "no-repeat")
    blend.push("normal", "normal")
  }
  if (halftone) {
    const c = onDark ? "rgba(255,255,255,.13)" : "rgba(0,0,0,.13)"
    image.push(`radial-gradient(circle,${c} 0.95em,transparent 1.15em)`)
    size.push("4.2em 4.2em")
    position.push(`${em(texX % 4)} ${em(texY % 4)}`)
    repeat.push("repeat")
    blend.push("normal")
  }
  image.push("var(--paper)")
  size.push("var(--paper-size)")
  position.push(`${em(texX)} ${em(texY)}`)
  repeat.push("repeat")
  blend.push("soft-light")
  return { bg, image: image.join(","), size: size.join(","), position: position.join(","), repeat: repeat.join(","), blend: blend.join(",") }
}

type Spec = {
  ch: string; upper: boolean; font: string; paper: string; ink: string; inkH: number; maxInkW?: number
  padL: number; padR: number; padT: number; padB: number; minAspect: number; rot: number; dx: number; dy: number
  torn: string; rules: boolean; halftone: boolean; texX: number; texY: number; z: number
}

// Size a cutout around its letter: the paper hugs the glyph's ink box plus padding
function cutout(R: Rng, s: Spec): Look {
  const glyph = s.upper ? s.ch.toUpperCase() : s.ch.toLowerCase()
  const m = METRICS[s.font]
  const [l, r, t, b] = m.g[glyph]
  const gw = r - l, gh = b - t
  let size = s.inkH / gh
  if (s.maxInkW && gw * size > s.maxInkW) size = s.maxInkW / gw
  let w = gw * size + s.padL + s.padR
  const h = gh * size + s.padT + s.padB
  let extra = 0
  if (w < h * s.minAspect) { extra = (h * s.minAspect - w) / 2; w = h * s.minAspect }
  const x0 = s.padL + extra - l * size
  const top = s.padT - t * size - (size * (1 + m.fa - m.fd)) / 2
  const shape = tilePolygon(R, w, h, s.torn)
  const F = FONT[s.font]
  return {
    w, h, rot: s.rot, scale: 1, dx: s.dx, dy: s.dy, z: s.z, lift: false, paper: s.paper,
    ...paperLayers(s.paper, h, s.rules, s.halftone, s.texX, s.texY),
    poly: shape.poly, rim: shape.rim, rimColor: rimColor(s.paper), font: s.font,
    glyph: { text: glyph, family: F.family, weight: F.weight, style: F.style, fvs: F.fvs, size, x: x0, y: top, color: INK[s.ink] },
  }
}

function finalLook(i: number): Look {
  const t = TILES[i]
  return {
    w: t.w, h: t.h, rot: t.rot, scale: 1, dx: 0, dy: 0, z: t.z, lift: false, paper: t.paper, bg: t.bg,
    image: t.layers.image, size: t.layers.size, position: t.layers.position, repeat: t.layers.repeat, blend: t.layers.blend,
    poly: t.poly, rim: t.rim, rimColor: t.rimColor, font: t.final.font, img: t.glyph,
  }
}

function pickFont(R: Rng, i: number, upper: boolean, prev: Look | null, others: Look[]) {
  const glyph = upper ? NAME[i].ch.toUpperCase() : NAME[i].ch.toLowerCase()
  const taken = new Set(others.map((o) => o.font))
  let c = fontsFor(i).filter((id) => legible(id, glyph) && !taken.has(id) && id !== prev?.font)
  if (!c.length) c = fontsFor(i).filter((id) => legible(id, glyph) && id !== prev?.font)
  return R.pick(c)
}

function pickPaper(R: Rng, i: number, prev: Look | null, others: Look[], left: Look | null, right: Look | null) {
  const counts: Record<string, number> = {}
  for (const o of others) counts[o.paper] = (counts[o.paper] || 0) + 1
  const near = new Set([left?.paper, right?.paper, TILES[i - 1]?.paper, TILES[i + 1]?.paper])
  const ids = Object.keys(PAPERS)
  const ok = (p: string, strict: boolean) =>
    p !== prev?.paper && !near.has(p) && (counts[p] || 0) < 2 &&
    (!strict || !prev || Math.abs(lum(PAPERS[p][0]) - lum(PAPERS[prev.paper][0])) <= 0.55)
  let c = ids.filter((p) => ok(p, true))
  if (!c.length) c = ids.filter((p) => ok(p, false))
  return R.pick(c.length ? c : ids)
}

function flicker(R: Rng, i: number, prev: Look | null, others: Look[], left: Look | null, right: Look | null, arriving: boolean): Look {
  const F = NAME[i]
  const upper = R.chance(0.5)
  const ch = upper ? F.ch.toUpperCase() : F.ch.toLowerCase()
  const font = pickFont(R, i, upper, prev, others)
  const paper = pickPaper(R, i, prev, others, left, right)
  const tone = PAPERS[paper][1]
  const inkName = tone === "dark" ? R.pick(["dark", "dark", "dark", "dark", "dark", "red", "navy"]) : R.pick(["light", "light", "light", "light", "cream", "mustard", "blush"])
  // sizes vary, but a cutout never grows much past its own lane, so neighbours barely overlap
  const size = R.pick([0.86, 0.93, 1, 1, 1, 1.06])
  const crop = R.chance(0.12) ? R.pick(["l", "r", "t", "b"]) : ""
  const pad = (side: string, lo: number, hi: number) => (crop === side ? -R.range(1, 4) : R.range(lo, hi) * size)
  const torn = ["t", "r", "b", "l"].filter(() => R.chance(0.3)).join("")
  const padL = pad("l", 7, 15), padR = pad("r", 7, 15)
  const look = cutout(R, {
    ch: F.ch, upper, font, paper, ink: inkName === "red" && paper === "red" ? "dark" : inkName,
    inkH: (desc(ch) ? 70 : xh(ch) ? R.range(46, 58) : R.range(58, 72)) * size,
    maxInkW: Math.max(18, TILES[i].w * 1.02 - Math.max(0, padL) - Math.max(0, padR)),
    padL, padR, padT: pad("t", xh(ch) ? 16 : 8, xh(ch) ? 26 : 18), padB: pad("b", 8, 18),
    minAspect: 0.5, rot: R.range(-5, 5), dx: R.range(-1.5, 1.5), dy: R.range(-7, 7), torn,
    rules: R.chance(0.08), halftone: R.chance(0.13), texX: R.range(0, 160), texY: R.range(0, 160), z: 1 + Math.floor(R() * 9),
  })
  // a letter lands with a small slap: lifted and a touch bigger for its first frame
  return arriving ? { ...look, scale: 1.06, lift: true, z: 20 } : look
}

export type Intro = { letters: Keyframe[][]; stopAt: number; exit: number }

/**
 * How the letters come to rest:
 * - together: every letter lands on the same frame
 * - wave: each flickers for about the same time, so they land in reading order, a beat apart
 * - scatter: they land one by one in a random order, evenly paced
 * - slowdown: like scatter, but each letter's flicker slows as it nears its landing, like a reel
 */
export type Settle = "together" | "wave" | "scatter" | "slowdown"

export function planIntro(seed = Date.now() % 100000, settle: Settle = "together"): Intro {
  const R = rng(seed)
  const T = TIMING
  const n = TILES.length
  const appear = TILES.map((_, i) => T.first + i * T.step + (WORD_OF[i] ? T.wordGap : 0))
  const q = (t: number) => Math.round(t / FRAME)
  const ap = appear.map(q)
  const last = appear[n - 1]
  // the frame each letter lands on
  let lock: number[]
  if (settle === "wave") {
    lock = appear.map((a) => q(a + 1150) + R.pick([-1, 0, 0, 1]))
  } else if (settle === "scatter" || settle === "slowdown") {
    const order = TILES.map((_, i) => i).sort(() => R() - 0.5)
    const from = last + (settle === "slowdown" ? 260 : 180)
    const span = settle === "slowdown" ? 1050 : 900
    lock = Array(n).fill(0)
    order.forEach((i, k) => {
      const p = k / (n - 1)
      // slowdown lands the first few far apart and the rest close together, like reels running down
      const at = from + span * (settle === "slowdown" ? 1 - (1 - p) ** 1.6 : p)
      lock[i] = q(at) + (k && k < n - 1 ? R.pick([-1, 0, 1]) : 0)
    })
  } else {
    lock = Array(n).fill(q(last + T.flickerOn))
  }
  const lk = Math.max(...lock)
  const next = [...ap]
  const cur: (Look | null)[] = Array(n).fill(null)
  const out: Keyframe[][] = Array.from({ length: n }, () => [])
  const seen = new Set<number>()
  for (let k = 0; k < lk; k++) {
    // a letter that has landed shows its final cutout, so the others steer clear of its face and paper
    for (let i = 0; i < n; i++) if (k === lock[i]) cur[i] = finalLook(i)
    const due: number[] = []
    for (let i = 0; i < n; i++) if (k < lock[i] && k >= ap[i] && k >= next[i]) due.push(i)
    due.sort(() => R() - 0.5)
    for (const i of due) {
      const others = cur.filter((c, j): c is Look => j !== i && !!c)
      const arriving = !seen.has(i)
      seen.add(i)
      const look = flicker(R, i, cur[i], others, cur[i - 1] ?? null, cur[i + 1] ?? null, arriving)
      cur[i] = look
      out[i].push({ t: k * FRAME, ...look })
      // after the slap frame, the same look settles flat
      if (arriving) out[i].push({ t: (k + 1) * FRAME, ...look, scale: 1, lift: false, z: 5 })
      const left = lock[i] - k
      next[i] = k + (settle === "slowdown" && left < 8 ? R.pick([4, 5]) : settle === "slowdown" && left < 16 ? R.pick([3, 4]) : R.pick([2, 2, 3, 3, 3]))
    }
  }
  const letters = out.map((st, i) => {
    const fin = finalLook(i)
    const at = lock[i] * FRAME
    return [
      { t: 0, ...fin, hidden: true },
      ...st,
      { t: at, ...fin, scale: R.range(1.03, 1.06), lift: true, z: 30 },
      { t: at + 2 * FRAME, ...fin, scale: 1.01 },
      { t: at + 3 * FRAME, ...fin },
    ]
  })
  const stopAt = lk * FRAME
  return { letters, stopAt, exit: stopAt + 3 * FRAME + T.hold }
}

export const NAME_LAYOUT = {
  wide: nameData.wide, narrow: nameData.narrow, boxWide: nameData.boxWide, boxNarrow: nameData.boxNarrow, total: nameData.total,
}
