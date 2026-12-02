import Link from "next/link"
import PaperStrip from "@/components/collage/paper-strip"

const skills = [
  { label: "languages", items: ["python", "java", "typescript", "go", "c++", "rust", "c", "c#", "kotlin", "swift", "sql", "javascript"] },
  { label: "frameworks", items: ["react", "next.js", "node.js", "spring boot", "fastapi", "flask", "angular", "three.js"] },
  { label: "infrastructure", items: ["kubernetes", "docker", "terraform", "kafka", "redis", "postgresql", "grpc", "graphql", "aws", "gcp", "azure", "datadog", "linux"] },
  { label: "machine learning", items: ["pytorch", "tensorflow", "scikit-learn", "pandas", "numpy", "opencv"] },
]

// Newest first
const roles = [
  { title: "Software Engineer", company: "shopify", period: "2026 – present", slug: "shopify" },
  { title: "Software Engineer", company: "ford", period: "2026", slug: "ford" },
  { title: "Member of Technical Staff", company: "baba", period: "2025 – 2026", slug: "baba" },
  { title: "Software Engineer", company: "watonomous", period: "2025", slug: "watonomous" },
  { title: "Software Engineer", company: "environment and climate change canada", period: "2025", slug: "govcanada" },
  { title: "Founder & CEO", company: "landingx", period: "2024", slug: "landingx" },
  { title: "Sensei & Camp Leader", company: "code ninjas", period: "2024", slug: "codeninjas" },
  { title: "AI Innovator", company: "tks (the knowledge society)", period: "2023 – 2024", slug: "tks" },
  { title: "Curriculum Developer", company: "hippocampus learning", period: "2022", slug: "hippocampus" },
]

export default function AboutContent() {
  return (
    <div className="page">
      <PaperStrip as="h1" seedText="about" face="bodoni" paper="blush" rot={1.5} torn="t" className="page-title">
        about
      </PaperStrip>
      <p className="about-lede">constantly building my way in and out of trouble</p>

      <div className="about-grid">
        <div>
          <section>
            <h2>background</h2>
            <p>
              i&apos;ve been building software for 5 years, starting with simple web apps and slowly moving into
              machine learning, infrastructure, and systems work. the common thread isn&apos;t a specific domain,
              it&apos;s intentionally throwing myself into places where i&apos;m learning faster than i&apos;m
              comfortable with.
            </p>
            <p>
              i gravitate toward fast-paced teams and high-ownership roles: student engineering teams, federal research
              groups, early-stage startups, and my own company. i like being slightly in over my head, taking on
              ambiguous problems, and using that discomfort as fuel to grow, learn as much as i can, and keep leveling
              up how i think, build, and work with others.
            </p>
          </section>

          <section className="mt-14">
            <h2>skills</h2>
            <dl className="skills">
              {skills.map(({ label, items }) => (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd>{items.join(", ")}</dd>
                </div>
              ))}
            </dl>
          </section>
        </div>

        <section>
          <h2>experience</h2>
          <ol className="roles">
            {roles.map((role) => {
              const body = (
                <>
                  <span className="role-when">{role.period}</span>
                  <span className="role-title">{role.title}</span>
                  <span className="role-co">{role.company}</span>
                </>
              )
              return (
                <li key={`${role.company}-${role.period}`}>
                  {role.slug ? <Link href={`/${role.slug}`}>{body}</Link> : <div className="role">{body}</div>}
                </li>
              )
            })}
          </ol>
        </section>
      </div>
    </div>
  )
}
