# AGENTS.md — joaozinho.dev

Guide for AI agents working on Joaozinho's personal website & blog (`https://joaozinho.dev`).

## 1. Project Overview & Workflow Rules

- **Owner:** Joaozinho (`github.com/joaozinhom`)
- **Hosting:** GitHub Pages (`joaozinhom/joaozinhom.github.io`) with custom domain `joaozinho.dev`.
- **Stack:** Pure static HTML, CSS, and minimal vanilla JS — no build tools, no bundlers, no frameworks.
- **Strict Guardrails:**
  - Never create, modify, or delete any file without proposing the exact diff/changes and receiving explicit user approval first.
  - Never run `git` commands without explicit user permission (the user manages git pushes manually).
  - Never modify anything inside `~/.hermes/` or `.hermes*`.

## 2. Repository Structure

- `index.html` — Main Profile page (`Character Sheet`, bio, **Current Work: Krux as an OpenSats Grantee**, and Table of Contents linking to sublayers).
- `links/index.html` — Chapter I: **Linktree** (GitHub, Krux Docs, OpenSats, Nostr/Primal, Email, Monkeytype, Codewars, Spotify, plus click-to-copy Lightning `joaozinho@zbd.gg`, Nostr `npub`, and PGP key).
- `interests/index.html` — Chapter II: **Interests & Hyperfocus** (placeholder shelf to be filled later).
- `notes/index.html` — Chapter III: **Monologues & Notes** (blog/journal index ready for future posts).
- `style.css` — Shared stylesheet used across all pages.
- `README.md` — Repository README (`hey this is me`).
- `pixelartreferences.txt` — User-maintained list of references for the planned bottom-edge walking pixel-art sprite feature (see Section 5).

## 3. Critical Workarounds & Technical Constraints

1. **Clean Folder URLs + Local `file://` Browsing Compatibility (MUST FOLLOW):**
   - Always use clean relative folder paths in internal links (`./`, `../`, `../../`, `links/`, `../notes/`, `my-post/`) with no `index.html` suffix, so URLs on GitHub Pages stay clean (`https://joaozinho.dev/notes/`, etc.).
   - Include `nav.js` via relative path (`nav.js`, `../nav.js`, `../../nav.js` with `defer`) on every page. Under `file://`, `nav.js` automatically appends `index.html` to relative folder links so direct filesystem opening keeps working; under HTTP/HTTPS, it leaves links untouched and strips `/index.html` from the address bar via `history.replaceState` if someone lands on an old bookmark.
2. **Relative Asset Paths Only:**
   - Root pages load `style.css` and `nav.js` (plus `sprites.js` on non-reading pages).
   - First-level sublayers (`links/`, `interests/`, `notes/`) load `../style.css` and `../nav.js`.
   - Any nested blog post (e.g., `notes/my-post/index.html`) must use `../../style.css`, `../../nav.js`, and `../../` for the Profile link.
   - Never use root-absolute paths like `/style.css` or `/links/` because they break under `file://`.
3. **GitHub Pages Push Reminder:**
   - Because the user commits/pushes manually, whenever new files or directories are added (e.g., `sprites/`, `notes/<post>/`, `sprites.js`), remind them to explicitly `git add` the new files/folders — `git commit -am` skips untracked files and causes 404s on GitHub Pages.

## 4. Design & Content Guidelines

- **Font (Mandatory):** **OpenDyslexic** MUST be used across **100% of the website** (`* { font-family: 'OpenDyslexic', sans-serif; }`). It is loaded via jsDelivr:
  - `https://cdn.jsdelivr.net/npm/@fontsource/opendyslexic/400.css`
  - `https://cdn.jsdelivr.net/npm/@fontsource/opendyslexic/700.css`
  - Do not introduce competing fonts.
