# Guled Ahmed — portfolio

This folder is the portfolio site for Guled Ahmed, a junior developer (front-end / React) in London. The page has a hero, about, skills, projects, experience and education, contact, and a footer.

The repository README (one level up) is the same guide for someone landing on GitHub. Commands below assume you are already inside `guled-react-app`.

Once GitHub Pages is turned on, the site is published at:

**https://guled2305-byte.github.io/my-portfolio/**

## Tech stack

- React 19
- Vite 8
- CSS (no component library)
- GitHub Actions, which builds this folder and deploys `dist`

Navigation uses in-page links, so there is no client-side router and GitHub Pages does not need a SPA fallback.

## Run it

```bash
npm install
npm run dev
```

Vite prints a local URL.

```bash
npm run lint
npm run build
npm run preview
```

A local build uses `/` as the Vite base, so preview works at the root of the preview server. On GitHub Actions the workflow sets `VITE_BASE_PATH` to `/${{ github.event.repository.name }}/`. After the repository is renamed to `my-portfolio`, that base is `/my-portfolio/`.

## Edit projects

[`src/data/projects.js`](src/data/projects.js) is the list the page renders.

| Field | What it does |
| --- | --- |
| `title`, `summary`, `tags` | The card text |
| `repoUrl` | GitHub repository or folder |
| `demoUrl` | Optional live demo. `""` hides the link |
| `image` | Optional screenshot. `""` hides it. A full `https://` URL, or a file in `public/` such as `"profile.jpg"` |
| `imageAlt` | The image stays hidden until this describes the picture |

## Edit links, email, CV, and a photo

[`src/data/site.js`](src/data/site.js):

- `githubUrl` and `linkedinUrl` — the contact links
- `email` — `""` hides the email link
- `cvUrl` — `""` hides the CV link. A URL, or a file in `public/` such as `"cv.pdf"`
- `portraitSrc` — `""` shows the GA initials mark. A URL, or a file in `public/` such as `"portrait.jpg"`

## Edit experience

[`src/data/experience.js`](src/data/experience.js). The roles on the page are Junior Developer at Luul (November 2026 to present), Sales Assistant at Screwfix, Swiss Cottage (September 2026 to present), and Support Engineer at Cerco (January 2026 to June 2026). Change `role` if a title needs updating. An empty `role` hides the title and shows the organisation name instead.

## Deploy

The workflow is [`../.github/workflows/deploy-pages.yml`](../.github/workflows/deploy-pages.yml). A push to `main` builds this folder and deploys `dist`.

Turn Pages on once:

1. Repository **Settings → Pages**.
2. **Build and deployment → Source: GitHub Actions**.
3. Push to `main`, or re-run **Deploy to GitHub Pages**.

Live URL after that: https://guled2305-byte.github.io/my-portfolio/

The workflow reads the repository name when it builds, so renaming the repository does not require a change in `vite.config.js`.
