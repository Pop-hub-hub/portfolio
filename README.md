# Abdalrhman Mostafa — Software Engineering Portfolio

A responsive, recruiter-focused portfolio implemented in Angular 19. It is a single-page experience with sections for selected work, professional experience, technical skills and contact information. Enterprise case-study graphics are schematic illustrations; no private client code, credentials, data or screenshots are included.

## Local development

Use a Node.js version compatible with Angular 19.

```bash
npm ci
npm start
```

Open http://localhost:4200/.

## Production build

```bash
npm run build
```

Vercel can use the existing Angular project settings. The production browser assets are generated under `dist/portfolio/browser`. The Vercel rewrites preserve older shared entry points such as /home, /projects, /experience and /contact.

## Source layout

- `src/app/components/`: standalone Angular sections and navigation
- `src/styles.scss`: shared responsive design, typography and color tokens
- `public/`: profile photo, public project images, favicon and CV

This redesign maintains the existing repository and is intended to be reviewed on a separate branch before publishing. The updated CV is included in the review copy; confirm it is the intended publicly downloadable version before deploying.

The older PrimeNG guide files in the repository document the previous interface and are retained for historical context.
