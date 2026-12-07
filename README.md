# Orbit — Founder Discovery & Thoughtful Outreach

Orbit is a responsive React concept for helping students discover startup founders whose work connects with their interests, understand why a profile may be relevant, and prepare a personal first note.

The project is intentionally research-first and local-first. It includes a small, transparent sample dataset; it does not find private contact details or send email.

## Live Demo

[Open Orbit on Vercel](https://proofr-founder-outreach.vercel.app/). This deployment uses the `orbit-local-preview` branch; `main` remains the separate full-stack version.

## Product Overview

Finding people to learn from can be difficult when a student has limited professional connections. Orbit turns that first step into a simple workflow:

1. Set the interests and skills you want to bring.
2. Explore a short, researched list of founders and why their work may connect with your profile.
3. Open the source material, save a profile, or create an editable draft note.
4. Review and personalize the note yourself. Orbit never sends it.

The sample contains four founder profiles across three Indian startups: Sarvam AI, Qure.ai, and Atlan. It is a starting sample, not a comprehensive company or founder directory.

## Product Features

### Discover

- Search profiles by person, company, location, area of work, or skill.
- Filter by AI and machine learning, data products, or health technology.
- See a plain-language match explanation and a sample profile-fit score.
- Open the public source attached to each profile.

### Save and revisit

- Save profiles to a personal shortlist.
- View and remove saved profiles from the Saved section.
- Keep profile preferences, saved profiles, and draft notes in browser storage on this device.
- Migrate saved items from the earlier Orbit prototype when its legacy browser data is available.

### Draft a note

- Generate a short editable starting point based on the sample profile and the interests you enter.
- Change the subject and message before copying or saving it.
- Reopen saved drafts from the Drafts section.
- Use the note as a prompt for your own writing; the app does not store recipient email addresses or send messages.

### Interface and accessibility

- Built as a responsive workspace for desktop, tablet, and mobile layouts.
- Motion transitions guide card entry, filtering, and dialogs; reduced-motion preferences are respected.
- Keyboard users can focus search with `⌘ K`, `Ctrl K`, or `/`.
- Dialogs support Escape, focus return, and keyboard focus cycling.

## Match Model and Data Notes

The fit percentages are manually assigned sample values used to illustrate the interface. They are not produced by a trained model, and they do not predict a reply, job opportunity, or personal connection. Match explanations are written from a student's interests and public company descriptions.

The four sample profiles link to public company or founder pages. The small list is curated for the demo; it is not a commercial leads database. Check each linked source and add your own current observation before contacting anyone.

Orbit does not search for, guess, verify, or store founder email addresses. It does not include bulk messaging, email sequencing, tracking pixels, or automatic sending. This keeps the prototype focused on research and thoughtful communication.

## Architecture

```mermaid
flowchart LR
  Static[NGINX static site] --> Browser[React workspace]
  Browser --> Dataset[Typed sample founder records]
  Browser --> Local[Versioned browser storage]
  Source[GitHub main branch] --> Build[GitHub Actions container build]
  Build --> Registry[GitHub Container Registry]
```

The app is a client-side single-page application. React state manages the current view and interactions; typed founder records live in the source tree. Browser storage keeps profile preferences, saved IDs, and editable drafts on the same device. The app has no API server, database, login, third-party AI endpoint, or email provider.

A backend would become useful if Orbit adds shared accounts, cross-device synchronization, an actively maintained directory, or server-side email verification. Until then, it would add infrastructure without improving this demo's current workflow.

## Technology Stack

| Area | Technology |
| --- | --- |
| UI | React 19, TypeScript |
| Motion | Motion for React |
| Icons | Lucide React |
| Styling | Responsive CSS |
| Development and build | Vite 8 |
| State persistence | Browser `localStorage` |
| Production container | Multi-stage Docker build, unprivileged NGINX |
| Container publishing | GitHub Actions and GitHub Container Registry |

## Project Structure

```text
proofr-outreach/
├── index.html
├── styles.css
├── vite.config.ts
├── tsconfig.json
├── src/
│   ├── App.tsx                  Workspace state and views
│   ├── main.tsx                 React entry point
│   ├── components/
│   │   ├── FounderCard.tsx      Animated profile card
│   │   ├── Overlay.tsx          Accessible dialog shell
│   │   └── Sidebar.tsx          Workspace navigation
│   └── data/
│       └── founders.ts          Typed sample profiles and scores
├── Dockerfile
├── compose.yaml
├── nginx.conf
└── .github/workflows/
    └── container.yml            Build and publish container image
```

## Run Locally

Requirements: Node.js 20.19 or later and npm.

```bash
git clone https://github.com/rithika20252024/proofr-founder-outreach.git
cd proofr-founder-outreach
npm ci
npm run dev
```

Vite prints a local development URL in the terminal. Create and inspect a production build with:

```bash
npm run build
npm run preview
```

## Run with Docker Compose

Docker Compose builds the production image and exposes the app on `http://localhost:4173`:

```bash
docker compose up --build -d
```

Check container health:

```bash
docker compose ps
curl http://localhost:4173/healthz
```

Stop the local container:

```bash
docker compose down
```

The NGINX container listens on port `8080` and returns `ok` at `/healthz`. It runs as an unprivileged user. The image contains the static production app and NGINX only.

## Container Registry

GitHub Actions builds the container on pull requests and publishes it on pushes to `main` and version tags.

```text
ghcr.io/rithika20252024/proofr-founder-outreach:main
```

For a managed container host, use the image above, expose port `8080`, and configure `/healthz` as the health-check path. For local use, Compose is the simplest option.

## Assignment Methodology

- **Startup sample:** Four profiles across three Indian startups, chosen for their publicly described work in applied AI, healthcare AI, and data products.
- **Sources:** Public company and founder pages linked from the profile cards.
- **Email discovery:** Not implemented. Orbit does not collect or validate email addresses, so the prototype has no email lookup cost.
- **AI use:** The app does not call an AI model. Match scores and draft wording use fixed examples and a template. OpenAI Codex was used as a coding assistant during development.
- **Estimated app infrastructure cost:** No API, database, or email lookup service is used by the prototype. Hosting costs depend on the selected provider and plan.
- **Future direction:** Keep verified source details alongside each record; add optional account sync only if users need it; and preserve a user review step before any external contact action.

## Limitations

- Four sample profiles do not represent the full Indian startup ecosystem.
- Fit values are examples, not measured outcomes.
- Company details can change; readers should verify them at their linked source.
- Browser storage is local to one browser and device.
- Draft text needs the user's own review and personalization.
- There is no backend, database, login, AI inference service, or email sending.
