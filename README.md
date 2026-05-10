# Edupower — Tuition Centre & Daycare Website

Single-page marketing site for **Edupower**, a tuition centre and daycare in Taman Botani, Ipoh.

Built as a single `index.html` file using Tailwind via CDN and Lucide icons — no build step required. Drop the file on any static host (Netlify, Vercel, GitHub Pages, cPanel, etc.).

---

## Run locally

You need [Node.js](https://nodejs.org/) installed (v18+).

```bash
node serve.mjs
```

Then open http://localhost:3000 in your browser. The page hot-reloads when you save (just refresh the tab — no caching).

That's it — no `npm install` needed for the site itself.

### Optional: take screenshots

```bash
npm install puppeteer            # one-time, ~300MB
node screenshot.mjs http://localhost:3000 desktop
node screenshot.mjs http://localhost:3000 mobile
```

Screenshots are saved to `temporary screenshots/screenshot-N.png`.

---

## Where to update content

All editable text and links live inside `index.html`. Open it in any text editor (VS Code, Notepad++, even Notepad).

The most important section to find is right at the top of `<body>`:

```html
<!-- ===== EDIT BUSINESS DETAILS HERE ===== -->
```

### Quick search-and-replace cheat sheet

| What to update | Search this string in `index.html` |
|---|---|
| Phone number | `+60124228274` (keep both `tel:` and `wa.me/` versions in sync) |
| Display phone | `+60 12-422 8274` |
| WhatsApp message | `Hi%20Edupower%2C` |
| Address | `Taman Botani, Ipoh, Perak, Malaysia` |
| Operating hours | search for the comment `<!-- TODO: Confirm and update hours -->` |
| Stat numbers | search the About stat cards: `1:8`, `10+`, `8+`, `200+` |
| Email | `hello@edupower.my` |
| Google Maps embed | search for `https://www.google.com/maps?q=` |

### Replacing placeholder images

All images currently use `https://placehold.co/...` URLs. Find them all by searching for `placehold.co` in `index.html` and swap each `<img src="...">` for a path to a real photo (e.g. `images/classroom-1.jpg`).

The hero image is at the top, then 8 gallery images further down — each marked with `<!-- TODO: Replace ... -->` comments.

---

## TODOs you still need to fill in

Before launch, these placeholders need real values:

- [ ] **Full street address** — replace every `Taman Botani, Ipoh, Perak, Malaysia` with the precise street address (Contact section + footer + Google Maps `iframe src`)
- [ ] **Business email** — replace `hello@edupower.my (placeholder)` in the Contact section
- [ ] **Operating hours** — search for `to be confirmed` in the Contact section, and the FAQ "operating hours" answer
- [ ] **Stat numbers** — confirm the four numbers in the About section are accurate (`1:8`, `10+`, `8+`, `200+`)
- [ ] **Real photos** — replace all 9 `placehold.co` images (1 hero + 8 gallery)
- [ ] **Favicon** — currently a generated "E" SVG; replace with a real Edupower logo (32×32 .ico or .png)
- [ ] **Google Maps embed** — once the full address is finalised, update the `iframe src` URL with the proper embed link from Google Maps → Share → Embed a map
- [ ] **Open Graph image** — replace `og:image` URL with a real preview banner (1200×630 PNG/JPG) for nicer WhatsApp/Facebook link previews

Each TODO is tagged in the HTML with a `<!-- TODO: ... -->` comment so you can find them all by searching for `TODO` in `index.html`.

---

## Deploying

Pick one — all three are free:

**Netlify Drop** (easiest, no account needed for first try)
1. Visit https://app.netlify.com/drop
2. Drag the whole `Tuition Centre` folder onto the page
3. Done — you'll get a live URL like `random-name-123.netlify.app`. You can connect a custom domain later.

**Vercel** (good if you want a custom domain easily)
1. Sign up at vercel.com
2. "Add New Project" → drag the folder, or push to GitHub and import
3. Deploy — no settings needed, it's a static site

**GitHub Pages** (free with a GitHub account)
1. Create a public repo, upload these files to it
2. Repo Settings → Pages → Source: `main` branch, root folder
3. Site goes live at `<username>.github.io/<repo>`

---

## File overview

```
Tuition Centre/
├── index.html        ← The whole website
├── serve.mjs         ← Local dev server (run with `node serve.mjs`)
├── screenshot.mjs    ← Optional: Puppeteer screenshots
├── README.md         ← This file
├── web.md            ← Original frontend rules reference
└── sailorsstudentcare.com__gad_source=1.png   ← Layout reference (not used at runtime)
```

---

## Tech notes

- **Tailwind CSS** is loaded via the official Play CDN (`https://cdn.tailwindcss.com`). For production, you can keep using the CDN — it's fine for a small marketing site — or switch to a built CSS file later.
- **Lucide Icons** are loaded via `https://unpkg.com/lucide@latest`. Icons are rendered client-side, so they appear a fraction of a second after the page loads.
- **Fonts** are Poppins (headings) and Nunito (body), loaded from Google Fonts.
- **No tracking, no cookies, no analytics** are included. Add your own (Google Analytics, Plausible, Umami) in the `<head>` if you want them.
- **Mobile-first**: the page is designed primarily for phones, then enhanced for tablet/desktop. Most parents will visit on their phones.
- **Accessibility**: semantic HTML, descriptive `alt` text, focus-visible rings on all interactive elements, skip-to-content link, reduced-motion support.
