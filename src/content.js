// Site copy and data. Single source of truth for the app (src/sections)
// and for the static fallback rendered at build time (src/static.js).

export const SITE = {
  name: 'PROMPTD',
  legal: 'PROMPTD AI FZE',
  city: 'Dubai',
  email: 'hello@promptd.me',
  url: 'https://promptd.me/',
  instagram: 'https://instagram.com/promptdai',
  linkedin: 'https://www.linkedin.com/company/promptdai',
}

export const NAV = [
  { id: 'work', label: 'Work' },
  { id: 'services', label: 'Services' },
  { id: 'process', label: 'Process' },
]

export const HERO = {
  eyebrow: 'AI creative studio · Dubai',
  title: ['Studio-grade content', 'for your brand.', 'Made with AI, in days.'],
  sub: 'PROMPTD produces the content, the films and the marketing systems that make brands look a tier above their budget. No photoshoot, no crew, no waiting.',
  primary: 'Book a call',
  secondary: 'See the work',
}

// Three columns of work, top to bottom. `reel` plays a muted loop, `img` is a still.
// The middle tile of each column is the one fully in view on load: those three load first, and the
// middle one of the middle column is the largest image of the first screen (preloaded from index.html,
// see renderPreload in static.js).
export const WALL_SIZES = '(min-width: 900px) 18vw, 32vw'
export const WALL = [
  [
    { img: 'hair-liquid', c: 'HAIRCARE' },
    { reel: 'dreami-ad2', c: 'DREAMI' },
    { img: 'ventflow-camping', c: 'VENTFLOW' },
  ],
  [
    { reel: 'dreami-ad5', c: 'DREAMI' },
    { img: 'dreami-face1', c: 'DREAMI' },
    { reel: 'ventflow-pub', c: 'VENTFLOW' },
  ],
  [
    { img: 'dreami-persona', c: 'DREAMI' },
    { reel: 'dreami-ad3', c: 'DREAMI' },
    { img: 'hair-blonde', c: 'HAIRCARE' },
  ],
]

export const CLIENTS = ['DISC', 'DREAMI', 'VENTFLOW', 'ELECTRICOM', 'LIMITLESS', 'HAIRCARE BRAND']

export const WORK = {
  label: 'Selected work',
  title: ['Real brands.', 'Real results.'],
  intro: 'Everything below shipped to a paying client. No stock, no mockups, no photoshoot.',
}

export const CASES = [
  {
    id: 'dreami',
    tag: 'Supplements · Animated ad series',
    title: ['A gummy bear', 'with a personality.'],
    text: 'A series of 3D animated spots for a sleep and stress gummy brand: the product becomes the character. Six films, one universe, made entirely with AI and art-directed by us.',
    media: { type: 'reel', reel: 'dreami-ad2', img: 'dreami-bear' },
    results: [
      { v: '6', l: 'animated spots' },
      { v: '1', l: 'brand character' },
    ],
  },
  {
    id: 'hair',
    tag: 'Haircare · Campaign visuals',
    title: ['A studio campaign,', 'without the studio.'],
    text: 'Models, sets, styling and light: a full editorial campaign for a professional haircare line, generated and art-directed by us. Every face and every strand made with AI, indistinguishable from a real shoot.',
    media: { type: 'bento', main: 'hair-model', subs: ['hair-blonde', 'hair-liquid'] },
    results: [
      { v: 'Days', l: 'for a full campaign' },
      { v: '1', l: 'consistent visual system' },
    ],
  },
  {
    id: 'disc',
    tag: 'Healthcare · Content system',
    title: ['A content department,', 'automated.'],
    text: 'For a physiotherapy group in the UAE we built the whole pipeline: AI briefs, on-brand visuals, reels, scheduling and performance tracking, all in one studio app we run for them.',
    media: { type: 'screen', main: 'disc-saas', inset: 'disc-clinic' },
    results: [
      { v: '41.6K', l: 'followers' },
      { v: '903K', l: 'reach in 30 days' },
      { v: 'Weekly', l: 'on autopilot' },
    ],
  },
  {
    id: 'ventflow',
    tag: 'Consumer electronics · Animated ad',
    title: ['A 15-second spot,', 'three voices.'],
    text: 'An animated commercial for a portable fan, plus product visuals in real settings. Delivered in three voice versions for testing.',
    media: { type: 'reel', reel: 'ventflow-pub', img: 'ventflow-camping' },
    results: [
      { v: '15s', l: 'animated spot' },
      { v: '3', l: 'voice variants' },
    ],
  },
]

