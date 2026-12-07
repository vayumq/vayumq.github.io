# VayuMQ documentation

Source of the VayuMQ docs site, built with [Astro Starlight](https://starlight.astro.build).
The product itself lives in [vayumq/vayumq](https://github.com/vayumq/vayumq).

```sh
npm ci
npm run dev      # http://localhost:4321
npm run build    # static site in dist/
```

- Pages: `src/content/docs/` (one `.mdx` file per page; the sidebar is in `astro.config.mjs`).
- Images: `public/diagrams/` holds copies of `docs/diagrams/*.png` from the main repo; copy them
  again when those change. `src/proof/*.txt` is test output from `docs/proof/raw/` there.
- Every push to `main` is published to GitHub Pages by `.github/workflows/deploy.yml`.
  For a custom domain, add it in Settings > Pages and set `site` in `astro.config.mjs`.

Found a mistake? Open a pull request here, or an issue in the main repo.

## Console demo (`/demo/`)

`public/demo/` is the real console UI (copied from the main repo's `ui/` by `demo-src/sync-ui.sh`)
plus `player.js`, which answers its API calls from `recording.json` and replays the live streams.
To record again: start `vayu start --console` with some load, then
`python3 demo-src/record.py http://127.0.0.1:9080 /tmp/rec 150` and
`python3 demo-src/compact.py /tmp/rec/recording.json public/demo/recording.json`.
