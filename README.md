# Astronomy Association — Beyond the Visible

A single-page, presentation-first website for a university Astronomy Association, designed for a 16:9 projector (1920×1080 reference) and local mobile viewing.

No frameworks, no build step, no backend, no external requests. All images and fonts are stored locally so the page works without an internet connection.

## Run it

From this folder:

```bash
python3 -m http.server 8000
```

Then open <http://localhost:8000>.

Use Chrome, Firefox, Edge or Safari at 100% zoom. Press **F** (or use the fullscreen button in the header) to enter presentation mode.

## Presentation controls

- Scroll, arrow keys, Page Up/Down or Space move through the page.
- **F** toggles browser fullscreen.
- The header marks the current section; the thin line at the top shows progress.
- `prefers-reduced-motion` disables parallax, reveals and star movement automatically.

## Structure

```
index.html            all ten sections
css/tokens.css        fonts, palette, reset, shared utilities
css/main.css          header, hero, footer, shared components
css/sections.css      section layouts + responsive rules
js/main.js            navigation state, reveals, event switcher, menu, fullscreen
js/starfield.js       restrained hero starfield (pauses off-screen)
assets/img/           optimised local imagery, 1000–2400 px wide
assets/fonts/         Space Grotesk, IBM Plex Mono, Vazirmatn (woff2)
assets/favicon.svg
```

## Content placeholders — replace before the event

Nothing about the association has been invented. The following are clearly marked placeholders and must be replaced with verified information:

| Where | What to replace |
| --- | --- |
| Header brand (`.brand__sub`) | University name |
| Hero eyebrow | University name |
| Events (`.event-item__meta`) | Confirmed dates / status for each activity |
| Event captions | Actual session locations and dates |
| Projects (`.project__meta`) | Confirmed projects, achievements and status |
| By the Numbers (`.stat__value`) | All seven counts (`XX` placeholders) and their labels |
| Roadmap phases | Terms, milestone wording and the proposed sequence |
| Team cards (seven) | Names, portraits, positions and areas of responsibility |
| Team note | Remove once the real roster is in place |
| News cards | Sample headlines, descriptions, dates and imagery |
| Join contacts | Email, social accounts, membership details, QR code if supplied |
| Footer identity/meta | University name, event name, date and year |

The News section contains three sample entries, each explicitly labelled as a sample and paired with reference astronomy imagery (JWST, Hubble, GALEX). The figures in By the Numbers are `XX` placeholders. Replace both with verified association content before public display.

### Adding Persian content

`Vazirmatn` is loaded locally and `.fa` / `[lang="fa"]` apply RTL direction. Wrap Persian blocks in `dir="rtl" lang="fa"` to use it.

## Imagery and credits

Images come from NASA, ESA and NOIRLab. NASA imagery is public domain; ESO and NOIRLab imagery is CC BY 4.0 and is credited to the organisations and named photographers in the footer under “Image credits & sources”.

Sources include JWST/NIRCam (Carina Nebula, Pillars of Creation), Hubble (Crab Nebula, Ultra Deep Field, Orion Nebula, Jupiter, Andromeda/GALEX), Cassini (Saturn), ESO (VLT, Paranal, La Silla, ALMA, ESO Supernova, platform tours), and NOIRLab (Kitt Peak visitor telescope).

These credits must remain visible for the CC BY imagery. If images are replaced, update the credits list and keep licence attribution intact.

## Notes

- Images are pre-cropped to their display ratios and saved as progressive JPEGs (about 6 MB total).
- The page makes no network requests: no CDN fonts, no remote images, no analytics.
- The event image switcher is the only interactive content control inside a section; it works by click, Enter/Space and arrow keys. Header fullscreen and the mobile menu are presentation aids.
- Typefaces are licensed under the SIL Open Font License 1.1 (Space Grotesk, IBM Plex Mono, Vazirmatn).
