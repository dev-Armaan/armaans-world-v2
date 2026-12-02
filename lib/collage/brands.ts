// Every project is cut from its own brand's paper and printed in that brand's ink.
// Colours come from each logo or site: CSS variables where a site publishes them,
// otherwise measured from the logo or screenshot in /public.

export type BrandColors = {
  /** the paper its strip is cut from */
  paper: string
  /** the ink its name is printed in, on that paper */
  ink: string
  /** its name set straight on the dark desk, as in the work list */
  text: string
  /** a different ink for the full stop in its name, as in its logo */
  dot?: string
}

type Swatch = { paper: string; ink: string; accent?: string; dot?: string }

const SWATCHES: Record<string, Swatch> = {
  shopify: { paper: "#95BF47", ink: "#0B0B0B" }, // the shopping bag
  watched: { paper: "#07080A", ink: "#ECE8E0", accent: "#FF6A1A", dot: "#FF6A1A" }, // the logo: bone serif on night ink, with a signal-orange full stop
  ford: { paper: "#003478", ink: "#FFFFFF" }, // the blue oval
  arxivisual: { paper: "#B31B1B", ink: "#FFFFFF" }, // arXiv red
  cagefantasy: { paper: "#0D1014", ink: "#D73A31", accent: "#EB5148" }, // red corner, night card
  baba: { paper: "#F7F6F2", ink: "#193486", accent: "#193486" }, // the navy wordmark on white
  watonomous: { paper: "#1F5D96", ink: "#FFFFFF" }, // the blue badge
  govcanada: { paper: "#E62337", ink: "#FFFFFF" }, // the flag in the Canada wordmark
  assembl3d: { paper: "#F7F7F5", ink: "#111111", accent: "#ECE9E2" }, // black on white
  asd: { paper: "#7899F1", ink: "#0F1220" }, // the cool end of its correlation heatmap
  traffic: { paper: "#A2C440", ink: "#0B0B0B" }, // the tracker's bounding boxes
  preppal: { paper: "#8630DE", ink: "#FFFFFF" }, // the app's violet
  v2world: { paper: "#CDA641", ink: "#0B0B0B" }, // "welcome to my world" gold
  landingx: { paper: "#0B0B0B", ink: "#FFFFFF", accent: "#ECE9E2" }, // white logo on black
  codeninjas: { paper: "#24A3C5", ink: "#0B0B0B" }, // the logo's blue and the ninja's mask
  v1world: { paper: "#905FF8", ink: "#FFFFFF" }, // v1's violet
  tks: { paper: "#0B0B0B", ink: "#FFFFFF", accent: "#ECE9E2" }, // white logo on black
  hippocampus: { paper: "#FBBF2E", ink: "#1E1E1E" }, // the logo's amber
}

const FALLBACK: Swatch = { paper: "#ECE9E2", ink: "#201A18" }

/** The site's desk, which names in lists have to read against */
const DESK = "#1C1A18"

const rgbOf = (hex: string) => [1, 3, 5].map((k) => parseInt(hex.slice(k, k + 2), 16))
const hexOf = (rgb: number[]) => "#" + rgb.map((v) => Math.round(v).toString(16).padStart(2, "0")).join("").toUpperCase()

function luminance(hex: string) {
  const [r, g, b] = rgbOf(hex).map((v) => {
    const c = v / 255
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4
  })
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}

const contrast = (a: string, b: string) => {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x)
  return (hi + 0.05) / (lo + 0.05)
}

function toHsl(hex: string) {
  const [r, g, b] = rgbOf(hex).map((v) => v / 255)
  const max = Math.max(r, g, b)
  const min = Math.min(r, g, b)
  const l = (max + min) / 2
  const d = max - min
  if (!d) return [0, 0, l]
  const s = d / (1 - Math.abs(2 * l - 1))
  const h = max === r ? ((g - b) / d + 6) % 6 : max === g ? (b - r) / d + 2 : (r - g) / d + 4
  return [h * 60, s, l]
}

function fromHsl(h: number, s: number, l: number) {
  const c = (1 - Math.abs(2 * l - 1)) * s
  const x = c * (1 - Math.abs(((h / 60) % 2) - 1))
  const m = l - c / 2
  const [r, g, b] = h < 60 ? [c, x, 0] : h < 120 ? [x, c, 0] : h < 180 ? [0, c, x] : h < 240 ? [0, x, c] : h < 300 ? [x, 0, c] : [c, 0, x]
  return hexOf([r, g, b].map((v) => (v + m) * 255))
}

/** Keeps the brand's hue and saturation but lightens it until it reads on the desk (4.5:1); brands that already read are untouched */
function readableOnDesk(hex: string) {
  const [h, s, l0] = toHsl(hex)
  let out = hex
  for (let l = l0; l <= 1 && contrast(out, DESK) < 4.5; l += 0.005) out = fromHsl(h, s, l)
  return out
}

export function brandOf(slug: string): BrandColors {
  const s = SWATCHES[slug] ?? FALLBACK
  return { paper: s.paper, ink: s.ink, text: readableOnDesk(s.accent ?? s.paper), ...(s.dot && { dot: s.dot }) }
}

/** Torn paper shows its core: near-white fibres on dark stock, a paler shade of light stock */
export function rimOf(paper: string) {
  if (luminance(paper) < 0.18) return "#E4DED2"
  return hexOf(rgbOf(paper).map((v) => v + (255 - v) * 0.38))
}
