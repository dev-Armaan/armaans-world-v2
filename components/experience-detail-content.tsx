import type { CSSProperties } from "react"
import Image from "next/image"
import Link from "next/link"
import { ArrowLeft, Github, ExternalLink } from "lucide-react"
import ZoomableImage from "@/components/zoomable-image"
import PaperStrip from "@/components/collage/paper-strip"
import Dotted from "@/components/collage/dotted"
import { FACE_CSS, type Face } from "@/lib/collage/face-css"
import type { ContentBlock, Project, YouTubeBlock } from "@/lib/projects"

const getYouTubeVideoId = (url: string): string => {
  const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/
  const match = url.match(regExp)
  return match && match[2].length === 11 ? match[2] : url
}

const YouTubeEmbed = ({ videoId, title, caption }: YouTubeBlock) => (
  <figure className="max-w-3xl">
    <div className="relative pb-[56.25%] h-0 overflow-hidden">
      <iframe
        src={`https://www.youtube-nocookie.com/embed/${getYouTubeVideoId(videoId)}`}
        loading="lazy"
        title={title}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
        className="absolute top-0 left-0 w-full h-full border-0"
      />
    </div>
    {caption && <figcaption>{caption}</figcaption>}
  </figure>
)

// Prose keeps a readable measure; media sits wider, and wider still when it earns it
const Block = ({ block }: { block: ContentBlock }) => {
  switch (block.type) {
    case "text":
      return <p>{block.content}</p>
    case "youtube":
      return <YouTubeEmbed {...block} />
    case "image": {
      const { fullWidth, narrow, caption, ...picture } = block
      const sizes = fullWidth ? "(min-width: 1024px) 1024px, 100vw" : undefined
      return (
        <figure className={fullWidth ? "max-w-5xl" : "max-w-3xl"}>
          {narrow ? (
            <>
              <ZoomableImage {...narrow} className="sm:hidden" />
              <ZoomableImage {...picture} sizes={sizes} className="hidden sm:block" />
            </>
          ) : (
            <ZoomableImage {...picture} sizes={sizes} />
          )}
          {caption && <figcaption>{caption}</figcaption>}
        </figure>
      )
    }
    case "gallery":
      return (
        <figure className="max-w-5xl">
          <div className="flex flex-col gap-3 sm:flex-row md:gap-4">
            {block.items.map((picture) => (
              // Growing each picture by its aspect ratio lands them all on one height
              <div key={picture.src} className="min-w-0 sm:flex-[var(--ratio)_1_0%]" style={{ "--ratio": picture.width / picture.height } as CSSProperties}>
                <ZoomableImage {...picture} sizes="(min-width: 640px) 50vw, 100vw" />
              </div>
            ))}
          </div>
          {block.caption && <figcaption>{block.caption}</figcaption>}
        </figure>
      )
  }
}

type ProjectLink = { slug: string; title: string; face: Face; color: string }

const demoLabel = (url: string) => {
  if (/youtu\.?be/.test(url)) return "watch demo"
  if (url.includes("devpost.com")) return "view on devpost"
  return "visit site"
}

interface ExperienceDetailContentProps {
  project: Project
  title: string
  face: Face
  /** the project's brand paper and ink */
  colors: { paper: string; ink: string; dot?: string }
  previous: ProjectLink | null
  next: ProjectLink | null
}

export default function ExperienceDetailContent({ project, title, face, colors, previous, next }: ExperienceDetailContentProps) {
  return (
    <article className="page">
      <Link href="/experiences" className="inline-flex items-center gap-2 text-[14px] text-[var(--dust)] hover:text-[var(--ink)] transition-colors">
        <ArrowLeft className="h-4 w-4" />
        all work
      </Link>

      <div className="detail-head">
        <div>
          <PaperStrip
            as="h1"
            seedText={title}
            face={face}
            colors={colors}
            rot={-1.5}
            torn="b"
            className="detail-title"
            style={{ fontSize: title.length <= 8 ? "clamp(44px, 6vw, 88px)" : title.length <= 14 ? "clamp(34px, 4.4vw, 64px)" : "clamp(28px, 3.4vw, 50px)" }}
          >
            <Dotted text={title} dot={colors.dot} />
          </PaperStrip>
          <p className="detail-sub">{project.subtitle}</p>
          <div className="detail-meta">
            <span>
              {project.year}, {project.type}
            </span>
            {project.stat && (
              <PaperStrip seedText={project.stat} typed rot={1} style={{ fontSize: 15 }}>
                {project.stat}
              </PaperStrip>
            )}
          </div>
          {(project.repoUrl || project.demoUrl) && (
            <div className="detail-links">
              {project.demoUrl && (
                <a href={project.demoUrl} target="_blank" rel="noopener noreferrer" className="tag">
                  <ExternalLink className="h-4 w-4" />
                  {demoLabel(project.demoUrl)}
                </a>
              )}
              {project.repoUrl && (
                <a href={project.repoUrl} target="_blank" rel="noopener noreferrer" className="tag tag-dark">
                  <Github className="h-4 w-4" />
                  {project.repoUrl.includes("github.com") ? "view repo" : "view portfolio"}
                </a>
              )}
            </div>
          )}
          <ul className="detail-highlights">
            {project.contents.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>

        <figure className="taped">
          <div className="relative aspect-[4/3] overflow-hidden bg-[#1c1a18]">
            <Image
              src={project.image}
              alt={`${project.title}: ${project.subtitle}`}
              fill
              priority
              sizes="(min-width: 900px) 45vw, 100vw"
              className={project.imageFit === "contain" ? "object-contain" : "object-cover"}
            />
          </div>
        </figure>
      </div>

      <div className="prose">
        <h2 className="sr-only">Write-up</h2>
        {project.descriptionBlocks.map((block, index) => (
          <Block key={index} block={block} />
        ))}
      </div>

      <nav aria-label="More work" className="pager">
        {previous ? (
          <Link href={`/${previous.slug}`}>
            previous
            <span style={{ ...FACE_CSS[previous.face], color: previous.color }}>{previous.title}</span>
          </Link>
        ) : (
          <span />
        )}
        {next && (
          <Link href={`/${next.slug}`} className="text-right">
            next
            <span style={{ ...FACE_CSS[next.face], color: next.color }}>{next.title}</span>
          </Link>
        )}
      </nav>
    </article>
  )
}
