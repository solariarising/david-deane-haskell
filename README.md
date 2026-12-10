# David Deane Haskell author site

Vite and React build a static site for https://daviddeanehaskell.com. Cloudflare Pages serves the production branch, GitHub `main`. The Cloudflare build runs `npm run build` and publishes `dist/`. A push to `main` triggers deployment. Local edits and commits stay local until pushed.

## Update and verify

1. Check `git status --short --branch` and preserve any other review in the checkout. Start clean for independent release work.
2. Run `npm ci` with the checked-in `package-lock.json`. Run `npm run dev` to edit with a local preview.
3. Run `npm run verify` before release. It runs lint, TypeScript, discovery checks, unit tests, the client and server builds, and prerendering. Use `npm run preview` to review the finished `dist/`.
4. Review the exact diff. After approval, send only that diff through the production branch. Confirm Cloudflare Pages reports success on its GitHub commit and check the affected URLs on the public domain.

## Where edits go

| Change | Source |
| --- | --- |
| Page content and visible layout | `src/pages/`, shared components in `src/components/` |
| Retail, free-fiction and identity links | `src/siteConfig.ts` |
| Interview listings and official destinations | `src/mediaData.ts` |
| Page metadata, canonical URLs and structured data | `src/seo.ts`; static discovery in `public/sitemap.xml`, `public/robots.txt`, and `public/llms*.txt` |
| Legacy redirects | `public/_redirects` |
| Rosetta files and manifest | `public/rosetta/`; preserve raw file bytes when a manifest records a hash |

`dist/`, `.ssr-temp/` and `node_modules/` are generated. Keep approved downloads and existing public URLs in place. If Lovable is used, read the GitHub diff and run the same checks before including its edits in a release.
