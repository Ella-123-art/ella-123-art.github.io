# Emmanuella Martey Odetsi

Personal portfolio for Emmanuella Martey Odetsi, a data and cloud engineer based in Tema, Ghana. It is a static Vite + React site. All of the words on the page live in one file.

## Edit the content

Open [`src/data/content.ts`](src/data/content.ts).

- `profile` — name, headline, location, email, LinkedIn, GitHub, and the CV link.
- `about.paragraphs` — the About section. Each string is one paragraph.
- `story.paragraphs` — the My story section. Each string is one paragraph.
- `skillGroups` — the five skill groups. Add or remove items in `items`.
- `experience` — the timeline, newest first. Each role has `points` (the bullets).
- `education` and `certifications` — study and credentials. A certification with `status: 'Preparing'` is shown as in progress.
- `principles` — the How I work section.
- `projects` — case studies from her public GitHub repositories. `problem`, `did`, and `outcome` come from that repo’s README. `steps` is only for the UI studies (research, wireframes, decisions). Set `liveUrl` only when the README itself publishes a live app. Order in this array is the order on the page.

Do not add a phone number, home address, date of birth, or ID number.

### CV download

The Download CV button points at `profile.cvUrl`, which is [`public/Emmanuella_Martey_Odetsi_CV.pdf`](public/Emmanuella_Martey_Odetsi_CV.pdf). Replace that file to change what visitors download, and keep the name in `cvUrl` in sync.

### Projects

The Projects section lists public repositories from [github.com/Ella-123-art](https://github.com/Ella-123-art). Forks, empty repositories, and short exercise repos are not included. To feature another repository, add an object to `projects`. To remove one, delete its object.

## Run it locally

```bash
npm install
npm run dev
```

The dev server is [http://127.0.0.1:43123](http://127.0.0.1:43123).

Other scripts:

```bash
npm run build    # typecheck and write the static site to dist/
npm run preview  # serve dist/ on port 43123
npm run lint
```

## Deploy

`npm run build` produces a static `dist/` folder. Upload that folder to any static host.

- **Netlify or Cloudflare Pages:** build command `npm run build`, publish directory `dist`.
- **GitHub Pages:** build, then publish `dist`. If the site is served from a subpath (for example `https://username.github.io/repo/`), set `base` in `vite.config.ts` to `'/repo/'` and rebuild.

No environment variables or API keys are required.
