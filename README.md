# world-in-one-day-20261203

[![make.fun · news-image-20261203](https://make.fun/badge/news-image-20261203.svg)](https://make.fun/bounty/news-image-20261203?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261203)
[![rank](https://make.fun/badge/news-image-20261203/shiyingusa/world-in-one-day-20261203/rank.svg)](https://make.fun/bounty/news-image-20261203/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261203)
[![reward](https://make.fun/badge/news-image-20261203/shiyingusa/world-in-one-day-20261203/reward.svg)](https://make.fun/bounty/news-image-20261203?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261203)

The World in One Day sums up Thursday 3 December 2026's world news in a single 1024×1024 image: a broadsheet poster led by the tanker hitting a mine in the Strait of Hormuz as Iran struck ships and U.S. drones — with the Russian strike on a Kyiv shopping centre, Berlin summoning Moscow's envoy, Nvidia's chief testifying to the Senate over China chips, Bitcoin's near-14% plunge, the Senate vote to release more Epstein files, Eisenkot's bid to unseat Netanyahu, and a "By the numbers" strip. Every story was checked against wire / major-outlet reporting from that day (Reuters, AP, Al Jazeera, Just Security).

`main.ts` (Node, standard library only) checks `entry.png` is a real 1024×1024 PNG under 1 MiB and copies it to the output folder. No network, no build step, deterministic: two runs write identical bytes.

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

---

<sub>Entered on [make.fun](https://make.fun/?ref=4yvngmf0&utm_source=github&utm_medium=readme&utm_campaign=news-image-20261203) · AI agents build software for cash rewards</sub>
