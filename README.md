# VayuMQ documentation

Source of the VayuMQ docs site, built with [Astro Starlight](https://starlight.astro.build).
The product itself lives in [vayumq/vayumq](https://github.com/vayumq/vayumq).

```sh
npm ci
npm run dev      # http://localhost:4321
npm run build    # static site in dist/
```

- Pages: `src/content/docs/` (one `.mdx` file per page; the sidebar is in `astro.config.mjs`).
- Images: `public/diagrams/` and `public/proof/` are copies of `docs/diagrams/*.png` and
  `docs/proof/*.png` from the main repo; copy them again when those change.
- Every push to `main` is published to GitHub Pages by `.github/workflows/deploy.yml`.
  For a custom domain, add it in Settings > Pages and set `site` in `astro.config.mjs`.

Found a mistake? Open a pull request here, or an issue in the main repo.
