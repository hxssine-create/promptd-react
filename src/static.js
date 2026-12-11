// Script-free renderings of the page content, built from the same data as the app.
// renderStatic() goes inside <noscript> in index.html, so crawlers and AI assistants that do not run
// JavaScript still read the whole site. renderLlms() becomes /llms.txt. Both are wired in vite.config.js.
import {
  CASES,
  CLIENTS,
  CONTACT,
  FILM,
  FOOTER,
  HERO,
  OFFERS,
  PROCESS,
  SERVICES,
  SITE,
  STILLS,
  STUDIO,
  WALL,
  WALL_SIZES,
  WORK,
  still,
  stillSet,
} from './content.js'

const esc = (value) =>
  String(value).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

const line = (parts) => parts.join(' ')
const list = (items) => `<ul>${items.map((item) => `<li>${esc(item)}</li>`).join('')}</ul>`
const result = (r) => `${r.v} ${r.l}`
const stat = (s) => `${s.n}${s.unit} ${s.label}`

// <link rel="preload"> for the largest image of the first screen: the middle tile of the hero wall.
// The page is rendered by JavaScript, so without this the browser only learns about the image once
// the script has run. Attributes mirror the <img> that Img renders for that tile.
export function renderPreload() {
  const tile = WALL[1][1]
  if (!tile?.img) return ''
  const set = stillSet(tile.img)
  const responsive = set ? ` imagesrcset="${esc(set)}" imagesizes="${esc(WALL_SIZES)}"` : ''
  // href is only read by browsers without imagesrcset support: give them the 640px file, the usual pick.
  const href = set ? set.split(' ')[0] : still(tile.img)
  return `<link rel="preload" as="image" href="${esc(href)}"${responsive} fetchpriority="high" />`
}

export function renderStatic() {
  const cases = CASES.map(
    (c) =>
      `<article><p>${esc(c.tag)}</p><h3>${esc(line(c.title))}</h3><p>${esc(c.text)}</p>${list(c.results.map(result))}</article>`,
  ).join('')
  const offers = OFFERS.map(
    (o) => `<article><h3>${esc(o.name)}</h3><p>${esc(o.line)}</p>${list(o.points)}</article>`,
  ).join('')
  const steps = PROCESS.steps
    .map((s) => `<li><h3>${esc(s.name)}</h3><p>${esc(s.text)}</p></li>`)
    .join('')
  const stills = list(STILLS.items.map((s) => `${s.tag}: ${s.cap}`))

  return `<div class="static">
<header><p><strong>${esc(SITE.name)}</strong> · ${esc(HERO.eyebrow)}</p><h1>${esc(line(HERO.title))}</h1><p>${esc(HERO.sub)}</p><p><a href="mailto:${esc(SITE.email)}">${esc(HERO.primary)}: ${esc(SITE.email)}</a></p></header>
<section><h2>Trusted by</h2>${list(CLIENTS)}</section>
<section><h2>${esc(line(WORK.title))}</h2><p>${esc(WORK.intro)}</p>${cases}</section>
<section><h2>${esc(line(SERVICES.title))}</h2><p>${esc(SERVICES.intro)}</p>${offers}</section>
<section><h2>${esc(line(STILLS.title))}</h2><p>${esc(STILLS.intro)}</p>${stills}</section>
<section><h2>${esc(line(FILM.title))}</h2><p>${esc(FILM.label)}. ${esc(FILM.text)}</p></section>
<section><h2>${esc(line(PROCESS.title))}</h2><ol>${steps}</ol></section>
<section><h2>${esc(STUDIO.label)}</h2><p>${esc(STUDIO.statement)}</p>${list(STUDIO.stats.map(stat))}</section>
<section><h2>${esc(line(CONTACT.title))}</h2><p>${esc(CONTACT.text)}</p><p><a href="mailto:${esc(SITE.email)}">${esc(SITE.email)}</a> · <a href="${esc(SITE.instagram)}">Instagram</a> · <a href="${esc(SITE.linkedin)}">LinkedIn</a></p></section>
<footer><p>${esc(FOOTER.tagline)}</p><p>© ${new Date().getFullYear()} ${esc(SITE.legal)} · ${esc(SITE.city)}</p></footer>
</div>`
}

export function renderLlms() {
  const offers = OFFERS.map((o) => `- **${o.name}**: ${o.line} ${o.points.join('. ')}.`).join('\n')
  const cases = CASES.map(
    (c) => `- **${line(c.title)}** (${c.tag}). ${c.text} Results: ${c.results.map(result).join(', ')}.`,
  ).join('\n')
  const steps = PROCESS.steps.map((s, i) => `${i + 1}. **${s.name}**: ${s.text}`).join('\n')
  const stats = STUDIO.stats.map((s) => `- ${stat(s)}`).join('\n')

  return `# PROMPTD AI

> ${HERO.eyebrow}. ${line(HERO.title)} ${HERO.sub}

## Services

${SERVICES.intro}

${offers}

## Selected work

${WORK.intro}

${cases}
- **${line(FILM.title)}** (${FILM.label}). ${FILM.text}

## How it works

${steps}

## The studio

${STUDIO.statement}

${stats}

## Contact

${CONTACT.text}

- Email: ${SITE.email}
- Website: ${SITE.url}
- Instagram: ${SITE.instagram}
- LinkedIn: ${SITE.linkedin}
- Company: ${SITE.legal}, ${SITE.city}
`
}