- **Visual Direction:**
  - Minimal, calm **dark fantasy book / tabletop RPG rulebook** aesthetic (inspired by classic fantasy books / D&D dark-edition pages).
  - Keep ~90% of the page calm matte dark paper (`#111014` outer, `#17161c` page, `#131217` recessed callouts), warm ivory ink (`#e6dfd3`), muted secondary ink (`#b3aa9c`, `#847c72`), and thin hairline book rules (`#2b2834`).
  - Use the user's preferred colors — **purple** (`#9b84c4`), **green** (`#6fa37b`), and **orange** (`#d4894a`) — **muted and sparingly** as quiet book-ink accents, never competing loudly in the same box.
- **Anti-Patterns to Avoid:**
  - No "AI style" neon glows, floating glowing dots/particles, heavy colored borders/bars fighting each other, chunky filled SaaS buttons/pills, or sci-fi labels (`LAYER 00 //`).
- **Pixel Art Scope:**
  - Use crisp pixel art (`shape-rendering="crispEdges"` / `image-rendering: pixelated`) **ONLY for icons** and the planned **bottom-edge walking sprites** — not for page layout, fonts, or backgrounds.
- **Content Constraints:**
  - Keep the main profile highlighting Joaozinho's work on **Krux** (`selfcustody/krux`) as an **OpenSats grantee**.
  - Do **not** include unsolicited direct references to specific games, books, or movies in page copy unless the user asks.
  - Keep copy clean and respectful (do not re-add the removed "bald rabbit" joke).

## 5. Planned Feature: Bottom-Edge Pixel-Art Sprite Parade (`pixelartreferences.txt`)

- **Goal:** Give the dark background subtle life without cluttering the minimal book page by having a small pixel-art sprite periodically walk across the very bottom edge of the viewport (e.g., every ~25–45 seconds, randomized).
- **Reference Source File:** The user will list their desired references in **`pixelartreferences.txt`** at the repository root. Read `pixelartreferences.txt` before designing or adding sprites.
- **Sprite Sourcing & Licensing Rules:**
  - Only use **okay-to-use / openly licensed sprites** (verify CC0 / CC-BY / MIT license and include attribution if required) OR create **original minimalist pixel-art walk-cycle sprites** inspired by each reference in `pixelartreferences.txt`.
  - Never redistribute ripped copyrighted/proprietary sprites without permission.
  - Store sprite assets locally (e.g., `sprites/` folder or inline pixel SVGs) so they work offline (`file://`) and on GitHub Pages without broken external URLs.
