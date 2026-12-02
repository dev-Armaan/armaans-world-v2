import type { Metadata } from "next"
import Link from "next/link"
import PaperStrip from "@/components/collage/paper-strip"
import type { Face } from "@/lib/collage/face-css"

export const metadata: Metadata = {
  title: "Not found",
  robots: { index: false },
}

// "Lost", cut out letter by letter from four different magazines
const LETTERS: [string, Face, string, number][] = [
  ["L", "bodoni", "cream", -3],
  ["o", "fredoka", "red", 2],
  ["s", "alfa", "mustard", -1.5],
  ["t", "instri", "navy", 3],
]

export default function NotFound() {
  return (
    <div className="page flex flex-col justify-center min-h-[60vh]">
      <h1 className="lost" aria-label="Lost">
        {LETTERS.map(([ch, face, paper, rot]) => (
          <PaperStrip key={ch} seedText={`lost-${ch}`} face={face} paper={paper} rot={rot} torn={ch === "o" ? "tb" : ""}>
            {ch}
          </PaperStrip>
        ))}
      </h1>
      <p className="page-lede">this page fell out of the collage.</p>
      <div className="flex gap-4 mt-10">
        <Link href="/" className="tag">
          back home
        </Link>
        <Link href="/experiences" className="tag tag-dark">
          see the work
        </Link>
      </div>
    </div>
  )
}
