# Orbit — thoughtful founder outreach

Orbit is a small, research-first outreach prototype for an early-career builder exploring Indian startups. It turns a candidate profile and a short, sourced founder list into explainable matches and editable first-contact drafts.

## Run it

No install, account, API key, build step, or backend is needed. From this folder, run:

```sh
python3 -m http.server 4173
```

Then open [http://localhost:4173](http://localhost:4173). You can also open `index.html` directly, though clipboard access works best on localhost.

## What works

- Search and filter a curated four-person sample.
- See a fit score and plain-language reasons for each match.
- Open a research trail to the company source.
- Save founders and tailor the interest profile; both persist in browser local storage.
- Generate and edit a personalized draft, then copy it to the clipboard.
- No email addresses are stored and no email can be sent.

## Data and safety

Company and founder descriptions link to primary public sources in the UI. The list is a hand-curated demo, not a live company database. Profile notes, saved people, and draft counts stay in local storage on the current browser. The app has no analytics, tracking, or network calls beyond loading Google Fonts and opening source links. Do not treat a fit score as a hiring signal.

See [APPROACH.md](./APPROACH.md) for the assignment write-up and methodology.
