# jad-personal-website

Personal site for Jad Agha — Business and Management graduate, Brunel University London.

Static site. No build step, no dependencies. Open `index.html` or serve the
directory with anything.

```
python3 -m http.server 8000
```

## Design direction — "Two Clocks"

The page runs on two clocks and two daylights, because he does: Dubai until
2023, London after.

- **Signature.** A pinned masthead carrying the real current time in London and
  Dubai. It's the one bold move; everything around it stays hairline-quiet.
- **Daylight.** The page background crosses from Gulf light (`#F7F1E6`, bleached
  and warm) to London light (`#D3DBDF`, cool and overcast) as you scroll past
  2023 — the year he moved. Driven by `data-city` on each section.
- **Chronology runs forward,** not reverse-chron. The argument only lands in
  order: he was trading at fifteen, and the degree came after.
- **Type.** Bodoni Moda for display, used only for the name and section heads.
  Instrument Sans for body. IBM Plex Mono for every time, date and city code.
  Arabic section labels are IBM Plex Sans Arabic — same superfamily as the mono,
  so the bilingual pairs are systematically related rather than two unrelated
  faces bolted together.

## Files

| | |
|---|---|
| `index.html` | All content. Section light is set by `data-city="dxb\|lon"`. |
| `styles.css` | Tokens at the top of `:root`. |
| `script.js` | The clocks (`Intl` + real IANA zones) and the daylight observer. |

## Deploying

GitHub Pages: Settings → Pages → deploy from `main`, root. Or drop the folder
into Vercel or Netlify.