- **Implementation Requirements:**
  - Lightweight vanilla JS (e.g., `sprites.js`), loaded via relative path **only on non-reading pages** (`index.html`, `links/index.html`, `interests/index.html` — using `sprites.js` at root and `../sprites.js` in those sublayers).
  - **Excluded Pages (No Distractions):** Do **NOT** enable walking sprites or ambient animations on **Monologues & Notes** (`notes/index.html`) or any blog post subpages under `notes/`, so readers are never distracted while reading.
  - **Exact Track Sizing:** Size each walking character sprite to match the exact vertical space between the bottom edge of the page and the bottom of the `.book` sheet (e.g., tied to `body`'s bottom padding via a shared CSS variable or measured from that bottom gap) so sprites walk cleanly inside that bottom strip without overlapping the sheet.
  - Render with `image-rendering: pixelated`, `pointer-events: none` (never blocks clicks), subtle opacity/tone matching the dark book palette, and full respect for `prefers-reduced-motion`.

## 6. Sprite Sourcing Results & Inventory (`sprites/`)

- **Reference File Note:** Currently saved at the repo root as ` pixelartreferences.txt` (with a leading space).
- **Sourcing / Licensing Decision:** Checked OpenGameArt and itch.io CC0/MIT repositories; no legitimately open-licensed (CC0 / CC-BY / MIT) sprites exist for these specific pop-culture/band/game references. To stay strictly license-clean and avoid ripped proprietary assets, all sprites were created as **original minimalist animated pixel-art SVGs** (consistent `16px` vertical pixel grid, crisp `shape-rendering="crispEdges"`, built-in 2-frame walk/motion animation, `prefers-reduced-motion` support, zero external dependencies).
- **Generated Sprites (`sprites/`):**
  1. `sprites/01-cowboy-bebop.svg` — Cowboy Bebop main crew (Spike, Jet, Faye, Ed, Ein)
  2. `sprites/02-rick-and-morty.svg` — Rick & Morty
  3. `sprites/03a-hotline-miami-1.svg` — Hotline Miami 1 playable characters (Jacket, Biker)
  4. `sprites/03b-hotline-miami-2-fans.svg` — Hotline Miami 2 The Fans (Corey, Tony, Mark, Alex, Ash)
  5. `sprites/03c-hotline-miami-2-cast.svg` — Hotline Miami 2 remaining playable cast (Richter, Beard, Manny Pardo, Evan Wright, Jake, Martin Brown, Henchman, The Son)
  6. `sprites/04-arthur-morgan.svg` — Arthur Morgan (Red Dead Redemption)
  7. `sprites/05-cyberpunk-edgerunners.svg` — Cyberpunk: Edgerunners main crew (David, Lucy, Rebecca, Maine, Dorio, Kiwi)
  8. `sprites/06-the-beatles-abbey-road.svg` — The Beatles (Abbey Road lineup: John, Ringo, Paul barefoot, George)
  9. `sprites/07-fred-again.svg` — Fred again.. (classic black hoodie)
  10. `sprites/08-kanye-mirror-mask.svg` — Kanye West (mirror mask)
  11. `sprites/09-layne-staley.svg` — Layne Staley (Alice in Chains)
  12. `sprites/10-tame-impala.svg` — Tame Impala (Kevin Parker)
  13. `sprites/11-linkin-park.svg` — Linkin Park full band (Emily Armstrong, Mike, Brad, Phoenix, Joe, Colin)
  14. `sprites/12-red-hot-chili-peppers.svg` — Red Hot Chili Peppers full band (Anthony, Flea, John, Chad)
  15. `sprites/13-lotr-fellowship.svg` — The Fellowship of the Ring (all 9 members with relative heights)
  16. `sprites/14-star-wars-vader-r2d2.svg` — Darth Vader & R2-D2
  17. `sprites/15-dune-sandworm.svg` — Dune sandworm (undulating)
  18. `sprites/16-calvin-and-hobbes.svg` — Calvin & Hobbes
  19. `sprites/17-sherlock-holmes.svg` — Sherlock Holmes
  20. `sprites/18-batman-and-joker.svg` — Batman & Joker (The Dark Knight)
  21. `sprites/19-helldiver.svg` — Helldiver (standard tactical armor & cape)
  22. `sprites/20-risk-of-rain-acrid.svg` — Acrid (Risk of Rain Returns)
  23. `sprites/21-daft-punk.svg` — Daft Punk (Guy-Manuel & Thomas Bangalter)
  24. `sprites/22-spider-man.svg` — Spider-Man
  25. `sprites/23-marvin-hhgttg.svg` — Marvin the Paranoid Android (2005 film)
  26. `sprites/24-httyd-hiccup-toothless.svg` — Hiccup & Toothless (How to Train Your Dragon)
  27. `sprites/25-shrek.svg` — Shrek
  28. `sprites/26-smoky-curtain.svg` — Curtain with smoke curling out from behind it
  29. `sprites/27-smiling-friends.svg` — Smiling Friends (Pim & Charlie)
  30. `sprites/monster-cans.svg` — 7 pixel-art Monster cans (fixed top-edge background sprite on non-reading pages)
- **Wired Pages:** `sprites.js` (bottom track) and `.top-sprites` (`monster-cans.svg`) are active on `index.html`, `links/index.html`, and `interests/index.html`; `notes/` remains completely clean for reading.
