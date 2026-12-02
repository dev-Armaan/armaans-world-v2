import strips from "./strips.json"
import { getExperiences } from "@/lib/projects"

import { type Face } from "./face-css"

export { FACE_CSS, type Face } from "./face-css"

const FACES: Face[] = ["bodoni", "alfa", "instri", "anton", "fredoka", "doto"]
// papers light enough to read as ink on the dark desk
const INKS = ["#ECE9E2", "#E0652D", "#DAA829", "#E5BCA5", "#BDC7C3", "#B7C3A1", "#DDD5C7"]
const PAPER_INK: Record<string, string> = { white2: "#ECE9E2", orange: "#E0652D", mustard: "#DAA829", navy: "#8FA0D8", sky: "#BDC7C3", blush: "#E5BCA5" }

/**
 * Every project gets its own variant: a face and a colour. Featured ones match their collage strip.
 * Server-side only (it reads the project list); pass the result down to client components.
 */
export type Variant = { face: Face; color: string; paper: string }

const PAPER_CYCLE = ["cream", "mustard", "blush", "sky", "orange", "white", "kraft", "sage"]

export function variantOf(slug: string): Variant {
  const strip = strips.strips.find((s) => s.key === slug)
  if (strip) return { face: strip.face as Face, color: PAPER_INK[strip.paper] ?? "#ECE9E2", paper: strip.paper }
  const i = Math.max(0, getExperiences().findIndex((e) => e.slug === slug))
  return { face: FACES[i % FACES.length], color: INKS[(i * 3) % INKS.length], paper: PAPER_CYCLE[i % PAPER_CYCLE.length] }
}
