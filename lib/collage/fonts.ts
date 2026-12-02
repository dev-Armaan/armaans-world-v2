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
// watched.earth's logo face
export const serif = localFont({ src: "../../assets/fonts/collage/instrument-serif-400.woff2", weight: "400", variable: "--face-serif", display: "swap", preload: false })

// Brand faces: each project set in its own logo's or site's face (open-licence matches where the original isn't free)
export const figtree = localFont({ src: "../../assets/fonts/collage/figtree-800i.woff2", weight: "800", style: "italic", variable: "--face-figtree", display: "swap", preload: false }) // Shopify's wordmark (nearest open face)
export const norican = localFont({ src: "../../assets/fonts/collage/norican.woff2", weight: "400", variable: "--face-norican", display: "swap", preload: false }) // the Ford script
export const geist = localFont({ src: "../../assets/fonts/collage/geist-500.woff2", weight: "500", variable: "--face-geist", display: "swap", preload: false }) // arXivisual's own site face
export const barlow = localFont({ src: "../../assets/fonts/collage/barlow-condensed-800.woff2", weight: "800", variable: "--face-barlow", display: "swap", preload: false }) // CageFantasy's own face
export const montalt = localFont({ src: "../../assets/fonts/collage/montserrat-alt-700.woff2", weight: "700", variable: "--face-montalt", display: "swap", preload: false }) // Baba's round single-storey a
export const redhat = localFont({ src: "../../assets/fonts/collage/red-hat-display-700.woff2", weight: "700", variable: "--face-redhat", display: "swap", preload: false }) // WATonomous (nearest open face to Styrene)
export const baskerville = localFont({ src: "../../assets/fonts/collage/libre-baskerville-400.woff2", weight: "400", variable: "--face-baskerville", display: "swap", preload: false }) // the Canada wordmark
export const inter = localFont({ src: "../../assets/fonts/collage/inter-800.woff2", weight: "800", variable: "--face-inter", display: "swap", preload: false }) // assembl3D
export const montserrat = localFont({ src: "../../assets/fonts/collage/montserrat-900.woff2", weight: "900", variable: "--face-montserrat", display: "swap", preload: false }) // Code Ninjas (nearest open face to Azo Sans)
export const archivo = localFont({ src: "../../assets/fonts/collage/archivo-black.woff2", weight: "400", variable: "--face-archivo", display: "swap", preload: false }) // TKS
export const poppins = localFont({ src: "../../assets/fonts/collage/poppins-700.woff2", weight: "700", variable: "--face-poppins", display: "swap", preload: false }) // Hippocampus, and v1 of this site
export const stencil = localFont({ src: "../../assets/fonts/collage/saira-stencil.woff2", weight: "400", variable: "--face-stencil", display: "swap", preload: false }) // LandingX

export const fontVariables = [schibsted, courier, doto, bodoni, instrument, alfa, anton, fredoka, serif, figtree, norican, geist, barlow, montalt, redhat, baskerville, inter, montserrat, archivo, poppins, stencil].map((f) => f.variable).join(" ")
