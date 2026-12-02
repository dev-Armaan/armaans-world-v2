import type { CSSProperties } from "react"
import strips from "@/lib/collage/strips.json"
import { FACE_CSS, type Face } from "@/lib/collage/face-css"
import { brandOf, rimOf } from "@/lib/collage/brands"
import Dotted from "@/components/collage/dotted"

export type StripData = (typeof strips.strips)[number]

/** One of the homepage's magazine words, exactly as composed in the collage (sized in sheet units), cut from its brand's paper */
export default function CollageStrip({ s }: { s: StripData }) {
  const { paper, ink, dot } = brandOf(s.key)
  return (
    <span className="cs" style={{ width: `${s.w}em`, height: `${s.h}em`, transform: `rotate(${s.rot}deg)` } as CSSProperties}>
      {s.rim && <span className="cs-rim" aria-hidden="true" style={{ background: rimOf(paper), clipPath: s.rim }} />}
      <span
        className="cs-paper"
        style={{
          backgroundColor: paper,
          backgroundImage: s.layers.image ?? undefined,
          backgroundSize: s.layers.size ?? undefined,
          backgroundPosition: s.layers.position ?? undefined,
          backgroundRepeat: s.layers.repeat ?? undefined,
          backgroundBlendMode: s.layers.blend ?? undefined,
          clipPath: s.poly ?? undefined,
        }}
      >
        <span
          className="cs-word"
          style={{ ...FACE_CSS[s.face as Face], fontSize: `${s.size}em`, left: s.text.left ?? undefined, top: s.text.top ?? undefined, color: ink }}
        >
          <Dotted text={s.word} dot={dot} />
        </span>
      </span>
    </span>
  )
}
