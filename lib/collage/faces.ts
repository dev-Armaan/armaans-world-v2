import strips from "./strips.json"
import { getExperiences } from "@/lib/projects"
import { brandOf, type BrandColors } from "./brands"
import { type Face } from "./face-css"

export { FACE_CSS, type Face } from "./face-css"

const FACES: Face[] = ["bodoni", "alfa", "instri", "anton", "fredoka", "doto"]

// Each project in its own brand's face: the font of its logo or site, or the nearest open-licence match
const BRAND_FACE: Partial<Record<string, Face>> = {
  watched: "serif",
  shopify: "figtree",
  ford: "norican",
  arxivisual: "geist",
  cagefantasy: "barlow",
  baba: "montalt",
  watonomous: "redhat",
  govcanada: "baskerville",
  assembl3d: "inter",
  codeninjas: "montserrat",
  tks: "archivo",
  hippocampus: "poppins",
  landingx: "stencil",
  v1world: "poppins",
}

/**
 * Every project gets its own variant: its brand's face and colours.
 * Projects without a brand face keep the face of their homepage strip, or take turns.
 * Server-side only (it reads the project list); pass the result down to client components.
 */
export type Variant = { face: Face } & BrandColors

export function variantOf(slug: string): Variant {
  const strip = strips.strips.find((s) => s.key === slug)
  const i = Math.max(0, getExperiences().findIndex((e) => e.slug === slug))
  return { face: BRAND_FACE[slug] ?? (strip?.face as Face) ?? FACES[i % FACES.length], ...brandOf(slug) }
}
