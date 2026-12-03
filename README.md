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
scripts/build-assets.py regenerates the neutral portraits and QR code
```

## Statistics

Six statistics live in `SITE.stats` in `js/content.js`:

| id | English label | Persian label | Value |
| --- | --- | --- | --- |
| `generalAssembly` | General Assembly Members | اعضای مجمع عمومی | 253 |
| `activeMembers` | Active Members | اعضای فعال | 40 |
| `observations` | Observation Sessions | جلسات رصد | 7 |
| `educationalPrograms` | Educational Programs | برنامه‌های آموزشی | 5 |
| `collaborativeProjects` | Collaborative Projects | پروژه‌های مشارکتی | 12 |
| `outreach` | Outreach Activities | فعالیت‌های ترویجی | 20 |

Change a `value` to update the number. The labels are in `SITE.i18n` under `stats.*`.

Numbers animate from zero the first time the section is scrolled into view, once per page visit, and are skipped for `prefers-reduced-motion`. Persian digits are produced with `Intl.NumberFormat('fa-IR')`.

## Social links

`SITE.links` in `js/content.js`:

```js
links: {
  telegram:  { url: 'https://t.me/Sums_Astronomy', handle: null },
  instagram: { url: 'https://www.instagram.com/Sums_Astronomy/', handle: '@Sums_Astronomy' },
  join:      { url: 'https://sums.porsline.ir/s/sums-kanoon' }
}
```

Each card opens in a new tab with `rel="noopener noreferrer"`. The optional `handle` is shown beneath the label (used for the Instagram username). Setting a `url` back to `null` removes the `href` so nothing is clickable or broken.

## Team images

Portraits are read from `assets/img/team/` by fixed filename. To replace one, overwrite the file — no code changes needed.

| File | Member | Role |
| --- | --- | --- |
| `hanieh-arefi-far.webp` | هانیه عارفی‌فر (Hanieh Arefi-Far) | دبیر کانون / Association Secretary |
| `narges-jahanbakhsh.webp` | نرگس جهانبخش (Narges Jahanbakhsh) | نائب دبیر کانون / Deputy Secretary |
| `amirsalar-seham-pour.webp` | امیرسالار سهام‌پور (Amirsalar Sehampour) | پشتیبانی و منابع انسانی / Support & Human Resources |
| `anahita-ansari.webp` | آناهیتا انصاری (Anahita Ansari) | دبیر بخش علمی / Scientific Affairs Secretary |
| `mohammadreza-mansouri.webp` | محمدرضا منصوری (Mohammadreza Mansouri) | دبیر روابط عمومی / Public Relations Secretary |
| `yasamin-pourmonchi.webp` | یاسمین پورمنشی (Yasamin Pourmonshi) | طراح و گرافیست / Designer & Graphic Artist |

- Format: **WebP** (the markup requests `.webp`). JPG/PNG must be converted first, e.g. `cwebp photo.jpg -o assets/img/team/hanieh-arefi-far.webp`.
- Recommended size: **900 × 1200 px**, portrait **3:4**. Larger images are cropped by `object-fit: cover`; keep the face in the upper third (the crop is anchored at 28% from the top).
- Names and roles are edited in `SITE.team` in `js/content.js`; each member has one portrait file, so replacing a photo never requires a code change.
- Mohammadreza Mansouri and Yasamin Pourmonshi still use neutral abstract placeholders; no photographs were supplied for them. `scripts/build-assets.py` only regenerates these two placeholders and will not overwrite real portraits.

## QR code

- Destination: **`https://bashligh.github.io/Astronomy_club/`** (confirmed public URL).
- File: `assets/img/qr-github-pages.png` — 540 × 540 px, high error correction (H), 4-module quiet zone, dark navy modules on white.
- Generated locally by `scripts/build-assets.py` (`pip install pillow qrcode`), so there is no runtime dependency on any QR service.
- Verified by decoding the generated PNG and downscaled copies at the displayed sizes (168, 190 and 380 px); every decode returned the exact URL. Regenerate with `python3 scripts/build-assets.py` if the URL changes.

## News section

The News section is preserved in `index.html` (`#news`) but disabled: `SITE.features.news = false`. While off, the section stays hidden and its navigation entries are removed from the DOM. Set the flag to `true` to restore the section and menu links. News copy is already bilingual under `news.*`.

## Content still to supply

| Where | What to add |
| --- | --- |
| Team portraits | Member photographs, if the association prefers them to the neutral graphics |

## Imagery and credits

Images come from NASA, ESA and NOIRLab. NASA imagery is public domain; ESO and NOIRLab imagery is CC BY 4.0 and is credited in the footer under "Image credits & sources". Team portraits are neutral generated graphics used until member photographs are supplied.

If images are replaced, update the credits list and keep licence attribution intact (it is a `<details>` block in the footer).

## Notes

- The page makes no network requests: no CDN fonts, no remote images, no analytics.
- The event image switcher works by click, Enter/Space and arrow keys. Header fullscreen and the mobile menu are presentation aids.
- `prefers-reduced-motion` disables parallax, reveals, the starfield and the counter animation.
- Typefaces are licensed under the SIL Open Font License 1.1 (Space Grotesk, IBM Plex Mono, Vazirmatn).
