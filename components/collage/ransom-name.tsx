import type { CSSProperties } from "react"
import nameData from "@/lib/collage/name.json"

type Tile = (typeof nameData.tiles)[number]

const geo = (t: Tile): CSSProperties => ({
  width: `${t.w}em`,
  height: `${t.h}em`,
  margin: `${-t.h / 2}em 0 0 ${-t.w / 2}em`,
  transform: `rotate(${t.rot}deg)`,
})

/**
 * The README banner as cut paper: the same tiles the intro lands on, with the letters traced
 * from the banner itself. Sized by its font-size (1em = one design unit); switches to two rows
 * below 760px, like the intro.
 */
export default function RansomName({ className = "", oneRow = false, ...rest }: { className?: string; oneRow?: boolean } & Record<`data-${string}`, string | boolean>) {
  const { tiles, wide, narrow, boxWide: W, boxNarrow: N } = nameData
  return (
    <span
      className={`rn ${oneRow ? "rn-one-row" : ""} ${className}`}
      role="img"
      aria-label="Armaan Gupta"
      style={{ "--bw": `${W.w}em`, "--bh": `${W.h}em`, "--nbw": `${N.w}em`, "--nbh": `${N.h}em` } as CSSProperties}
      {...rest}
    >
      {tiles.map((t, i) => (
        <span
          key={i}
          className="rn-t"
          aria-hidden="true"
          style={{
            "--x": `${(wide[i].x - W.minX).toFixed(2)}em`,
            "--y": `${(wide[i].y - W.minY).toFixed(2)}em`,
            "--nx": `${(narrow[i].x - N.minX).toFixed(2)}em`,
            "--ny": `${(narrow[i].y - N.minY).toFixed(2)}em`,
            zIndex: t.z,
          } as CSSProperties}
        >
          <span className="rn-s">
            {t.rim !== "none" && <span className="rn-m" style={{ ...geo(t), background: t.rimColor, clipPath: t.rim }} />}
            <span
              className="rn-p"
              style={{
                ...geo(t),
                backgroundColor: t.bg,
                backgroundImage: t.layers.image,
                backgroundSize: t.layers.size,
                backgroundPosition: t.layers.position,
                backgroundRepeat: t.layers.repeat,
                backgroundBlendMode: t.layers.blend,
                clipPath: t.poly,
              }}
            >
              <span
                className="rn-g"
                style={{ left: `${t.glyph.x}em`, top: `${t.glyph.y}em`, width: `${t.glyph.w}em`, height: `${t.glyph.h}em`, backgroundImage: `url(${t.glyph.src})` }}
              />
            </span>
          </span>
        </span>
      ))}
    </span>
  )
}
