# 53Studios — indie game developer site

Portfolio and release site for **53Studios**, an independent game developer. English, dark theme, single static page — no build step, no framework.

**Live site:** <https://53studios.github.io/>

## Files

| File | Purpose |
| --- | --- |
| `index.html` | The main site: hero, games, tech, about, roadmap, contact |
| `site.css` | Styles for the main site (dark theme) |
| `script.js` | Mobile menu, scroll reveal, marquee, counters, contact form |
| `assets/` | Game key art, cover images, favicon |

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

## Working on this with an AI assistant

This repo is designed so an assistant (ChatGPT, Claude, etc.) can edit it with no tooling:

- **No build step.** Every page is plain HTML + CSS + vanilla JS. Edit a file, open `index.html` in a browser, done.
- **One source per concern.** Main site = `index.html` + `site.css` + `script.js`.
- **Check before pushing:** open the page, watch the browser console for errors, and confirm images under `assets/` still resolve.
