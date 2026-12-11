# PROMPTD AI

Website of PROMPTD AI ([promptd.me](https://promptd.me)): one dark, scroll-driven page.
Vite, React 19, framer-motion and Lenis. No CSS framework.

## Commands

```bash
npm install
npm run dev       # local server with hot reload
npm run lint
npm run build     # writes dist/
npm run preview   # serves dist/ as it will be deployed
```

## Where things live

| Path | What it holds |
| --- | --- |
| `src/content.js` | Every word and number on the page, plus image sizes and alt texts. Change copy here and nowhere else. |
| `src/sections/` | One file per part of the page: `Hero`, `Work` (cases and stills), `Offers`, `Film`, `Studio` (process and studio), `Contact` (contact and footer). |
| `src/lib.jsx` | Shared pieces: `Anchor`, `WordsIn`, `Reveal`, `Counter`, `SecHead`, icons, logo. |
| `src/media.jsx` | `Img`, `Reel`, `ReelPoster`, `PlayToggle`. |
| `src/core.js` | Constants, scroll helpers and hooks (`usePinned`, `useMedia`, `usePlayback`, `hold`). |
| `src/index.css` | Tokens, reset, type, buttons, navigation. |
| `src/sections.css` | One block per section, in page order. |
| `src/static.js` | Built from `content.js` at build time: the script-free page inside `<noscript>`, `/llms.txt`, and the preload of the first screen's main image. Wired in `vite.config.js`. |
| `public/assets/` | All media. |

## Media

**Stills** go in `public/assets/work/<name>.webp`. Any image wider than 800px also needs
`<name>-640.webp`. Register the size in `IMG` and the description in `ALT` (`src/content.js`).

**Reels** go in `public/assets/reels/`: `<id>.mp4` (720x1280, no audio), `<id>.webp` (poster) and
`<id>-sm.mp4`, a 480px wide copy served wherever the reel is shown small (hero wall, services,
case cards on phones). It is less than half the weight. To make it:

```bash
ffmpeg -i <id>.mp4 -vf "scale=480:-2:flags=lanczos" -c:v libx264 -crf 29 -preset slow -pix_fmt yuv420p -an -movflags +faststart <id>-sm.mp4
```

**The film** is a sequence of frames in `public/assets/seq/car/f-001.webp` to `f-160.webp`, drawn
on a canvas as the page scrolls. The count is `FILM.frames` in `src/content.js`. Frames load only
when the section comes near the screen.

## How the page behaves

- **Pinned sections** (stacking case cards, services, stills rail, film) only run on screens at
  least 1024px wide and 620px tall. Below that, and for visitors who ask for reduced motion, the
  same markup falls back to a normal flowing layout. The switch is `usePinned()` in `src/core.js`,
  and the CSS for it hangs on the `.is-pinned` class.
- **Reduced motion**: no smooth scroll, no pinned sections, videos stay on their poster until the
  visitor presses play, and the film is shown as a single image.
- **Contact has no backend.** The brief builds an email and opens the visitor's mail app
  (`mailto:`). Nothing is stored or sent from the page.
- **First paint**: hero entrances start at opacity 0.01 rather than 0, so the browser counts the
  content as painted from the first frame. Keep it that way when editing `Hero.jsx`.

### One framer-motion rule

When a scroll progress drives `opacity` through `useTransform(progress, [a, b], [from, to])`, the
input range must run from 0 to 1. framer-motion hands such animations to the browser's scroll
timeline, and with a partial range the browser fills the gaps from the element's own style, so the
value drifts back instead of holding. Use `hold(a, b, from, to)` from `src/core.js`, which pads the
range:

```js
const opacity = useTransform(scrollYProgress, ...hold(0.2, 0.32, 1, 0))
```

## Deploy

The site is on Netlify (site `promptdme`): it runs `npm run build` and publishes `dist/`.
Caching and security headers are in `netlify.toml`.

**Every push to `main` goes live on promptd.me.** So:

1. Work on a branch.
2. Build, then publish a private preview. This gives a temporary address and leaves the live site alone:

   ```bash
   npm run build
   ```

   ```bash
   netlify deploy --dir dist --no-build --site promptdme
   ```

   Without `--prod` this is always a draft. Never add `--prod` from a branch.

3. Merge into `main` only when the preview is approved.

## Before shipping

- `npm run lint` and `npm run build` pass.
- No console errors or warnings.
- Checked at 390, 768, 1024 and 1440px wide, and with reduced motion turned on.
- No client is named or shown without their agreement.
