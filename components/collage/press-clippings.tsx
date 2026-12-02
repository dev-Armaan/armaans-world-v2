import Image from "next/image"
import { seedOf, stripPolygon } from "@/lib/collage/paper"

// watched.earth in the news: the Waterloo story, clipped out of the page, with CBC's piece pinned to it
const STORY = {
  href: "https://cs.uwaterloo.ca/news/waterloo-computer-science-students-satellite-platform",
  source: "University of Waterloo",
  date: "18.11.2026",
  headline: "Waterloo computer science student’s satellite platform attracts global audience",
  label: "University of Waterloo news, 18 November 2026: Waterloo computer science student’s satellite platform attracts global audience",
}

const CBC = {
  href: "https://www.cbc.ca/player/play/video/9.7426784",
  label: "CBC News video, 19 November 2026: UW student creates website that shows time-lapse satellite images",
}

const tear = (seed: string, torn: string) => ({ clipPath: stripPolygon(seedOf(seed), torn).poly })

export default function PressClippings() {
  return (
    <div className="press">
      <a href={STORY.href} target="_blank" rel="noopener noreferrer" className="press-cut press-story" aria-label={STORY.label}>
        <span className="press-sheet" aria-hidden="true" style={tear("uw-clip", "b")}>
          <span className="press-mast">
            <b>{STORY.source}</b>
            <span>{STORY.date}</span>
          </span>
          <span className="press-photo">
            <Image src="/press/uwaterloo-watched.webp" alt="" width={960} height={720} sizes="320px" />
          </span>
          <span className="press-headline">{STORY.headline}</span>
        </span>
      </a>
      <a href={CBC.href} target="_blank" rel="noopener noreferrer" className="press-cut press-cbc" aria-label={CBC.label}>
        <span className="press-sheet" aria-hidden="true" style={tear("cbc-clip", "r")}>
          <span className="press-play">▶</span> cbc news
        </span>
      </a>
    </div>
  )
}
