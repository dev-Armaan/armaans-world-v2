import { seedOf, stripPolygon } from "@/lib/collage/paper"

// watched.earth in the press, cut straight out of the pages that covered it
const T3N = {
  href: "https://t3n.de/news/satelliten-orbit-tool-1772584/",
  date: "15.11.2026",
  headline: "Diese Webseite zeigt dir, welche Satelliten über deinen Wohnort geflogen sind",
  label: "t3n Magazin, 15 November 2026: “This website shows you which satellites flew over where you live” (in German)",
}

const HN = {
  href: "https://news.ycombinator.com/item?id=50428907",
  title: "Show HN: Every satellite that passed over any place this week, and its photos",
  meta: "503 points · 89 comments",
  label: "Show HN on Hacker News: 503 points, 89 comments",
}

const tear = (seed: string, torn: string) => ({ clipPath: stripPolygon(seedOf(seed), torn).poly })

export default function PressClippings() {
  return (
    <div className="press">
      <a href={T3N.href} target="_blank" rel="noopener noreferrer" className="press-cut press-t3n" aria-label={T3N.label}>
        <span className="press-sheet" aria-hidden="true" style={tear("t3n-clip", "b")}>
          <span className="press-mast">
            <b>t3n</b>
            <span>{T3N.date}</span>
          </span>
          <span className="press-headline">{T3N.headline}</span>
        </span>
      </a>
      <a href={HN.href} target="_blank" rel="noopener noreferrer" className="press-cut press-hn" aria-label={HN.label}>
        <span className="press-sheet" aria-hidden="true" style={tear("hn-clip", "r")}>
          <span className="press-bar">Hacker News</span>
          <span className="press-hn-title">
            {HN.title} <small>(watched.earth)</small>
          </span>
          <span className="press-hn-meta">{HN.meta}</span>
        </span>
      </a>
    </div>
  )
}
