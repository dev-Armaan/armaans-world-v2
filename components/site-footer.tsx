"use client"

import { email, socials, OPEN_COMMAND_MENU } from "@/lib/site"

const links = [
  { label: "email", href: `mailto:${email}` },
  { label: "github", href: socials.github.href },
  { label: "linkedin", href: socials.linkedin.href },
  { label: "x", href: socials.x.href },
  { label: "resume", href: "/resume" },
]

export default function SiteFooter() {
  return (
    <footer className="site-foot">
      <span className="foot-links">
        {links.map(({ label, href }) => {
          const external = href.startsWith("http")
          return (
            <a key={label} href={href} target={external ? "_blank" : undefined} rel={external ? "noopener noreferrer" : undefined}>
              {label}
            </a>
          )
        })}
      </span>
      <span className="foot-links">
        <button
          type="button"
          onClick={() => window.dispatchEvent(new Event(OPEN_COMMAND_MENU))}
          className="hidden md:inline-flex items-center gap-2"
          aria-label="Open command menu"
        >
          <kbd>⌘K</kbd>
        </button>
        <span>armaan gupta, {new Date().getFullYear()}</span>
      </span>
    </footer>
  )
}
