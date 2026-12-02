"use client"

import { useEffect, useState } from "react"

const ZONE = "America/Toronto"

function postmarkNow() {
  const now = new Date()
  const time = new Intl.DateTimeFormat("en-CA", { timeZone: ZONE, hour: "2-digit", minute: "2-digit", hour12: false }).format(now)
  const date = new Intl.DateTimeFormat("en-GB", { timeZone: ZONE, day: "2-digit", month: "short", year: "2-digit" }).format(now)
  return { time, date: date.toUpperCase() }
}

/** A stamp for the letter you're about to send, cancelled with a Toronto postmark that keeps local time */
export default function Postage() {
  const [mark, setMark] = useState<{ time: string; date: string } | null>(null)

  useEffect(() => {
    setMark(postmarkNow())
    const id = setInterval(() => setMark(postmarkNow()), 20_000)
    return () => clearInterval(id)
  }, [])

  return (
    <div className="postage" role="img" aria-label={mark ? `Postmarked Toronto, ${mark.time} local time` : "Postmarked Toronto"}>
      <div className="stamp-shadow">
        <div className="stamp">
          <div className="stamp-art">
            <span className="stamp-rate">P</span>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/collage/glyphs/A.webp" alt="" width={444} height={488} />
            <span className="stamp-country">Canada</span>
          </div>
        </div>
      </div>
      <svg className="postmark" viewBox="0 0 260 130" aria-hidden="true">
        <defs>
          <path id="postmark-arc" d="M 22 65 A 43 43 0 1 1 108 65" />
          <path id="postmark-arc-low" d="M 18 65 A 47 47 0 0 0 112 65" />
        </defs>
        <circle cx="65" cy="65" r="56" />
        <circle cx="65" cy="65" r="35" />
        <text>
          <textPath href="#postmark-arc" startOffset="50%" textAnchor="middle">
            TORONTO · ON
          </textPath>
        </text>
        <text>
          <textPath href="#postmark-arc-low" startOffset="50%" textAnchor="middle" className="postmark-low">
            {mark?.date ?? ""}
          </textPath>
        </text>
        <text x="65" y="71" textAnchor="middle" className="postmark-time">
          {mark?.time ?? ""}
        </text>
        {[46, 58, 70, 82].map((y) => (
          <path key={y} d={`M 128 ${y} q 15 -7 30 0 t 30 0 t 30 0 t 30 0`} className="postmark-wave" />
        ))}
      </svg>
    </div>
  )
}
