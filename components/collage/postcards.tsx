import type { CSSProperties } from "react"
import Image from "next/image"

// Prints from places, dropped in a loose pile; hovering one picks it up
const CARDS = [
  { src: "/postcards/yosemite.webp", alt: "Half Dome, Yosemite", place: "yosemite", land: false, x: 0, y: 46, r: -8 },
  { src: "/postcards/san-francisco.webp", alt: "The Golden Gate Bridge at night", place: "san francisco", land: false, x: 128, y: 0, r: 4 },
  { src: "/postcards/waterloo.webp", alt: "Sunset over snowy Waterloo rooftops", place: "waterloo", land: true, x: 232, y: 128, r: -3 },
  { src: "/postcards/amsterdam.webp", alt: "Boats on an Amsterdam canal", place: "amsterdam", land: false, x: 300, y: 8, r: 7 },
  { src: "/postcards/ufc.webp", alt: "Face-off at UFC Freedom 250 in Washington", place: "washington", land: false, x: 420, y: 70, r: -5 },
]

export default function Postcards() {
  return (
    <div className="postcards">
      {CARDS.map(({ src, alt, place, land, x, y, r }, i) => (
        <figure
          key={src}
          className={`postcard ${land ? "postcard-land" : ""}`}
          style={{ left: x, top: y, zIndex: i + 1, "--r": `${r}deg` } as CSSProperties}
        >
          <Image src={src} alt={alt} width={land ? 640 : 480} height={land ? 480 : 640} sizes={land ? "220px" : "160px"} />
          <figcaption>{place}</figcaption>
        </figure>
      ))}
    </div>
  )
}
