import { getExperiences } from "@/lib/projects";
import { email, socials } from "@/lib/site";

export const dynamic = "force-static";

const BASE = "https://www.armaan.world";

// A plain-text index of the site for AI assistants (llmstxt.org), built from the same data as the pages
export function GET() {
  const work = getExperiences().map(({ slug, title, year, type, subtitle, stat }) => {
    const facts = [subtitle, stat].filter(Boolean).join(". ");
    return `- [${title}](${BASE}/${slug}): ${type}, ${year}. ${facts}`;
  });

  const body = [
    "# Armaan Gupta",
    "",
    "> Software engineer studying computer science and AI at the University of Waterloo. Software engineer at Shopify and creator of watched.earth.",
    "",
    "## Work",
    "",
    ...work,
    "",
    "## Contact",
    "",
    `- [Contact page](${BASE}/contact)`,
    `- Email: ${email}`,
    ...Object.values(socials).map(({ label, href }) => `- [${label}](${href})`),
    "",
  ].join("\n");

  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
