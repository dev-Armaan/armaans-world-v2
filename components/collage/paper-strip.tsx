import type { CSSProperties, ReactNode } from "react"
import { PAPERS, INK, rimColor, seedOf, stripPolygon } from "@/lib/collage/paper"
import { rimOf } from "@/lib/collage/brands"
import { FACE_CSS, type Face } from "@/lib/collage/face-css"

type Props = {
  children: ReactNode
  /** text used to seed the tear, so the same words always tear the same way */
  seedText: string
  paper?: keyof typeof PAPERS
  /** a brand's own paper and ink, used instead of `paper` */
  colors?: { paper: string; ink: string }
  face?: Face
  /** "typed" sets the words in Courier, like a label from a typewriter */
  typed?: boolean
  torn?: string
  rot?: number
  className?: string
  style?: CSSProperties
  as?: "span" | "h1" | "h2" | "p"
}

/** Words cut out of a magazine: a torn strip of paper that sizes itself to its text */
export default function PaperStrip({ children, seedText, paper = "white", colors, face, typed = false, torn = "", rot = 0, className = "", style, as = "span" }: Props) {
  const shape = stripPolygon(seedOf(seedText), torn)
  const [bg, ink, rim] = colors ? [colors.paper, colors.ink, rimOf(colors.paper)] : [PAPERS[paper][0], INK[PAPERS[paper][1]], rimColor(paper)]
  const Tag = as
  const font: CSSProperties = typed
    ? { fontFamily: "var(--font-typed)", fontWeight: 400, fontStyle: "normal" }
    : face
      ? FACE_CSS[face]
      : {}
  return (
    <Tag className={`strip ${typed ? "strip-typed" : ""} ${className}`} style={{ "--rot": `${rot}deg`, ...style } as CSSProperties}>
      {shape.rim && <span className="strip-rim" aria-hidden="true" style={{ background: rim, clipPath: shape.rim }} />}
      <span className="strip-paper" aria-hidden="true" style={{ backgroundColor: bg, clipPath: shape.poly }} />
      <span className="strip-text" style={{ color: ink, ...font }}>
        {children}
      </span>
    </Tag>
  )
}
