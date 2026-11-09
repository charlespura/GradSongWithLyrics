# Bestlink College Grad Song With Lyrics

React + TypeScript + Vite + Tailwind CSS, with graduation videos, lyrics, saved light/dark themes, and Firebase star counters.

## Local development

Use Node.js 24. Run:

```sh
npm ci
```

Copy `.env.example` to `.env` and fill in your Firebase web configuration. In PowerShell use `Copy-Item .env.example .env`.

```sh
npm run dev
```

Open the URL printed by Vite. If PowerShell blocks npm.ps1, use `npm.cmd` instead of `npm`. Source index.html now needs Vite; opening it directly or serving the source folder through Apache will not compile React/TypeScript.

```sh
npm run build
npm run preview
npm run lint
npm run format
```

The build checks TypeScript and writes the production site to `dist/`. Serve that folder with Apache or another static host. Relative asset URLs support deployment in a subfolder.

## Content and styling

- Edit songs and media URLs in `src/songs.ts`.
- Edit lyrics in `lyrics/<song-id>.txt`; only include content you have permission to display.
- The local video stays in `video/LiwanagsaDilim.mp4`.
- Components use Tailwind utilities; theme colors are in `src/styles.css`.
- `public/` is generated before development/build. Edit the original lyrics/media folders, then restart Vite or rebuild.
- The old `assets/` files are retained for reference and no longer loaded.

## Firebase

The preparation script generates `public/firebase-config.json` from `.env` or environment variables. With missing configuration, songs and lyrics work while stars are disabled.

Clicks update `starCounters/{songId}` transactionally and log to `studentLogs`. Other collections are unchanged. Logging failures do not undo a saved star. Firestore security rules control database access. Firebase web configuration is delivered to browsers; never use service-account credentials here.

## GitHub Pages

Keep these existing Actions secrets:

- `FIREBASE_API_KEY`
- `FIREBASE_AUTH_DOMAIN`
- `FIREBASE_PROJECT_ID`
- `FIREBASE_STORAGE_BUCKET`
- `FIREBASE_MESSAGING_SENDER_ID`
- `FIREBASE_APP_ID`
- `FIREBASE_MEASUREMENT_ID` (optional)

Set the Pages source to **GitHub Actions**. Pushing to `main` or manually running the workflow installs locked dependencies, builds, and deploys `dist/`.
