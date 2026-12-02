# Fonts

Everything is self-hosted, so builds never fetch from Google Fonts. All faces are free Google Fonts (OFL), downloaded as Latin subsets.

Site (`assets/fonts/collage`, loaded with `next/font/local` in `lib/collage/fonts.ts`):

- Schibsted Grotesk 400/500/700 for text
- Courier Prime 400 for typed labels
- One face per project, the way every letter of the name comes from a different clipping: Doto, Bodoni Moda, Instrument Serif italic, Alfa Slab One, Anton, Fredoka
- Brand faces, each project set in its own logo's or site's face, or the nearest open-licence match where the original isn't free:
  Instrument Serif (watched.earth's logo), Figtree ExtraBold Italic (Shopify), Norican (the Ford script), Geist (arXivisual's site),
  Barlow Condensed (CageFantasy's site), Montserrat Alternates (Baba), Red Hat Display (WATonomous), Libre Baskerville (the Canada wordmark),
  Inter (assembl3D), Montserrat Black (Code Ninjas), Archivo Black (TKS), Poppins (Hippocampus, and v1 of this site), Saira Stencil One (LandingX)

Intro (`public/collage/fonts`): 41 faces, each subset to the 16 letters the name needs (`AaRrMmNnGgUuPpTt`), about 4 KB apiece. They're declared and loaded by the intro itself, only on a first visit.

The name's final letterforms aren't a font: they're traced from the README banner (`public/collage/glyphs`).

The older `.woff` files in `assets/fonts` are still used by the generated Open Graph images (`lib/og.ts`), which can't read `.woff2`.
