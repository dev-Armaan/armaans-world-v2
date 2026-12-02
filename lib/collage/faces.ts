import strips from "./strips.json"
import { getExperiences } from "@/lib/projects"
import { brandOf, type BrandColors } from "./brands"
import { type Face } from "./face-css"

export { FACE_CSS, type Face } from "./face-css"

const FACES: Face[] = ["bodoni", "alfa", "instri", "anton", "fredoka", "doto"]

/**
 * Every project gets its own variant: a face, and its brand's colours.
 * Featured projects keep the face of their homepage strip; the rest take turns.
 * Server-side only (it reads the project list); pass the result down to client components.
 */
export type Variant = { face: Face } & BrandColors

export function variantOf(slug: string): Variant {
  const strip = strips.strips.find((s) => s.key === slug)
  const i = Math.max(0, getExperiences().findIndex((e) => e.slug === slug))
  return { face: (strip?.face as Face) ?? FACES[i % FACES.length], ...brandOf(slug) }
}
