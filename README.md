# Lantern

Lantern is an independent reading of Vietnam’s public statistics for 2015–2024. It is a static site: open `app/index.html` through a local server, with no build step and no network requests.

```text
node serve.ts
```

Then open http://127.0.0.1:8080 . Pass `--port=9000` for another port.

The pages are Overview, People, Economy, Prices, Living, Trade and Notes. Every chart is drawn from figures stored in `app/data/`, and each figure names its source and year. Lantern is not the National Statistics Office and does not use that office’s name, mark or pages.

`main.ts` copies `app/` and `screenshots/` to the output directory and writes `dossier.json`. `vendor/makefun-frontend.ts` is the make.fun library, unchanged.

MIT License. See `LICENSE`.
