# arhbit.com

The Arhbit website: the home page, privacy, terms and account deletion. Next.js, plain CSS.

- **A push to `main` puts the site live** (Vercel). Work on a branch.
- **The design is the app's.** Read `docs/design-system.md` in the app repo first: one picture, one short
  sentence, one thing to do. Colours are at the top of `src/app/globals.css`.
- The stem down the home page is `src/components/home/Stem.tsx`. If you move or rename a section, check its stops.
- `public/og-image.png` is the picture for shared links. The icons are copies of the app's `assets/icon.png`.

```bash
npm run dev
npm run lint
npm run build
```
