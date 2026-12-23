# MugenPage sources

The official source lists for [MugenPage](https://mugenpage.com), the web novel and EPUB reader.

To use one, open **Browse** in the app, choose **Add source list from URL** and paste its address:

| List | Address | What it has |
| --- | --- | --- |
| MugenPage sources | `https://raw.githubusercontent.com/nothenrii/mugenpage-sources/main/index.min.json` | Public domain libraries, plus archives and sites where authors post their own fiction |
| Public domain libraries | `https://raw.githubusercontent.com/nothenrii/mugenpage-sources/main/public-domain.min.json` | Standard Ebooks, Project Gutenberg and Wikisource only |

MugenPage isn't affiliated with any of the sites these sources read. Stories belong to their authors; please support them on the sites where they publish.

## What goes in

A source belongs here only if the site itself publishes the work with its rights holder's permission:

- **Public domain libraries**: Standard Ebooks, Project Gutenberg, Wikisource, Internet Archive.
- **Sites where authors post their own work**: original fiction platforms (Royal Road, Honeyfeed, Inkitt, Syosetu, Kakuyomu, Naver Challenge League), fan fiction archives (Archive of Our Own, FanFiction.Net, Fimfiction, Ficbook) and writing forums (SpaceBattles, Sufficient Velocity, AlternateHistory.com).

It leaves out sites that repost or translate other people's work, aggregators of those sites, and platforms that sell chapters. A source here must also be pure data (no `script` field), go through the site's own pages at a polite pace, and never get past a bot check or a paywall by any means other than the reader doing it themselves.

## Files

- `sources/<id>.json`: one readable file per source. Edit these.
- `lists.json`: which sources go in which list, in order.
- `*.min.json`: the lists the app installs. Generated, so don't edit them by hand:

```sh
node scripts/build-lists.mjs          # rebuild every list
node scripts/build-lists.mjs --check  # fails if a list is out of date
```

The sources started as copies of the same files in [nothenrii/extensions](https://github.com/nothenrii/extensions) on 2026-12-23. That repo's smoke test (`scripts/smoke.ts`) runs a source through the app's own engine, so use it to check a change before copying the file here.
