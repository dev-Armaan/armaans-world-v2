// Client-safe: the CSS for each project face (weights and styles match the self-hosted files)
export type Face = "doto" | "bodoni" | "instri" | "alfa" | "anton" | "fredoka" | "martian"

export const FACE_CSS: Record<Face, { fontFamily: string; fontWeight: number; fontStyle: "normal" | "italic" }> = {
  doto: { fontFamily: "var(--face-doto)", fontWeight: 900, fontStyle: "normal" },
  bodoni: { fontFamily: "var(--face-bodoni)", fontWeight: 900, fontStyle: "normal" },
  instri: { fontFamily: "var(--face-instri)", fontWeight: 400, fontStyle: "italic" },
  alfa: { fontFamily: "var(--face-alfa)", fontWeight: 400, fontStyle: "normal" },
  anton: { fontFamily: "var(--face-anton)", fontWeight: 400, fontStyle: "normal" },
  fredoka: { fontFamily: "var(--face-fredoka)", fontWeight: 700, fontStyle: "normal" },
  martian: { fontFamily: "var(--face-martian)", fontWeight: 800, fontStyle: "normal" },
}