export const SERVICES = {
  label: 'What we do',
  title: ['Three ways to work', 'with us.'],
  intro: 'Pick one, or stack them. Every engagement starts with a 30-minute call.',
  cta: 'Book a call',
}

export const OFFERS = [
  {
    n: '01',
    name: 'Content retainer',
    line: 'Monthly visuals and reels, delivered ready to post.',
    points: ['8 to 15 visuals a month', 'Reels and social cuts', 'Content calendar included', 'Revisions within 48 hours'],
    visual: { type: 'mosaic', items: ['dreami-persona2', 'dreami-sleep', 'ventflow-bedroom', 'hair-liquid', 'dreami-stress'] },
  },
  {
    n: '02',
    name: 'Brand films',
    line: 'AI-made films for launches, ads and campaigns.',
    points: ['Concept and script', '15 to 60 seconds', 'Voice, music, subtitles', 'Vertical and horizontal cuts'],
    visual: { type: 'reels', items: ['dreami-ad1', 'dreami-ad4', 'dreami-ad6'] },
  },
  {
    n: '03',
    name: 'Systems',
    line: 'Sites, automations and AI assistants that keep selling.',
    points: ['Landing pages and funnels', 'Lead capture and CRM flows', 'Chatbots and AI agents', 'Live in two weeks'],
    visual: { type: 'screen', item: 'disc-saas', photo: 'disc-clinic' },
  },
]

export const STILLS = {
  label: 'Stills',
  title: ['Photoreal, on brand,', 'every time.'],
  intro: 'Client visuals, straight from our pipeline.',
  hintPinned: 'Keep scrolling to browse.',
  hintFree: 'Swipe or use the arrows to browse.',
  end: { title: ['Your brand,', 'next.'], cta: 'Book a call' },
  items: [
    { img: 'dreami-bear2', tag: 'DREAMI · 3D character', cap: 'The product, as a character.' },
    { img: 'hair-model2', tag: 'HAIRCARE · Campaign', cap: 'Editorial hair, no set.', pos: '82% 50%' },
    { img: 'hair-blonde', tag: 'HAIRCARE · Campaign', cap: 'Same light, another model.' },
    { img: 'dreami-face2', tag: 'DREAMI · UGC portrait', cap: 'A face that never sat for a camera.' },
    { img: 'ventflow-desk', tag: 'VENTFLOW · Product in context', cap: 'The product, on a real desk.' },
    { img: 'hair-platinum', tag: 'HAIRCARE · Campaign', cap: 'Platinum, under studio light.', pos: '36% 50%' },
    { img: 'dreami-persona', tag: 'DREAMI · UGC visual', cap: 'Morning light, no photographer.' },
    { img: 'hair-ring', tag: 'HAIRCARE · Education', cap: 'Hair, as an object.' },
    { img: 'dreami-face3', tag: 'DREAMI · UGC portrait', cap: 'Skin, texture, imperfections. All generated.' },
    { img: 'ventflow-camping', tag: 'VENTFLOW · Lifestyle', cap: 'On location. No location.' },
  ],
}

export const FILM = {
  label: 'Automotive · Brand film',
  hook: 'Scroll to drive.',
  title: ["One photo of the client's car.", 'A cinematic film, in 48 hours.'],
  text: 'No set. No crew. No camera. Just a prompt.',
  alt: 'Porsche brand film, advanced by scrolling',
  frames: 160,
  src: (i) => `/assets/seq/car/f-${String(i).padStart(3, '0')}.webp`,
  poster: '/assets/img/show-auto.jpg',
}

export const PROCESS = {
  label: 'How it works',
  title: ['From brief to feed', 'in days.'],
  steps: [
    { n: '01', meta: '30 minutes', name: 'Brief', text: 'A 30-minute call. We map your brand, your products and what needs to ship first.' },
    { n: '02', meta: '48 hours', name: 'Production', text: 'Concepts, then first cuts within 48 hours. You react, we refine. Two rounds included.' },
    { n: '03', meta: 'Every month', name: 'Delivery', text: 'Ready-to-post files in every format you need. Then we keep going, month after month.' },
  ],
}

