# Astronomy Association — Beyond the Visible

A single-page, bilingual (English / فارسی) presentation website for the Astronomy Association of Shiraz University of Medical Sciences, designed for a 16:9 projector (1920×1080 reference) and mobile viewing.

No frameworks, no build step, no backend, no external requests. All images, fonts and scripts are local, so the site works offline. The only network-dependent element is the QR code's destination.

## Run it

From this folder:

```bash
python3 -m http.server 8000
```

Then open <http://localhost:8000>. (Opening `index.html` directly also works, but a local server matches the deployed behaviour.)

Press **F** (or use the fullscreen button in the header) to enter presentation mode.

## Languages

- English is the default (`SITE.defaultLanguage = 'en'` in `js/content.js`).
- The **EN / فا** switch lives in the header and changes the entire page instantly: copy, navigation, labels, captions, alt text, page title and `lang`/`dir` on `<html>`.
- The choice is stored in `localStorage` under `btv:language` and restored before paint.
- To make Persian the default for a first-time visitor, set `defaultLanguage: 'fa'` in `js/content.js`. Returning visitors keep whatever language they last chose; to reset, clear that key in the browser's storage.
- To add a language, add a code to `SITE.languages` and a full dictionary to `SITE.i18n`.

### Where the text lives

`js/content.js` contains every string twice — `SITE.i18n.en` and `SITE.i18n.fa`. The markup carries keys such as `data-i18n="about.lead"`, `data-i18n-html` (headings with line breaks), `data-i18n-alt` (image descriptions) and `data-i18n-attr` (ARIA labels and titles). `js/i18n.js` applies them.

Persian typography is handled in `css/rtl.css`: Vazirmatn is loaded locally, letter-spacing is removed, heading sizes and line-height are tuned separately, and RTL-specific layout mirrors (scrim gradients, underline origins, timeline direction, arrow icons) are defined there. The base CSS uses logical properties (`inline-start` / `inline-end`) wherever direction matters.

## Structure

```
index.html              all sections + translation hooks
css/tokens.css          fonts, palette, reset, shared utilities
css/main.css            header, hero, footer, shared components
css/sections.css        section layouts, QR band, link cards, responsive rules
css/rtl.css             Persian typography + RTL composition
js/content.js           ALL editable content: identity, stats, team, links, copy
js/i18n.js              language switch, persistence, direction, metadata
js/counters.js          statistics animation (once, reduced-motion aware)
js/main.js              navigation state, reveals, event switcher, menu, fullscreen
js/starfield.js         restrained hero starfield (pauses off-screen)
assets/img/             imagery; team portraits in assets/img/team/
assets/img/qr-github-pages.png
assets/fonts/           Space Grotesk, IBM Plex Mono, Vazirmatn (woff2)
scripts/build-assets.py regenerates the portrait placeholders and QR code
```

## Statistics

Seven statistics live in `SITE.stats` in `js/content.js`:

| id | English label | Persian label | Value | Status |
| --- | --- | --- | --- | --- |
| `members` | Total Members | اعضای کانون | 8 | **Confirmed** |
| `workshops` | Workshops Held | کارگاه‌های برگزارشده | 14 | Provisional |
| `observations` | Observation Sessions | جلسات رصد | 32 | Provisional |
| `scientificEvents` | Scientific Events | رویدادهای علمی | 9 | Provisional |
| `educationalPrograms` | Educational Programs | برنامه‌های آموزشی | 6 | Provisional |
| `collaborativeProjects` | Collaborative Projects | پروژه‌های مشارکتی | 4 | Provisional |
| `outreach` | Public Outreach Activities | فعالیت‌های ترویجی | 11 | Provisional |

Change a `value` to update the number; change `confirmed` to `true` once a count is verified. Only the membership count is confirmed — **all other figures are realistic placeholders that must be replaced with actual activity data.** The labels are in `SITE.i18n` under `stats.*`.

Numbers animate from zero the first time the section is scrolled into view, once per page visit, and are skipped for `prefers-reduced-motion`. Persian digits are produced with `Intl.NumberFormat('fa-IR')`.

