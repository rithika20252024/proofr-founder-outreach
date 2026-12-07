# Orbit — founder discovery & thoughtful outreach

Orbit is a polished, responsive React concept for exploring a small, sourced list of Indian startup founders, understanding why their work might connect with your interests, and preparing a thoughtful first note. It does not look up addresses or send email.

## What it includes

- Four founder profiles across three Indian startups, with links to their public sources.
- A responsive React workspace with Motion transitions and Lucide icons.
- Search, category filters, sample fit scores, and plain-language match reasons.
- A profile editor, saved list, founder details, and editable outreach drafts.
- Versioned browser-local storage for saved profiles, drafts, and preferences.
- A TypeScript and Vite build, Docker image, Docker Compose setup, and GitHub Actions image publishing workflow.

## Run locally

You need Node.js 20.19+ and npm.

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite. To create and preview a production build:

```sh
npm run build
npm run preview
```

## Run in a container

Docker Compose builds the production image and serves it locally at `http://localhost:4173`:

```sh
docker compose up --build -d
docker compose down
```

To build and run the image directly:

```sh
docker build -t orbit-founder-outreach:local .
docker run --rm -p 8080:8080 orbit-founder-outreach:local
```

The container listens on port `8080`; its health endpoint is `/healthz`. The final image uses an unprivileged NGINX server and contains only the built static site. GitHub Actions builds the image on pull requests and publishes it to GitHub Container Registry on pushes to `main` and version tags. After the first successful publish, the image is at:

```text
ghcr.io/rithika20252024/proofr-founder-outreach:main
```

For a managed container host, use that image (or build from this repository), expose container port `8080`, and set the health check path to `/healthz`.

## Tech and architecture

- **UI:** React, TypeScript, Motion, Lucide icons, responsive CSS
- **Build:** Vite and TypeScript
- **State:** browser local storage
- **Container:** multi-stage Docker build, unprivileged NGINX, Docker Compose
- **CI:** GitHub Actions publishes tagged images to GHCR

There is no backend, database, model service, email provider, login, or API key. For the current four-profile demo, browser storage is enough for saved profiles and drafts. Matching uses transparent demo scores and fixed rules. Drafts must be reviewed by the user; nothing is sent.

## Project files

```text
index.html                  Document shell and metadata
styles.css                  Responsive design system
src/main.tsx                React entry point
src/App.tsx                 Workspace views and local-first interactions
src/components/              Navigation, founder cards, and overlays
src/data/founders.ts        Typed sample profile records
APPROACH.md                 Assignment methodology
Dockerfile                  Production container build
compose.yaml                Local container run configuration
nginx.conf                  Static-site serving and health endpoint
.github/workflows/container.yml  Container build and publish workflow
```

See [APPROACH.md](./APPROACH.md) for data sourcing, matching choices, email-finding costs, limitations, and future plans.
