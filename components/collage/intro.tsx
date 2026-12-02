"use client"

import { useEffect, useRef, useState } from "react"
import { flushSync } from "react-dom"
import nameData from "@/lib/collage/name.json"
import { NAME_LAYOUT, POOL, planIntro, type Keyframe, type Settle } from "@/lib/collage/intro-timeline"

const LETTERS = nameData.tiles.length
const LIFT = "drop-shadow(0 1.4em 1.2em rgba(0,0,0,.55)) drop-shadow(0 .3em .3em rgba(0,0,0,.5))"
const FLAT = "drop-shadow(0 .5em .5em rgba(0,0,0,.5)) drop-shadow(0 .15em .15em rgba(0,0,0,.45))"
const GLIDE_MS = 650

const markSeen = () => document.documentElement.setAttribute("data-intro-seen", "")
const ease = (x: number) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2)

function loadImage(src: string) {
  return new Promise<void>((resolve) => {
    const img = new Image()
    img.onload = img.onerror = () => resolve()
    img.src = src
  })
}

type Parts = { slot: HTMLDivElement; shadow: HTMLDivElement; rim: HTMLDivElement; tile: HTMLDivElement; glyph: HTMLSpanElement }

function paint(p: Parts, k: Keyframe) {
  if (k.hidden) {
    p.slot.style.visibility = "hidden"
    return
  }
  p.slot.style.visibility = "visible"
  p.slot.style.zIndex = String(k.z)
  p.shadow.style.filter = k.lift ? LIFT : FLAT
  for (const el of [p.rim, p.tile]) {
    el.style.width = `${k.w}em`
    el.style.height = `${k.h}em`
    el.style.margin = `${-k.h / 2 + k.dy}em 0 0 ${-k.w / 2 + k.dx}em`
    el.style.transform = `rotate(${k.rot}deg) scale(${k.scale})`
  }
  p.rim.style.background = k.rim !== "none" ? k.rimColor : "transparent"
  p.rim.style.clipPath = k.rim
  const t = p.tile.style
  t.backgroundColor = k.bg
  t.backgroundImage = k.image
  t.backgroundSize = k.size
  t.backgroundPosition = k.position
  t.backgroundRepeat = k.repeat
  t.backgroundBlendMode = k.blend
  t.clipPath = k.poly
  const g = p.glyph
  if (k.img) {
    g.textContent = ""
    g.style.fontSize = "1em"
    g.style.left = `${k.img.x}em`
    g.style.top = `${k.img.y}em`
    g.style.width = `${k.img.w}em`
    g.style.height = `${k.img.h}em`
    g.style.backgroundImage = `url(${k.img.src})`
  } else if (k.glyph) {
    const gl = k.glyph
    g.style.backgroundImage = "none"
    g.style.width = "auto"
    g.style.height = "auto"
    g.textContent = gl.text
    g.style.fontFamily = `"${gl.family}"`
    g.style.fontWeight = String(gl.weight)
    g.style.fontStyle = gl.style
    g.style.fontVariationSettings = gl.fvs ?? "normal"
    g.style.fontSize = `${gl.size}em`
    g.style.left = `${gl.x / gl.size}em`
    g.style.top = `${gl.y / gl.size}em`
    g.style.color = gl.color
  }
}

/**
 * The intro: the name arrives one cut-out letter at a time, flickers through variants, stops on
 * the README layout, then glides into the page's own copy of the name. Server-rendered as a
 * plain backdrop so the page never flashes; returning visitors and reduced-motion users never
 * see it (a pre-paint script in the layout marks them). Any click or key skips it.
 */