## Social links

`SITE.links` in `js/content.js`:

```js
links: {
  telegram:  { url: null, handle: null },
  instagram: { url: null, handle: null },
  join:      { url: null }
}
```

Set `url` to the real address when it is known; the card becomes a working link that opens in a new tab, and `handle` (optional) replaces the "Open link" caption. While `url` is `null` the card is clearly labelled "Address to be announced" and has no `href`, so nothing is clickable or broken.

## Team images

Portraits are read from `assets/img/team/` by fixed filename. To replace one, overwrite the file — no code changes needed.

| File | Member | Role |
| --- | --- | --- |
| `hanieh-habibi.webp` | هانیه حبیبی (Hanieh Habibi) | دبیر کانون / Association Secretary |
| `narges-jahanbakhsh.webp` | نرگس جهانبخش (Narges Jahanbakhsh) | نائب دبیر کانون / Deputy Secretary |
| `amirsalar-seham-pour.webp` | امیرسالار سهام‌پور (Amirsalar Sehampour) | عضو شورای مرکزی / Central Council Member |
| `member-04.webp` | Placeholder | Placeholder |
| `member-05.webp` | Placeholder | Placeholder |
| `member-06.webp` | Placeholder | Placeholder |
| `member-07.webp` | Placeholder | Placeholder |
| `member-08.webp` | Placeholder | Placeholder |

- Format: **WebP** (the markup requests `.webp`). JPG/PNG must be converted first, e.g. `cwebp photo.jpg -o assets/img/team/hanieh-habibi.webp`.
- Recommended size: **900 × 1200 px**, portrait **3:4**. Larger images are cropped by `object-fit: cover`; keep the face in the upper third (the crop is anchored at 28% from the top).
- Names, roles and placeholder status are edited in `SITE.team` in `js/content.js`; the five placeholder cards show a "Portrait placeholder" badge until replaced and described.

## QR code

- Destination: **`https://bashligh.github.io/Astronomy_club/`** (confirmed public URL).
- File: `assets/img/qr-github-pages.png` — 540 × 540 px, high error correction (H), 4-module quiet zone, dark navy modules on white.
- Generated locally by `scripts/build-assets.py` (`pip install pillow qrcode`), so there is no runtime dependency on any QR service.
- Verified by decoding the generated PNG and downscaled copies at the displayed sizes (168, 190 and 380 px); every decode returned the exact URL. Regenerate with `python3 scripts/build-assets.py` if the URL changes.

## News section

The News section is preserved in `index.html` (`#news`) but disabled: `SITE.features.news = false`. While off, the section stays hidden and its navigation entries are removed from the DOM. Set the flag to `true` to restore the section and menu links. News copy is already bilingual under `news.*`.

## Content placeholders — replace before the event

| Where | What to replace |
| --- | --- |
| Statistics | Six provisional counts (see table above) |
| Events (`.event-item__meta`) | Confirmed dates / status for each activity |
| Event captions | Actual session locations and dates |
| Projects | Confirmed projects, achievements and status |
| What's Next phases | Terms, milestone wording and the proposed sequence |
| Team cards 04–08 | Names, portraits and positions |
| Social links | Telegram, Instagram and membership URLs |
| Footer edition | Year / academic year if it changes |

## Imagery and credits

Images come from NASA, ESA and NOIRLab. NASA imagery is public domain; ESO and NOIRLab imagery is CC BY 4.0 and is credited in the footer under "Image credits & sources". Team portraits are generated placeholder graphics and must be replaced with photographs supplied by the members.

If images are replaced, update the credits list and keep licence attribution intact (it is a `<details>` block in the footer).

## Notes

- The page makes no network requests: no CDN fonts, no remote images, no analytics.
- The event image switcher works by click, Enter/Space and arrow keys. Header fullscreen and the mobile menu are presentation aids.
- `prefers-reduced-motion` disables parallax, reveals, the starfield and the counter animation.
- Typefaces are licensed under the SIL Open Font License 1.1 (Space Grotesk, IBM Plex Mono, Vazirmatn).
