import type { CSSProperties } from "react"
import strips from "@/lib/collage/strips.json"
import { FACE_CSS, type Face } from "@/lib/collage/face-css"

export type StripData = (typeof strips.strips)[number]

/** One of the homepage's magazine words, exactly as composed in the collage (sized in sheet units) */
export default function CollageStrip({ s }: { s: StripData }) {
  return (
    <span className="cs" style={{ width: `${s.w}em`, height: `${s.h}em`, transform: `rotate(${s.rot}deg)` } as CSSProperties}>
      {s.rim && <span className="cs-rim" aria-hidden="true" style={{ background: s.rimColor ?? undefined, clipPath: s.rim }} />}
      <span
        className="cs-paper"
        style={{
          backgroundColor: s.bg ?? undefined,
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
          style={{ ...FACE_CSS[s.face as Face], fontSize: `${s.size}em`, left: s.text.left ?? undefined, top: s.text.top ?? undefined, color: s.text.color ?? undefined }}
        >
          {s.word}
        </span>
      </span>
    </span>
  )
}
