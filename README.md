# Ashish Biradar | Portfolio

A single-page React portfolio in JavaScript and JSX, with Vite and plain CSS. The site uses local WebP images, a bundled Inter variable font and Lucide icons. No API keys, cloud account or database are required.

## Look at the site

Extract the ZIP and open **Preview.html** directly in a browser. This self-contained snapshot works offline. External links need internet access. The source index.html is the Vite entry point.

## Run locally

Use Node.js 22.12+ on the 22.x line or Node 24. In VS Code, open the folder containing package.json and run

```sh
npm ci
npm run dev
```

Open the local address Vite prints. Editing the source updates the development site. On Windows, if PowerShell blocks npm.ps1, use npm.cmd in place of npm.

## Edit the site

| File | Contents |
| --- | --- |
| src/content.js | Public links, availability, role, dates, experience, projects, achievements and technology list |
| src/main.jsx | Intro, about copy, navigation, theme, project details, contact actions |
| src/Art.jsx | Product and project illustrations, waves and trophy |
| src/style.css | Layout, typography, light and dark variables, reduced motion and responsive rules |
| public/images/ | Local WebP assets |

The first two project entries use custom illustrations. Leave their IDs as speech and code or update ProjectArt when changing those featured items. Additional projects appear under More projects. Add a demo URL to an entry to show a demo link inside its details.

## Before publishing

- The role dates follow the November 2026 résumé. Update the end date if the internship has ended. Verify availability, coding stats, repository visibility and public sharing on the existing Drive résumé and certificate links.
- The cutout portrait is an AI interpretation of the supplied photo. Replace public/images/ashish.webp with a square transparent WebP of your real portrait if preferred. The fragrance photo and UI illustrations are concept art. Use approved product screenshots before presenting them as original product views.
- The site remembers the selected theme in local storage. It initially uses the system preference. The email link launches a mail client and the copy button has a selection fallback.
- The résumé button uses the original site's Google Drive link. No private résumé copy, phone number, credentials or trackers are bundled in the site.

## Build and deploy

Run npm run build to regenerate dist, then npm run preview to serve the production build locally. Run npm run offline to rebuild and regenerate Preview.html after changes. The offline helper targets this app's single JS and CSS bundles and three image files. Update scripts/offline.cjs if adding more assets.

For Vercel, import the project directory with package.json, select the Vite preset, build with npm run build and publish dist. For a static host, serve the contents of dist. The ZIP includes a ready-built dist for convenience. Keep the source files in version control. The generated snapshot, dependencies and dist are ignored by Git.

Third-party license notices are in public/THIRD-PARTY-NOTICES.txt.
