"use client"

import { useState } from "react"
import PaperStrip from "@/components/collage/paper-strip"
import RansomNote from "@/components/collage/ransom-note"
import Postcards from "@/components/collage/postcards"
import { email, socials } from "@/lib/site"

const channels = [
  { label: "email", handle: email, href: `mailto:${email}` },
  { label: "linkedin", handle: socials.linkedin.handle, href: socials.linkedin.href },
  { label: "github", handle: socials.github.handle, href: socials.github.href },
  { label: "x", handle: socials.x.handle, href: socials.x.href },
]

export default function ContactContent() {
  const [copied, setCopied] = useState(false)

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email)
      setCopied(true)
      setTimeout(() => setCopied(false), 1600)
    } catch {
      window.location.href = `mailto:${email}`
    }
  }

  return (
    <div className="page">
      <header className="page-head">
        <PaperStrip as="h1" seedText="contact" face="fredoka" paper="sky" rot={-1.5} torn="l" className="page-title">
          contact
        </PaperStrip>
        <a href={`mailto:${email}`} className="page-aside say-hi" aria-label={`Say hi: email ${email}`}>
          <RansomNote text="say hi" />
        </a>
      </header>

      <div className="contact-body">
        <ul className="channels">
          {channels.map(({ label, handle, href }) => {
            const external = href.startsWith("http")
            return (
              <li key={label}>
                <a href={href} target={external ? "_blank" : undefined} rel={external ? "noopener noreferrer" : undefined}>
                  <span>{label}</span>
                  <span>{handle}</span>
                </a>
                {label === "email" && (
                  <button type="button" onClick={copyEmail} aria-live="polite">
                    {copied ? "copied" : "copy"}
                  </button>
                )}
              </li>
            )
          })}
        </ul>
        <Postcards />
      </div>
    </div>
  )
}
