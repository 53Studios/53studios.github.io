# 53Studios — indie game developer site

Portfolio and release site for **53Studios**, an independent game developer. English, dark theme, single static page — no build step, no framework.

**Live site:** <https://53studios.github.io/>

## Files

| File | Purpose |
| --- | --- |
| `index.html` | The main site: hero, games, tech, about, roadmap, contact |
| `site.css` | Styles for the main site (dark theme) |
| `script.js` | Mobile menu, scroll reveal, marquee, counters, contact form, APK auto-sync |
| `style.css` | Original light theme — still used by the browser game hub |
| `oyunlar.html` | Browser game hub (Turkish), uses `style.css` + `oyun-merkezi.css` |
| `oyun-merkezi.css` / `oyun-merkezi.js` | Game hub layout and the mini-game library |
| `games.js` | Mini games from the previous version of the landing page (kept for reference) |
| `assets/` | Game key art, cover images, favicon |
| `surumler/` | Android builds (APK) offered for download |
| `metro/`, `mino/` | Playable browser builds of the shipped games |

## Sections

1. **Hero** — positioning, stats and a showcase card for the current build
2. **Games** — Metro Kaçamağı (closed beta), Krazgard Online RPG (in development), Mino ile Kelime Adası (coming soon)
3. **Tech** — engines, languages, backend and shipping toolchain
4. **About** — solo-developer profile and quick facts panel
5. **Roadmap** — where each title stands: closed beta / coming soon / in development
6. **Contact** — form that opens the visitor's email client, plus a direct address

## Open it locally

Double-click `index.html`. No server required.

## Publish

Push to GitHub and GitHub Pages republishes in a few minutes.

- Repo: <https://github.com/53Studios/53studios.github.io>
- Address: <https://53studios.github.io/> (the repo name makes it the site root)

## Uploading a new APK

Drop the build into `surumler/` and push — the site picks it up automatically. No HTML edits needed.

**File naming (prefix must match):**

| Game | Prefix | Example |
| --- | --- | --- |
| Metro Kaçamağı | `metro-kacamagi` | `metro-kacamagi-v1.1.0.apk` |
| Krazgard Online RPG | `krazgard` | `krazgard-v0.4.0.apk` |
| Mino ile Kelime Adası | `mino` | `mino-ile-kelime-adasi-v1.1.0.apk` |

The page asks GitHub for the folder listing, compares the version numbers and points the download button at the highest one (result is cached for 10 minutes in the browser). If the request fails, the last static link keeps working.

## Customise

- **Copy:** edit `index.html` — all text lives there
- **Colors:** `:root` at the top of `site.css`
- **Fonts:** the Google Fonts link in `index.html`
- **Games:** the three `article.game-card` blocks in `index.html`
- **Roadmap:** the `li.tl-item` entries — `is-done`, `is-active` or plain for planned
- **Email:** `hello.53studios@gmail.com` appears twice in `index.html` and once in `script.js` (`MAIL_TO`)

## Contact form note

The site is fully static, so the form validates in the browser and then opens the visitor's mail app with the message pre-filled. There is no server-side delivery.

## Custom domain

`53studios.com.tr` must be bought from a registrar (nic.tr authorised firms for `.tr`). Then:

1. Repo **Settings → Pages → Custom domain** → enter the domain
2. Point DNS at GitHub Pages using the A and CNAME records GitHub shows you
3. Enable HTTPS

## Roadmap on the site

The roadmap section is plain HTML — add, remove or reword `li.tl-item` blocks freely. Change `is-done` → shipped, `is-active` → currently in progress, no class → planned.