export const STUDIO = {
  label: 'The studio',
  statement: "One small team in Dubai. The tools most agencies don't understand yet. Output that looks like a full production house.",
  stats: [
    { n: 6, unit: '', label: 'Brands served' },
    { n: 41, unit: 'K', label: 'Followers on a client account' },
    { n: 903, unit: 'K', label: 'Reach in 30 days, one client' },
    { n: 48, unit: 'h', label: 'First cuts delivered' },
  ],
}

export const CONTACT = {
  label: 'Now booking new projects',
  title: ["Let's make your brand", 'look a tier above.'],
  text: "A 30-minute call. We look at your brand, show you what we'd make first, and you decide. No deck, no pressure.",
  needs: ['Content retainer', 'Brand film', 'Systems', 'Not sure yet'],
}

export const FOOTER = {
  tagline: 'Stop creating content. Start prompting it.',
  links: [
    { id: 'work', label: 'Work' },
    { id: 'services', label: 'Services' },
    { id: 'process', label: 'Process' },
    { id: 'contact', label: 'Contact' },
  ],
}

// Intrinsic sizes of /assets/work/<name>.webp. A 640px wide variant exists for every image wider than 800px.
export const IMG = {
  'disc-clinic': [1536, 2752],
  'disc-saas': [1600, 1000],
  'dreami-bear': [1080, 1920],
  'dreami-bear2': [1080, 1920],
  'dreami-face1': [1152, 2048],
  'dreami-face2': [1152, 2048],
  'dreami-face3': [1152, 2048],
  'dreami-persona': [1152, 2048],
  'dreami-persona2': [1152, 2048],
  'dreami-sleep': [1600, 2866],
  'dreami-stress': [615, 1102],
  'hair-blonde': [1024, 1024],
  'hair-liquid': [1536, 2048],
  'hair-model': [1600, 904],
  'hair-model2': [1600, 904],
  'hair-platinum': [1600, 904],
  'hair-ring': [1436, 1950],
  'ventflow-bedroom': [1254, 1254],
  'ventflow-camping': [1254, 1254],
  'ventflow-desk': [1254, 1254],
}

// URL of a still, and its srcset when a 640px variant exists (undefined otherwise).
export const still = (name) => `/assets/work/${name}.webp`
export const stillSet = (name) => {
  const [width] = IMG[name]
  return width > 800 ? `/assets/work/${name}-640.webp 640w, ${still(name)} ${width}w` : undefined
}

export const ALT = {
  'disc-clinic': 'A physiotherapist working with a patient in a bright clinic room',
  'disc-saas': 'The content studio app built for a physiotherapy group, sign-in screen',
  'dreami-bear': 'A red gummy bear in a bathrobe in front of a lilac supplement jar',
  'dreami-bear2': 'Two red gummy bears in knitted jumpers on a wooden floor',
  'dreami-face1': 'Close portrait of a woman mid-sentence, filmed like a phone video',
  'dreami-face2': 'Close portrait of a woman with freckles looking at the camera',
  'dreami-face3': 'Portrait of a woman in a satin top, hand in her hair',
  'dreami-persona': 'A woman at her desk holding a green supplement jar',
  'dreami-persona2': 'A woman in a grey jumper resting on a sofa',
  'dreami-sleep': 'A lilac supplement jar with gummies on a lilac background',
  'dreami-stress': 'A green supplement jar with gummies on a green background',
  'hair-blonde': 'Profile of a blonde model with a silver hair clip',
  'hair-liquid': 'A strand of black hair dipped in liquid chrome',
  'hair-model': 'A model with dark hair in rollers under a hair dryer',
  'hair-model2': 'A model with dark hair in rollers, brushed by a round brush',
  'hair-platinum': 'Platinum hair in rollers, seen from behind, under a dryer',
  'hair-ring': 'A ring made of two-tone hair floating on a beige background',
  'ventflow-bedroom': 'A portable fan mounted on a bedroom wall next to a lamp',
  'ventflow-camping': 'A portable fan hanging inside a tent at night',
  'ventflow-desk': 'A portable fan on a desk next to a laptop',
}
