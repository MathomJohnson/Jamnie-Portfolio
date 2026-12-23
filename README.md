# Jamnie Whawhen — Architecture Portfolio

A design portfolio site. The main page is four full-screen sections (Hero, About, Selected
Works, Contact) in black on pure white. Each project in Selected Works has its own page.

Built with Next.js 16 (App Router), TypeScript, Tailwind CSS v4 and Motion. Deploys to
Vercel with no extra configuration.

## Running it

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

| Command             | What it does                                            |
| ------------------- | ------------------------------------------------------- |
| `npm run dev`       | Dev server                                               |
| `npm run build`     | Production build                                         |
| `npm run typecheck` | TypeScript, no emit                                      |
| `npm run lint`      | ESLint                                                   |
| `npm run shots`     | Screenshots every section at three widths (see below)    |

## Current state

The main page is finished. **Irene** (`/projects/irene`) is the first full project
walkthrough: nine scroll-snap slides (front render, backstory, drag-to-rotate 360,
balcony crossfade, roof plan, first floor, typical units, elevations, and
storefront glazing).

**Feeding San Francisco** (`/projects/feeding-san-francisco`) tells the project's second
year in eight home-style sections on the same white sheet, with the logo red (`#C22B26`) as
accent. Copy is from Jamnie's "Second Year Evolution" write-up and lives in
[`src/lib/projects/feeding-san-francisco.ts`](src/lib/projects/feeding-san-francisco.ts);
images are in `public/images/projects/feeding-san-francisco/`.

### Irene turntable frames

The 360 slide uses 48 frames at
`public/turntables/irene-turntable/01.webp` …
`48.webp` (2400px wide). `frameCount`, `framePad`, and `frameExt` in
[`src/lib/projects/irene.ts`](src/lib/projects/irene.ts) must match that folder.


## Editing content

Main page copy lives in [`src/lib/content.ts`](src/lib/content.ts) and the project list in
[`src/lib/projects.ts`](src/lib/projects.ts). The copy is Jamnie's own; ask before changing it.

- **Résumé.** Replace `public/Jamnie-Whawhen-Resume.pdf`, keeping the file name. "View résumé"
  opens it in a new tab and "Download PDF" saves it.
- **LinkedIn.** Left out until there is a real profile URL. To add it, put an
  `<ActionLink href="…" external variant="text">LinkedIn</ActionLink>` beside "Email me" in
  [`src/components/sections/Contact.tsx`](src/components/sections/Contact.tsx).
- **Portrait.** `public/images/jamnie-whawhen.webp`, always shown whole at 2:3.
- **Link preview and icons.** `opengraph-image.jpg`, `apple-icon.png` and `favicon.ico` in
  `src/app/` are static files; redo them if the name, portrait or intro line changes.

## Design notes

- **Palette.** White `#FFFFFF`, ink `#111111`, secondary text `#595959`, hairlines `#B3B3B3`,
  defined in [`src/app/globals.css`](src/app/globals.css). Colour comes only from the projects.
  Irene keeps its near-black and brick scheme (`#100E0E`, `#6E1220`, `#C81E3A`).
- **Type.** Bodoni Moda for the name, headings and the quotation; Inter for body, navigation
  and captions. Use the `bodoni-poster`, `bodoni-title` and `bodoni-text` utilities rather than
  the family alone: each fixes an optical size that keeps the hairlines visible.
- **Layout.** Headings hang from the header line and content stands on the bottom margin.
  `--gutter` and `--header-h` set the margins everywhere.
- **Scroll snap.** Sections settle into place from 1024px up, by proximity, so a section taller
  than the window can still be read. Irene's slide deck has its own snapping scroller from
  768px. Phones scroll freely. Snap is off under `prefers-reduced-motion`.
- **Motion.** One entrance, on the hero, in CSS. Nothing is hidden waiting for JavaScript.
- **Light only.** `color-scheme: only light` (CSS and the viewport meta) stops phone
  browsers' automatic dark mode from repainting the palette.
- **Phones are pared back.** Figure captions ("Fig. 1") are hidden below `sm`.

## Design QA screenshots

`npm run shots` captures every section at 1440, 1280 and 390 pixels wide into
`.design-shots/` (gitignored), including the tile hover state. Headless Chrome
reports `hover: none` by default, which would hide all the pointer-device styling, so
the script forces the pointer profile through Blink settings. It needs a local Chrome;
set `CHROME_PATH` if yours is not at `/usr/bin/google-chrome`, and have `npm run dev`
running first.
