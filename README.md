# VayuMQ documentation

Source of the documentation site for VayuMQ, a Kafka-compatible data streaming platform, built
with [Astro Starlight](https://starlight.astro.build). The product lives in
[vayumq/vayumq](https://github.com/vayumq/vayumq).

```sh
npm ci
npm run dev      # http://localhost:4321
npm run build    # static site in dist/
```

- Pages: `src/content/docs/` (one `.mdx` file per page; the sidebar is in `astro.config.mjs`).
- Diagrams: `public/diagrams/*.svg` are hand-written SVGs used with `src/components/Figure.astro`
  (white background, so they read the same in light and dark). The `NN-*.png` files are copies of
  `docs/diagrams/*.png` from the main repo, used with `Diagram.astro`. `src/proof/*.txt` is test
  output from `docs/proof/raw/` there.
- `guides/cdc` is kept as a short page that points to `guides/connect` (old links).
- Every push to `main` is published to GitHub Pages by `.github/workflows/deploy.yml`.
  For a custom domain, add it in Settings > Pages and set `site` in `astro.config.mjs`.

Found a mistake? Open a pull request here, or an issue in the main repo.

## Console demo (`/demo/`)

`public/demo/` is a recorded demo of the console that ran inside the broker until 0.5. The docs no
longer link to it; the current console is `vayu-console` (early access).
