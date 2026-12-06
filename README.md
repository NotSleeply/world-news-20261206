# The World — Sunday 6 December 2026

[![make.fun news image](https://make.fun/badge/news-image-20261206.svg)](https://make.fun/bounty/news-image-20261206)
[![This entry's rank](https://make.fun/badge/news-image-20261206/NotSleeply/world-news-20261206/rank.svg)](https://make.fun/bounty/news-image-20261206)
[![This entry's reward](https://make.fun/badge/news-image-20261206/NotSleeply/world-news-20261206/reward.svg)](https://make.fun/bounty/news-image-20261206)

A front page of the world for Sunday 6 December 2026, drawn as HTML, CSS and inline SVG and rendered to one 1024 × 1024 PNG. The entry is for make.fun's [Sum up 6 December's world news in one image](https://make.fun/bounty/news-image-20261206) bounty.

## The picture

The page carries a masthead naming the day, a hero on Iran's claim that five tankers burned in the Strait of Hormuz, and eight story cards covering Ukraine, Lebanon, Israel, The Gambia, the Azores, India, Australia and the US South. A "day in numbers" panel, a UTC timeline, a dot-matrix world map with nine numbered pins, fourteen further sourced one-liners, and a date-check and sources footer sit around them. Every illustration is original inline SVG; there are no photographs, web fonts or network assets.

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

The image's footer lists the outlets used. The main ones are Xinhua, Times of India, AP, Al Jazeera, RTP, TASS, Anadolu, Bloomberg, BBC, F1, ABC, the BoM, weather.com, The Hindu, USGS, Arab News, CNBC-TV18, Indian Express and the Times of Israel. All items are dated 6 December 2026 or were first reported that day; the footer names the earlier events deliberately left out.

## License

MIT. See [LICENSE](LICENSE).
