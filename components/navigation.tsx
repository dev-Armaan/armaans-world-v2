"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import RansomName from "@/components/collage/ransom-name"
import { pages } from "@/lib/site"

export default function Navigation({ workSlugs }: { workSlugs: string[] }) {
  const pathname = usePathname()
  const isHome = pathname === "/"
  // Experience pages live at the root (/ford, /baba, ...), so those count as work too
  const active = workSlugs.includes(pathname.slice(1)) ? "/experiences" : pathname

  return (
    <header className="site-nav">
      {/* the home page shows the full name; everywhere else it shrinks into the corner */}
      {isHome ? (
        <span />
      ) : (
        <Link href="/" className="nav-name" aria-label="Armaan Gupta, home">
          <RansomName oneRow />
        </Link>
      )}
      <nav aria-label="Main">
        {pages
          .filter((p) => p.path !== "/")
          .map(({ path, label }) => (
            <Link key={path} href={path} aria-current={!isHome && active === path ? "page" : undefined}>
              {label}
            </Link>
          ))}
      </nav>
    </header>
  )
}
