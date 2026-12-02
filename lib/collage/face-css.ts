// Client-safe: the CSS for each project face (weights and styles match the self-hosted files)
export type Face = "doto" | "bodoni" | "instri" | "alfa" | "anton" | "fredoka" | "serif"
  | "figtree" | "norican" | "geist" | "barlow" | "montalt" | "redhat" | "baskerville" | "inter" | "montserrat" | "archivo" | "poppins" | "stencil"

export const FACE_CSS: Record<Face, { fontFamily: string; fontWeight: number; fontStyle: "normal" | "italic" }> = {
  doto: { fontFamily: "var(--face-doto)", fontWeight: 900, fontStyle: "normal" },
  bodoni: { fontFamily: "var(--face-bodoni)", fontWeight: 900, fontStyle: "normal" },
  instri: { fontFamily: "var(--face-instri)", fontWeight: 400, fontStyle: "italic" },
  alfa: { fontFamily: "var(--face-alfa)", fontWeight: 400, fontStyle: "normal" },
  anton: { fontFamily: "var(--face-anton)", fontWeight: 400, fontStyle: "normal" },
  fredoka: { fontFamily: "var(--face-fredoka)", fontWeight: 700, fontStyle: "normal" },
  serif: { fontFamily: "var(--face-serif)", fontWeight: 400, fontStyle: "normal" },
  figtree: { fontFamily: "var(--face-figtree)", fontWeight: 800, fontStyle: "italic" },
  norican: { fontFamily: "var(--face-norican)", fontWeight: 400, fontStyle: "normal" },
  geist: { fontFamily: "var(--face-geist)", fontWeight: 500, fontStyle: "normal" },
  barlow: { fontFamily: "var(--face-barlow)", fontWeight: 800, fontStyle: "normal" },
  montalt: { fontFamily: "var(--face-montalt)", fontWeight: 700, fontStyle: "normal" },
  redhat: { fontFamily: "var(--face-redhat)", fontWeight: 700, fontStyle: "normal" },
  baskerville: { fontFamily: "var(--face-baskerville)", fontWeight: 400, fontStyle: "normal" },
  inter: { fontFamily: "var(--face-inter)", fontWeight: 800, fontStyle: "normal" },
  montserrat: { fontFamily: "var(--face-montserrat)", fontWeight: 900, fontStyle: "normal" },
  archivo: { fontFamily: "var(--face-archivo)", fontWeight: 400, fontStyle: "normal" },
  poppins: { fontFamily: "var(--face-poppins)", fontWeight: 700, fontStyle: "normal" },
  stencil: { fontFamily: "var(--face-stencil)", fontWeight: 400, fontStyle: "normal" },
}
