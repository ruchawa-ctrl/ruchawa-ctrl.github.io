# Rucha Walvekar — Portfolio

A responsive, content-driven portfolio built with React, Vite, TypeScript, Tailwind CSS, and Framer Motion. The site is read-only for visitors and has no backend; contact uses your email app.

## Run locally

```bash
npm install
npm run dev
```

Vite prints the local URL after startup. To create and preview a production build:

```bash
npm run build
npm run preview
```

## Edit the content

Update the typed seed data in [`src/data/content.ts`](./src/data/content.ts). Profile, social links, roles, projects, skills, education, Bytes & Bliss content, and theme settings live in that file. Add projects by adding an object to `projects`; add skills by editing a group in `skills`. After making changes, run `npm run build` and deploy the updated build.

The email address is set in `social.email`. Set `social.resumeUrl` to the URL or public path of your resume PDF when it is ready.

There is no browser admin mode. Visitors cannot modify the published portfolio; only changes made to the source content and deployed through your hosting account affect the site. The theme object controls the accent color and font stacks. The light/dark switch is a visitor preference saved locally and does not change portfolio content.

## Deploy to GitHub Pages

This repository's GitHub Pages site publishes the root of the `main` branch. Run `npm run build` before committing: Vite writes the compiled site and assets to the repository root so Pages can serve them directly. Commit the generated `index.html` and `assets/` files along with your source changes, then push to `main`. GitHub Pages deploys the update automatically; check the **Actions** tab for its status.

No environment variables or backend services are required.
