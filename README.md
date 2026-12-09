# Studio journal

## Project structure

```
content/site.js               Homepage text, chapter names, collection data and contact
public/studio/                 Original placeholder figure and six abstract artwork plates
src/app/page.tsx               Exhibition entry point
src/components/Exhibition.tsx  Eight chapter components, index, galleries and dialogs
src/app/exhibition.css         Responsive reference-based styles and motion
tailwind.config.ts             Tailwind design tokens
src/components/RouteFrame.tsx  Navigation for existing portfolio routes
src/app/layout.tsx             Shared document, fonts and metadata
src/app/opengraph-image.tsx    Generated social image
src/app/sitemap.ts             Sitemap
src/app/icon.svg               Favicon
src/app/projects/              Existing project index and case studies
```

## Running locally

1. Install Node.js 22 or newer.
2. From the directory containing package.json run `npm ci`.
3. Run `npm run dev` and open http://localhost:3000.
4. To check a release, run `npm run lint`, `npm run build` and `npm start`.

## Vercel

Import the repository, select the folder containing this README as the root, and choose the Next.js preset. Set SITE_URL to the public HTTPS origin and deploy. Replace the sample name, email and collections in content/site.js. Replace the illustrations in public/studio. The exhibition contact action opens an email draft.

## Future edit prompt

Update the [chapter] section for [audience and goal]. Use [replacement text and assets]. Preserve the eight-chapter order, the measured typography, keyboard access, and reduced motion. Compare the changed section at 1440, 1024, 768 and 390 pixels. Run lint, a production build, and mobile Lighthouse. Report measured differences and any unverified effects.