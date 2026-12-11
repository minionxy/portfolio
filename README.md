# Gautham Krishna R. — Portfolio

A responsive light-theme portfolio for Python, AI/ML, and full-stack development. Built with React, Vite, Tailwind CSS, Framer Motion, React Router, Lucide, and Devicon. Fonts and project images are served locally.

**Website:** https://minionxy.github.io/portfolio/

## Run locally

Use Node.js 24 and npm.

```sh
npm ci
npm run dev
```

Open the URL printed by Vite, normally `http://127.0.0.1:5173/portfolio/`.

```sh
npm run build
npm run preview
```

The production output is `dist/`. Do not open the source `index.html` directly in a browser: Vite builds the React application and its assets.

## Features

- Responsive floating navigation with mobile menu and active section highlighting.
- Locally bundled fonts, optimized WebP images, reduced-motion support, and replayable scroll reveals.
- Card-specific entrances, short staggered sequences, subtle desktop hover elevation, and keyboard focus highlights. Touchscreens avoid hover movement; reduced-motion settings use short fades without translation or scaling.
- Four verified projects with category filters and individual case studies.
- All eleven skill categories, education, certifications, and achievements.
- Resume preview and PDF download.
- Public GitHub repository cards and a 30-day public-event activity chart, with loading, empty, error, and retry states.
- Accessible contact validation and real Formspree submission status.
- SEO metadata, structured data, favicon, and social preview.

## Edit content

`src/data.js` is the central source for personal details, projects, skills, education, and certifications. Page components are in `src/pages/`; shared components are in `src/components/`. Design tokens and responsive styles are in `src/styles.css`, alongside Tailwind utilities.

The original portrait, project screenshots, and resume remain in the repository root. The deployed assets are in `public/`. After replacing an original image, run:

```sh
npm run assets
```

When updating the resume, replace both the original `gauthamresume.pdf` and `public/gauthamresume.pdf`.

## Contact form

The owner-supplied public endpoint `https://formspree.io/f/xjyrykzb` is configured in `src/components/Contact.jsx`. It is a form destination, not a secret API key. The form posts JSON to Formspree and shows success only after an accepted response. Errors preserve the message for retry. The recipient email remains available as a direct contact link.

To override the endpoint, copy `.env.example` to `.env.local` and set `VITE_FORMSPREE_ENDPOINT`. An explicitly empty value enables email-draft preparation instead of server submission. Rebuild after changing environment values. Do not put private credentials in `VITE_` variables; these are included in the browser bundle.

Manage delivery settings, allowed domains, spam protection, and recipient verification in the Formspree account. Automated tests intercept form requests; they do not send emails. Inbox delivery requires a real submission and the Formspree account to be active.

## GitHub data

The application requests public repositories and up to 100 recent public events from GitHub's REST API, without a token. The 30-day visualization is explicitly public-event activity, **not** a full contribution count or a fabricated heatmap. A link opens the full contribution history on GitHub. Rate limits and unavailable requests show a retry state without blocking the rest of the site. Successful results are cached in memory for ten minutes.

The repository cards show the four most recently updated eligible repositories. Forks, archived repositories, and names in `profile.hiddenRepositories` in `src/data.js` are excluded. The hidden list currently contains `daamu` and `damuu`; the next recent repositories fill their places automatically.

## Validation

```sh
npm test
npm run build
npx playwright test
```

Browser tests cover six viewport widths, horizontal overflow, images, filtering, hash-route refresh, resume access, mobile keyboard navigation, Formspree success and failure, GitHub recovery, and WCAG accessibility checks. On Windows they use installed Microsoft Edge. On Linux/CI, install the browser first with `npx playwright install --with-deps chromium`; the configuration uses Chromium when `CI=true`.

## Deploy to GitHub Pages

The [Vite GitHub Pages workflow](https://vite.dev/guide/static-deploy.html#github-pages) is configured in `.github/workflows/deploy.yml`:

1. In repository Settings → Pages, select **GitHub Actions** as the build source.
2. Push to `main`; the workflow installs locked dependencies, tests, builds, and deploys `dist/`.
3. The base path is `/portfolio/`, matching the existing website address.

React Router uses hash routes, such as `/#/projects/steth-ai`. Direct links and refreshes work on static hosting without server rewrite rules. Deployment does not require a backend or database.

## Deploy to Vercel

Import this GitHub repository, choose the Vite preset, use `npm run build` and output directory `dist`, and set `VITE_BASE_PATH=/`. Update the canonical and Open Graph URLs in `index.html` if the primary domain changes. Hash routes need no rewrites.

## Content provenance and items awaiting information

Education, certifications, achievements, dates, and individual contributions were checked against the supplied resume. Microorganism Detection and Steth.AI also link to their verified public repositories. The resume identifies an MCA graduate (2024–2026), rather than a current student.

- The recommended speech-correction project is not published: no supporting details or public repository were provided.
- No employment or internship claims were added because the resume does not document them.
- Certificate verification URLs were not supplied. The site links to the resume instead of inventing verification links.
- No numeric model accuracy, clinical validation, invented demo links, or fabricated project results are published.
- Pure Harvest and Department Fest have no verified public repository or live-demo URL; their case studies use the original screenshots and resume details.

Provide any missing information in `src/data.js` once it can be verified.
