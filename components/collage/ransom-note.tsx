import type { CSSProperties } from "react"
import { INK, PAPERS, rimColor, rng, seedOf, tilePolygon } from "@/lib/collage/paper"
import { FACE_CSS, type Face } from "@/lib/collage/face-css"

// Each letter cut from a different magazine, like the name at the top of the page
const LOOKS: [Face, keyof typeof PAPERS, number][] = [
  ["bodoni", "mustard", 92],
  ["fredoka", "red", 84],
  ["anton", "white", 86],
  ["alfa", "navy", 80],
  ["instri", "blush", 96],
  ["doto", "sage", 78],
  ["bodoni", "kraft", 90],
]

/** A short message spelled out in cut-out letters; spaces become gaps */
export default function RansomNote({ text, className = "" }: { text: string; className?: string }) {
  const R = rng(seedOf(text))
  let k = 0
  return (
    <span className={`ransom ${className}`} aria-hidden="true">
      {[...text].map((ch, i) => {
        if (ch === " ") return <span key={i} className="ransom-gap" />
        const [face, paper, size] = LOOKS[k++ % LOOKS.length]
        const w = R.range(70, 82)
        const h = R.range(104, 116)
        const shape = tilePolygon(R, w, h, R.pick(["", "t", "b", "r", "l"]))
        const style = {
          width: `${w}em`,
          height: `${h}em`,
          "--r": `${R.range(-7, 7).toFixed(1)}deg`,
          "--dy": `${R.range(-9, 9).toFixed(1)}em`,
        } as CSSProperties
        return (
          <span key={i} className="ransom-tile" style={style}>
            {shape.rim !== "none" && <span className="ransom-layer" style={{ background: rimColor(paper), clipPath: shape.rim }} />}
            <span className="ransom-layer" style={{ backgroundColor: PAPERS[paper][0], clipPath: shape.poly }} />
            <span className="ransom-ch" style={{ ...FACE_CSS[face], fontSize: `${size}em`, color: INK[PAPERS[paper][1]] }}>
              {ch}
            </span>
          </span>
        )
      })}
    </span>
  )
}
