# Guled Ahmed

Portfolio site for Guled Ahmed, a junior developer (front-end / React) in London. One page: a hero, about, skills, projects, experience and education, contact, and a footer.

Once GitHub Pages is turned on, the site is published at:

**https://guled2305-byte.github.io/my-portfolio/**

The app lives in [`guled-react-app`](guled-react-app).

## Tech stack

- React 19
- Vite 8
- CSS (no component library)
- GitHub Actions, deploying the Vite build to GitHub Pages

The navigation is in-page links (`#projects` and the rest). There is no client-side router, so GitHub Pages does not need a 404 redirect for routes.

## Run it locally

From the repository root:

```bash
cd guled-react-app
npm install
npm run dev
```

Vite prints a local URL. Other scripts, run inside `guled-react-app`:

```bash
npm run lint
npm run build
npm run preview
```

A build on your machine uses `/` as the Vite base, so `npm run preview` serves the site at the root of the preview server. A build on GitHub Actions sets `VITE_BASE_PATH` to `/${{ github.event.repository.name }}/`, so the asset paths follow the repository name. After the repository is renamed to `my-portfolio`, that base is `/my-portfolio/`.

## Edit projects

Open [`guled-react-app/src/data/projects.js`](guled-react-app/src/data/projects.js). Each object is one project:

| Field | What it does |
| --- | --- |
| `title`, `summary`, `tags` | The card text |
| `repoUrl` | GitHub repository or folder. Shown as “View on GitHub” |
| `demoUrl` | Optional live demo. Leave `""` and the link stays hidden |
| `image` | Optional screenshot. Leave `""` and no image is shown. Use a full `https://` URL, or a file you put in `guled-react-app/public/` (for example `"profile.jpg"`) |
| `imageAlt` | Required for the image to appear. Describe the picture |

## Edit links, email, CV, and a photo

Open [`guled-react-app/src/data/site.js`](guled-react-app/src/data/site.js).

- `githubUrl` and `linkedinUrl` are the contact links
- `email` — leave `""` and no email is shown. Set an address when you want one public
- `cvUrl` — leave `""` and no CV link is shown. Set a URL, or a file name in `public/` such as `"cv.pdf"`
- `portraitSrc` — leave `""` and the hero shows a GA initials mark. Set a URL or a file in `public/` such as `"portrait.jpg"` when you have a photo you want to use

## Edit experience

Open [`guled-react-app/src/data/experience.js`](guled-react-app/src/data/experience.js). The roles on the page are Junior Developer at Luul (November 2026 to present), Sales Assistant at Screwfix, Swiss Cottage (September 2026 to present), and Support Engineer at Cerco (January 2026 to June 2026). Change `role` if a title needs updating. An empty `role` hides the title and shows the organisation name instead.

## Deploy

The workflow is [`.github/workflows/deploy-pages.yml`](.github/workflows/deploy-pages.yml). On every push to `main` it installs `guled-react-app`, runs `npm run build`, and deploys the `dist` folder with GitHub Pages. You can also run it by hand from the Actions tab (“Deploy to GitHub Pages”).

Pages still has to be switched on once, in the repository settings:

1. Open **Settings → Pages**.
2. Under **Build and deployment**, set **Source** to **GitHub Actions**.
3. Push to `main`, or re-run the workflow.

After that, the live URL is https://guled2305-byte.github.io/my-portfolio/

The workflow reads the repository name when it builds, so renaming the repository does not require a change in `vite.config.js`.

## What this replaced

The folder used to be a Vite practice app: a “My React Website” header, a counter, products, a name list, a greeting form, and a users list, plus a nested untouched `my-react-app` starter. Those pieces, the Vite template styles, and `react.svg` / `vite.svg` are gone.