export default function Intro({ onHandoff, onDone }: { onHandoff: () => void; onDone: (played: boolean) => void }) {
  const [gone, setGone] = useState(false)
  const bg = useRef<HTMLDivElement>(null)
  const comp = useRef<HTMLDivElement>(null)
  const parts = useRef<Partial<Parts>[]>(Array.from({ length: LETTERS }, () => ({})))
  const handlers = useRef({ onHandoff, onDone })
  handlers.current = { onHandoff, onDone }

  useEffect(() => {
    if (document.documentElement.hasAttribute("data-intro-seen")) {
      setGone(true)
      handlers.current.onHandoff()
      handlers.current.onDone(false)
      return
    }
    try {
      sessionStorage.setItem("hasVisited", "true")
    } catch {}

    let raf = 0
    let finished = false
    let handedOff = false
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"

    const handoff = () => {
      if (handedOff) return
      handedOff = true
      handlers.current.onHandoff()
    }
    const finish = () => {
      if (finished) return
      finished = true
      cancelAnimationFrame(raf)
      document.body.style.overflow = previousOverflow
      // hand the page its arrival state and drop the overlay in one commit, then reveal the
      // page's name: the overlay's letters sit exactly on top of it, so the swap is invisible
      flushSync(() => {
        handoff()
        handlers.current.onDone(true)
        setGone(true)
      })
      markSeen()
    }
    window.addEventListener("pointerdown", finish)
    window.addEventListener("keydown", finish)

    const faces = document.createElement("style")
    faces.textContent = POOL.map(
      (f) => `@font-face{font-family:"${f.family}";src:url(${f.src}) format("woff2");font-weight:${f.weight};font-style:${f.style};font-display:block}`,
    ).join("")
    document.head.appendChild(faces)

    const ready = Promise.race([
      Promise.all([
        ...POOL.map((f) => document.fonts.load(`${f.style} ${f.weight} 40px "${f.family}"`, "AaRrMmNnGgUuPpTt").catch(() => [])),
        ...nameData.tiles.map((t) => loadImage(t.glyph.src)),
        loadImage("/collage/paper.webp"),
      ]),
      new Promise((resolve) => setTimeout(resolve, 2200)),
    ])

    const glide = (u: number, wide: boolean) => {
      const target = document.querySelector<HTMLElement>("[data-collage-name]")
      handoff()
      const W = window.innerWidth
      const H = window.innerHeight
      const box = wide ? NAME_LAYOUT.boxWide : NAME_LAYOUT.boxNarrow
      const r = target?.getBoundingClientRect()
      const uHero = r && r.width ? r.width / box.w : u
      const end = r ? { x: r.left - box.minX * uHero, y: r.top - box.minY * uHero, k: uHero / u } : { x: W / 2, y: H / 2, k: 1 }
      const start = performance.now()
      const step = (now: number) => {
        const p = Math.min(1, (now - start) / GLIDE_MS)
        const e = ease(p)
        if (comp.current) {
          comp.current.style.transform = `translate(${W / 2 + (end.x - W / 2) * e}px, ${H / 2 + (end.y - H / 2) * e}px) scale(${1 + (end.k - 1) * e})`
          if (!r) comp.current.style.opacity = String(1 - e)
        }
        if (bg.current) bg.current.style.opacity = String(1 - e)
        if (p < 1) raf = requestAnimationFrame(step)
        else finish()
      }
      raf = requestAnimationFrame(step)
    }

    ready.then(() => {
      if (finished || !comp.current) return
      // dev only: ?settle=wave&seed=42 previews other ways of landing the letters
      const params = process.env.NODE_ENV === "development" ? new URLSearchParams(window.location.search) : null
      const plan = planIntro(Number(params?.get("seed")) || undefined, (params?.get("settle") as Settle | null) ?? undefined)
      const W = window.innerWidth
      const H = window.innerHeight
      const wide = W > 760
      const slots = wide ? NAME_LAYOUT.wide : NAME_LAYOUT.narrow
      const u = wide ? Math.min((0.84 * W) / NAME_LAYOUT.total, (0.3 * H) / 120) : Math.min((0.9 * W) / 470, (0.15 * H) / 120)
      comp.current.style.fontSize = `${u}px`
      comp.current.style.transform = `translate(${W / 2}px, ${H / 2}px)`
      parts.current.forEach((p, i) => {
        p.slot!.style.left = `${slots[i].x}em`
        p.slot!.style.top = `${slots[i].y}em`
      })
      const at = new Array<number>(LETTERS).fill(-1)
      const t0 = performance.now()
      const tick = (now: number) => {
        const t = now - t0
        for (let i = 0; i < LETTERS; i++) {
          const ks = plan.letters[i]
          let k = at[i]
          while (k + 1 < ks.length && ks[k + 1].t <= t) k++
          if (k !== at[i]) {
            at[i] = k
            paint(parts.current[i] as Parts, ks[k])
          }
        }
        if (t >= plan.exit) glide(u, wide)
        else raf = requestAnimationFrame(tick)
      }
      raf = requestAnimationFrame(tick)
    })

    return () => {
      finished = true
      cancelAnimationFrame(raf)
      window.removeEventListener("pointerdown", finish)
      window.removeEventListener("keydown", finish)
      document.body.style.overflow = previousOverflow
      faces.remove()
    }
  }, [])

  if (gone) return null

  return (
    <div className="intro-overlay" aria-hidden="true">
      <div className="intro-bg" ref={bg}>
        <div className="intro-grain" />
        <div className="intro-vig" />
      </div>
      <div className="intro-comp" ref={comp}>
        {Array.from({ length: LETTERS }, (_, i) => (
          <div key={i} className="intro-slot" ref={(el) => { if (el) parts.current[i].slot = el }}>
            <div className="intro-sh" ref={(el) => { if (el) parts.current[i].shadow = el }}>
              <div className="intro-rim" ref={(el) => { if (el) parts.current[i].rim = el }} />
              <div className="intro-tile" ref={(el) => { if (el) parts.current[i].tile = el }}>
                <span className="intro-g" ref={(el) => { if (el) parts.current[i].glyph = el }} />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
