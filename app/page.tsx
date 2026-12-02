import HomeContent from "@/components/home-content"
import { getFeaturedProjects } from "@/lib/projects"

export default function Home() {
  const featured = getFeaturedProjects().map(({ slug, title, shortTitle, year, stat }) => ({
    slug,
    title: shortTitle ?? title,
    year,
    stat: stat ?? null,
  }))

  return <HomeContent featured={featured} />
}
