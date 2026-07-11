# PROMPTD AI

Marketing website for PROMPTD AI, an AI-native creative studio based in Dubai.

## Local development

```bash
npm install
npm run dev
```

## Production checks

```bash
npm run lint
npm run build
npm run preview
```

The site is configured for Netlify. The project inquiry form uses Netlify Forms and redirects successful submissions to `/thanks.html`.

## Media

Large image and video assets live in `public/assets`. Videos outside the first viewport should use `preload="metadata"` or `preload="none"` and a poster image.
