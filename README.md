# zippy-webserver

The website for **Zippy**, the video speed controller extension (Firefox and Chrome).

- `/` — a small home page
- `/guide` — how to use every feature, tips and an FAQ
- `/privacy` — the privacy policy (give this address to the Chrome Web Store)

Built with Next.js (App Router) and React, in plain JavaScript.

## Files

| Path | What it is |
|---|---|
| `app/layout.js` | Header, footer, font, page title |
| `app/page.js` | Home page |
| `app/store-links.js` | Firefox and Chrome store links (add the Chrome one when it is live) |
| `app/guide/page.js` | How-to guide and FAQ (the FAQ answers are in the `FAQ` list at the top) |
| `app/privacy/page.js` | Privacy page; renders `content/privacy.md` |
| `content/privacy.md` | The policy text: a copy of `PRIVACY.md` from the extension. Keep them the same, and update `LAST_UPDATED` in `app/privacy/page.js` when it changes. |
| `app/globals.css` | All the styling (Zippy colours, cards, marker highlight) |
| `app/fonts/` | Nunito, bundled (SIL Open Font License, see `OFL.txt`) |
| `app/icon.png`, `public/zippy-icon.png` | Zippy icon (browser tab + header) |
| `public/zippy-*.svg` | Zippy waving and running |

## Run it locally (needs Node.js 18.18+)

```
npm install
npm run dev
```

Then open http://localhost:3000.

## Deploy to Vercel

1. Push this folder to a new GitHub repository.
2. On vercel.com: **Add New → Project**, import the repository, and click **Deploy** (Vercel detects Next.js; no settings needed).
3. Your privacy policy is then at `https://<your-project>.vercel.app/privacy`.
