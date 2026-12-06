# Lasitha Athulathmudali: portfolio

A static Next.js site in a blueprint editorial style: type that stretches along a width axis, architecture drawings that draw themselves on scroll, and five interactive project labs.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # static export in out/
npm run preview    # serves out/ on http://localhost:4321
npm run typecheck
npm run lint
```

## Edit the content

| What | File |
|---|---|
| Name, bio, facts, contact | `data/profile.ts` |
| Case studies and other builds | `data/projects.ts` |
| Experience, education, publication | `data/timeline.ts` |
| Technologies and the work behind them | `data/stack.ts` |
| CV file | `public/Lasitha_Athulathmudali_CV.pdf` |
| Photo | `public/images/portrait.webp` (4:5, at least 800 px wide is best) |

## How it is built

- `components/type/`: `Nameplate` (letters widen near the pointer, the line keeps its length) and `Stretch` (project titles that fill their column as they scroll in).
- `components/draw/`: `Drawing` moves one CSS variable, `--p`, with scroll; each part of a diagram in `diagrams.tsx` starts at its own point. Red pencil (yellow in the dark theme) marks work Lasitha built or led. Without JavaScript or with reduced motion every drawing is shown complete.
- `components/labs/`: gateway attack simulator, diagnosis cascade, reservation rules, district explorer, agent replay. All run in the browser with illustrative data.
- `lib/graph.ts`: the force layout behind the technology constellation.

## Refresh generated files

```bash
npm run assets:github                        # language mix and latest pushes
npm run assets:map -- path/to/lka.geojson    # district shapes
npm run assets:images -- path/to/folder      # portrait and screenshots
```

## Deploy

Set `NEXT_PUBLIC_SITE_URL` to the real address before building, so the canonical link, sitemap and share image use it.

- **Vercel:** import the repository, set the root directory to `portfolio`, add the variable.
- **Any static host:** run `npm run build` and upload `out/`.

Map boundaries: Natural Earth (public domain).
