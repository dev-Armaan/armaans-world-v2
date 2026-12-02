import localFont from "next/font/local"

// Self-hosted (Latin subsets from Google Fonts, OFL), so builds never fetch fonts

export const schibsted = localFont({
  src: [
    { path: "../../assets/fonts/collage/schibsted-grotesk-400.woff2", weight: "400", style: "normal" },
    { path: "../../assets/fonts/collage/schibsted-grotesk-500.woff2", weight: "500", style: "normal" },
    { path: "../../assets/fonts/collage/schibsted-grotesk-700.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-sans",
  display: "swap",
})

export const courier = localFont({
  src: "../../assets/fonts/collage/courier-prime-400.woff2",
  weight: "400",
  variable: "--font-typed",
  display: "swap",
})

// One face per project, the way every letter of the name comes from a different clipping
export const doto = localFont({ src: "../../assets/fonts/collage/doto-900.woff2", weight: "900", variable: "--face-doto", display: "swap", preload: false })
export const bodoni = localFont({ src: "../../assets/fonts/collage/bodoni-moda-900.woff2", weight: "900", variable: "--face-bodoni", display: "swap", preload: false })
export const instrument = localFont({ src: "../../assets/fonts/collage/instrument-serif-italic.woff2", weight: "400", style: "italic", variable: "--face-instri", display: "swap", preload: false })
export const alfa = localFont({ src: "../../assets/fonts/collage/alfa-slab-one.woff2", weight: "400", variable: "--face-alfa", display: "swap", preload: false })
export const anton = localFont({ src: "../../assets/fonts/collage/anton.woff2", weight: "400", variable: "--face-anton", display: "swap", preload: false })
export const fredoka = localFont({ src: "../../assets/fonts/collage/fredoka-700.woff2", weight: "700", variable: "--face-fredoka", display: "swap", preload: false })
// watched.earth's own label face, at its heaviest
export const martian = localFont({ src: "../../assets/fonts/collage/martian-mono-800.woff2", weight: "800", variable: "--face-martian", display: "swap", preload: false })

export const fontVariables = [schibsted, courier, doto, bodoni, instrument, alfa, anton, fredoka, martian].map((f) => f.variable).join(" ")
