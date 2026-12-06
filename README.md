# The World — Sunday 6 December 2026

[![make.fun news image](https://make.fun/badge/news-image-20261206.svg)](https://make.fun/bounty/news-image-20261206)
[![This entry's rank](https://make.fun/badge/news-image-20261206/NotSleeply/world-news-20261206/rank.svg)](https://make.fun/bounty/news-image-20261206)
[![This entry's reward](https://make.fun/badge/news-image-20261206/NotSleeply/world-news-20261206/reward.svg)](https://make.fun/bounty/news-image-20261206)

A front page of the world for Sunday 6 December 2026, drawn as HTML, CSS and inline SVG and rendered to one 1024 × 1024 PNG. The entry is for make.fun's [Sum up 6 December's world news in one image](https://make.fun/bounty/news-image-20261206) bounty.

## The picture

The page carries a masthead naming the day and a badge counting 38 dated stories across 8 regions and 14 fields: three hero cards (Hormuz, Kyiv, Tianwen-2) and eleven compact cards from Israel and The Gambia to the Azores, India, Australia, the US South, Formula 1, Bitcoin, P-256 and the CR450. Six metrics, a six-event UTC timeline, a dot-matrix world map with a Middle East/Europe inset and fourteen numbered card pins, 24 further sourced one-liners, and a date-check and sources footer sit around them. Every illustration is original inline SVG; there are no photographs, web fonts or network assets.

## Run

Node 22 or later, standard library only:

```sh
mkdir -p out
MAKEFUN_OUTPUT_DIR=out node main.ts
```

The program copies the committed `entry.png` to `/output/entry.png` and prints any published gate limit the file is past. It writes the same bytes on every run.

## Rebuild the image

`entry.png` is rendered from `src/page.template.html`. The world map is generated into it by `src/build-page.mjs`, and `tools/render.mjs` drives headless Chrome or Edge at exactly 1024 × 1024.

```sh
node src/build-page.mjs
node tools/render.mjs
```

## Sources

The image's footer lists the outlets used. The main ones are Xinhua, Times of India, AP, Al Jazeera, RTP, TASS, Anadolu, Bloomberg, Reuters, BBC, F1, ABC, the BoM, weather.com, The Hindu, USGS, Arab News, Dawn, CNBC-TV18, Indian Express, the Times of Israel, PRNewswire, Kontan, Almahriah and Coinglass. Every item is dated 6 December 2026 in at least one time zone or was reported on 6 December by the source named; the footer names the earlier events deliberately left out.

## License

MIT. See [LICENSE](LICENSE).

