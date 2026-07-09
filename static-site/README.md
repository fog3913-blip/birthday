# Happy Birthday — Static Website

A premium, interactive birthday experience — converted to **pure HTML5, CSS3,
and vanilla JavaScript (ES6)**, with **GSAP** for animation and a small,
dependency-free canvas confetti engine. No React, no build step, no npm
install required.

## Run it

Just open `index.html` in any browser. That's it — no server, no build,
no installation. Every asset is referenced with a relative path so it also
deploys as-is to **Netlify, GitHub Pages, Vercel, or any static host**.

## Folder structure

```
/
├── index.html              entry point — loads all CSS/JS in order
├── css/                    one stylesheet per concern
│   ├── variables.css       design tokens (colors, fonts)
│   ├── base.css            reset + shared utility classes (.glass, .font-script, ...)
│   ├── animations.css      shared @keyframes
│   ├── common.css          wax seal, section heading, particles, scroll bar, cursor trail, theme toggle
│   ├── loading.css / hero.css / letter.css / gallery.css / cake.css
│   ├── game.css / gift.css / player.css / final.css
├── js/
│   ├── data.js              ← all editable copy, photos, and playlist data
│   ├── main.js               app entry point — mounts the loading screen, then every section
│   └── modules/
│       ├── common.js         reusable widgets: WaxSeal, SectionHeading, FloatingParticles,
│       │                     ScrollProgress, CursorTrail, ThemeToggle
│       ├── confetti.js       small dependency-free canvas confetti burst engine
│       ├── loadingScreen.js  cinematic 3-phase intro
│       ├── hero.js           parallax hero, balloons, stars/hearts
│       ├── loveLetter.js     envelope open + typewriter letter
│       ├── gallery.js        masonry polaroid gallery + lightbox
│       ├── cake.js           blowable candles + confetti celebration
│       ├── miniGame.js       catch-the-hearts mini game
│       ├── mysteryGift.js    ribbon gift box reveal (message/image/video/QR)
│       ├── finalCelebration.js  fireworks, lanterns, glowing close
│       └── musicPlayer.js    floating playlist player
├── images/                  drop your own photos here
├── audio/                   drop your own MP3s here
└── assets/
    ├── favicon.svg
    └── vendor/              GSAP and a small QR-code generator, vendored as plain
                              scripts (no bundler, no npm install needed)
```

## What you can customize — just edit `js/data.js`

- **content** — every headline, subheading, and the full love letter text.
  Also controls the Mystery Gift reveal type (`message`, `image`, `video`,
  or `qrcode`) and its content.
- **photos** — the gallery. Add/remove entries, set `size` to
  `"tall" | "wide" | "square"` for the masonry layout, and edit captions.
  Point `src` at your own files in `images/` or any hosted URL.
- **playlist** — the floating music player's tracklist. Drop MP3 files into
  `audio/` and point `src` at them, e.g. `"src": "audio/our-song.mp3"`.

No other file needs to change for content updates.

## Sections, in order

1. **Loading Screen** — cinematic 3-phase fade-in intro.
2. **Hero** — full-screen parallax hero with balloons, stars and hearts.
3. **Love Letter** — click the envelope to open a hand-written, typewriter letter.
4. **Gallery** — masonry polaroid photo wall with a lightbox (arrow-key and click navigation).
5. **Cake** — blow out interactive candles, one by one or all at once.
6. **Mini Game** — catch 15 floating hearts before time runs out.
7. **Mystery Gift** — a ribboned gift box that unwraps to reveal a surprise.
8. **Final Celebration** — night sky, fireworks, lanterns, and a glowing close.

Plus: dark/light mode, a scroll progress bar, cursor-trail hearts, and a
persistent floating music player.

## Notes on third-party code

Per the "vanilla JS + GSAP" brief, everything is hand-written vanilla
JavaScript except two small, dependency-free, no-build plain `<script>`
libraries vendored locally in `assets/vendor/`:

- **GSAP** (`gsap.min.js`) — used for all animation/easing, as requested.
- **qrcode-generator** (`qrcode.min.js`) — a compact, standalone QR-code
  renderer used only if you set the gift's `revealType` to `"qrcode"`.
  Confetti/particle effects are implemented from scratch in `confetti.js`
  (no external confetti library).

Both are plain browser scripts (no npm install, no bundler) and can be
removed if you don't need QR codes.

- Gallery photos default to placeholder Unsplash URLs — swap in your own
  images via `js/data.js`.
- Music files are not included; add your own MP3s to `audio/`.
- The page sets `robots: noindex` since it's meant to be a private, personal
  link rather than a publicly indexed site.
