"use client"

import Link from "next/link"
import Image from "next/image"
import { useState, type CSSProperties } from "react"
import strips from "@/lib/collage/strips.json"
import nameData from "@/lib/collage/name.json"
import Intro from "@/components/collage/intro"
import RansomName from "@/components/collage/ransom-name"
import CollageStrip from "@/components/collage/collage-strip"
import PaperStrip from "@/components/collage/paper-strip"

export type FeaturedProject = { slug: string; title: string; year: string; stat: string | null }

const { sheet } = strips

// The homepage is one sheet from the same collage as the name: each project is a word cut from
// a different magazine, pasted around it. After the intro hands the name over, the strips are
// slapped down one at a time.
export default function HomeContent({ featured }: { featured: FeaturedProject[] }) {
  const [stage, setStage] = useState<"intro" | "handoff" | "ready" | "static">("intro")
  const bySlug = Object.fromEntries(featured.map((p) => [p.slug, p]))

  return (
    <>
      <Intro
        onHandoff={() => setStage((s) => (s === "intro" ? "handoff" : s))}
        onDone={(played) => setStage(played ? "ready" : "static")}
      />

      <div className={`collage is-${stage}`} data-stage={stage}>
        <div className="collage-sheet" style={{ "--sheet-w": sheet.w, "--sheet-h": sheet.h } as CSSProperties}>
          <h1
            className="collage-name"
            style={{ left: `${(sheet.w - sheet.nameW) / 2}em`, top: `${sheet.nameTop}em`, "--name-k": sheet.nameW / nameData.boxWide.w, "--nbw-num": nameData.boxNarrow.w } as CSSProperties}
          >
            <RansomName data-collage-name="" />
          </h1>

          <div className="collage-typed" data-arrive="" style={{ top: `${sheet.typedTop}em`, "--k": strips.strips.length } as CSSProperties}>
            <PaperStrip as="p" seedText="cs + ai at waterloo" typed rot={-1}>
              cs + ai at waterloo. engineer at shopify.
            </PaperStrip>
          </div>

          <ul className="collage-strips" aria-label="Selected work">
            {strips.strips.map((s, k) => {
              const p = bySlug[s.key]
              return (
                <li
                  key={s.key}
                  className="collage-pk"
                  data-arrive=""
                  data-side={k < 3 ? "top" : "bottom"}
                  style={{ left: `${s.cx - s.w / 2}em`, top: `${s.cy - s.h / 2}em`, "--k": k } as CSSProperties}
                >
                  <Link href={`/${s.key}`} aria-label={`${s.word}${p?.stat ? `: ${p.stat}` : ""}`}>
                    <CollageStrip s={s} />
                    <span className="collage-cap" aria-hidden="true">
                      {p ? `${p.year}. ${(p.stat ?? p.title).split(" · ")[0]}` : ""}
                    </span>
                    <span className="collage-photo" aria-hidden="true">
                      <Image src={s.photo} alt="" width={500} height={312} sizes="250px" />
                    </span>
                  </Link>
                </li>
              )
            })}
          </ul>
        </div>
      </div>
    </>
  )
}
