# Lasitha Athulathmudali: portfolio

A static Next.js site laid out as an operations console: twelve interactive system architectures, research screens, and a brief summary of studied theory.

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
| Name, headline, contact | `data/profile.ts` |
| Systems: parts, connections, request paths, links | `data/systems.ts` |
| Theory areas | `data/theory.ts` |
| Research screenshots | `data/research.ts` |
| Experience, education, publication | `data/timeline.ts` |
| CV file | `public/Lasitha_Athulathmudali_CV.pdf` |
| Photo | `public/images/portrait.webp` (4:5, at least 800 px wide is best) |

Set `mine: true` on a part to mark it as your own work. Every hop in `flow` needs a matching entry in `edges`.

## How it is built

- `lib/layout.ts` places parts in real pixels: left to right on wide screens, stacked around a central line on phones.
- `components/console/` holds the console: system list, canvas (inspect and drag parts), details, request-path player and resizable panels.
- `lib/bus.ts` lets other sections open a system in the console.

## Deploy on Vercel

1. Push this folder to a GitHub repository. It is the repository root, so no root directory setting is needed.
2. In Vercel, choose **Add New, Project** and import the repository. `vercel.json` sets the build and the security headers.
3. Deploy. The canonical link, sitemap and share image use the production domain Vercel supplies.
4. With a custom domain, add it under **Settings, Domains**, set `NEXT_PUBLIC_SITE_URL` to it (see `.env.example`) and redeploy.

Any other static host works too: run `npm run build` and upload `out/`. The headers in `vercel.json` apply only on Vercel.
