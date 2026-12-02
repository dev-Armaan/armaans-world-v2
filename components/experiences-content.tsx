import type { CSSProperties } from "react"
import Link from "next/link"
import Image from "next/image"
import PaperStrip from "@/components/collage/paper-strip"
import PressClippings from "@/components/collage/press-clippings"
import { FACE_CSS, type Face } from "@/lib/collage/face-css"

export type ExperienceRow = {
  slug: string
  title: string
  summary: string
  type: string
  year: string
  image: string
  imageFit: "cover" | "contain"
  face: Face
  color: string
}

// Every project is a variant: its title set in its own face and colour, like the letters of the name
export default function ExperiencesContent({ experiences }: { experiences: ExperienceRow[] }) {
  return (
    <div className="page">
      <header className="page-head">
        <div>
          <PaperStrip as="h1" seedText="work" face="alfa" paper="mustard" rot={-2} torn="r" className="page-title">
            work
          </PaperStrip>
          <p className="page-lede">internships, projects and programs, newest first.</p>
        </div>
        <aside className="page-aside" aria-label="watched.earth in the press">
          <PressClippings />
        </aside>
      </header>

      <ol className="work-list">
        {experiences.map((e) => (
          <li key={e.slug}>
            <Link href={`/${e.slug}`} className="work-row">
              <span className="work-year">{e.year}</span>
              <span className="work-title" style={{ ...FACE_CSS[e.face], color: e.color } as CSSProperties}>
                {e.title}
              </span>
              <span className="work-meta">
                <span className="work-type">{e.type}</span>
                {e.summary}
              </span>
              <span className="work-photo" aria-hidden="true">
                <Image
                  src={e.image}
                  alt=""
                  width={460}
                  height={288}
                  sizes="230px"
                  style={{ objectFit: e.imageFit }}
                />
              </span>
            </Link>
          </li>
        ))}
      </ol>
    </div>
  )
}
