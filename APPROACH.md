# Orbit — how I approached the assignment

## Approach

I took the brief to mean: help a student figure out which founders might be worth learning from, and make it easier to start a genuine conversation. A useful first version should show why someone is a match and give them a draft they can make their own.

That is what I built in Orbit. You can browse four founder profiles across three startups, see why each one matched, open the source, save profiles, and edit a first-note draft. I kept the sample small so the information would be easier to check. The app never sends email. The React interface uses restrained transitions to connect discovery, saved profiles, and draft notes without making the workspace feel busy.

I reviewed Mpped’s public landing page and played its workflow animation; I didn’t create an account. It shows a three-step flow: add a résumé and personal background, review people ranked by relevance and shared connections, then review personalized email drafts. The page also describes keeping track of outreach and coffee chats. I used those broad ideas to shape Orbit’s profile, match explanations, and draft review, but adapted the audience and sample data to Indian startup founders.

I kept it as a simple static site that runs without an account, paid service, or API key. For this small demo, fixed matching rules and a draft template felt easier to inspect and less likely to invent details than adding an AI model.

## Data sourcing

I picked Sarvam AI, Qure.ai, and Atlan because their work connects to areas I’m interested in: applied AI, machine learning, and data products. I used public company and founder pages, then added four founder profiles: Sarvam’s two co-founders, Qure.ai founder and CEO Prashant Warier, and Atlan co-founder Varun Banka. Each profile links to a source so a user can read more before reaching out.

This is a small starting sample, not a directory of Indian startups. If I kept building it, I’d note when I checked each page and which details it supports, then revisit those records regularly. I’d stick to company sites, founder pages, and directories that allow this use. I wouldn’t scrape sites against their rules or guess at private details.

## Email-finding method

Orbit doesn’t look up or store email addresses. If I added that later, I’d first check whether the company or founder has published a professional contact address. If not, I’d use an email finder that permits this use, then verify any address before showing it. I’d leave out invalid, risky, or catch-all results instead of guessing an address pattern. I’d also show where the result came from and when it was checked.

For a rough cost example, Hunter’s pricing page lists its annual Starter plan at $34 per month, billed annually, with 24,000 credits per year. Hunter says a found address uses one Email Finder credit and includes verification. At full use, $408 per year divided by 24,000 credits works out to about $17 per 1,000 successful lookups. That’s a plan-based estimate, not a quote for buying exactly 1,000 searches. Unused credits, taxes, currency conversion, and the time spent reviewing results all affect the real cost. Orbit itself spends $0 on email lookup because it doesn’t do any.

## Matching and personalisation

The matches are based on overlap between the profile’s interests and skills and each company’s public work. The percentage is a fixed demo score, with a short explanation beside it. It helps sort this small list; it doesn’t predict whether a founder will reply or offer a job.

The draft uses the founder’s name, the company, a product detail, and the student’s profile text. It’s meant to be a starting point. Before sending anything, the user should read the source, add a real observation, and edit the note until it sounds like them. There’s no automatic sending or made-up claim of a personal connection.

## Tools and AI used

I used OpenAI Codex as a coding assistant while making the app and writing this explanation. The app itself doesn’t call an AI model. Its matching and draft text use straightforward rules and a template, which made the results easier to review for this first version. Google Fonts supplies the typefaces. I didn’t add API keys or credentials.

## Tech stack and architecture

Orbit uses **React**, **TypeScript**, **Motion**, and Lucide icons for its interactive workspace. `src/App.tsx` manages discovery, saved profiles, drafts, and profile preferences; reusable interface elements live in `src/components/`; and `src/data/founders.ts` holds the typed sample records. `styles.css` contains the responsive design system. Vite serves the app during development and builds a static version for deployment. Versioned browser local storage remembers saved founders, editable drafts, and profile edits on that device. There’s no backend, database, or login; the source pages open in a new tab. For these current demo features, a backend would add maintenance without improving the user flow. A future shared account or larger, regularly updated founder directory would justify a server API and database.

For container delivery, a multi-stage Dockerfile builds the Vite app and serves the static output with unprivileged NGINX. Docker Compose provides a local run setup and health check. A GitHub Actions workflow builds pull requests and publishes the image to GitHub Container Registry when changes reach `main` or a version tag is pushed.

If I expanded it, I’d add a small API and database for profile and source records, with clear deletion controls. I’d keep the source and last-checked date beside each detail. Any provider credentials would stay on the server. Email sending would remain a separate step with a preview and an explicit user action.

## Costs

The prototype has no hosting or model bill. It can be run locally with Python’s built-in static server. A static host may have a free tier, depending on its current limits. If this grew, the main costs would likely be people checking company details and whatever compliant email-finding provider was chosen. The Hunter calculation above is only a planning reference; I’d check current pricing before making a purchase.

## Limitations and trade-offs

- There are only four profiles, covering three companies.
- The candidate profile is prefilled for the demo instead of collected through onboarding.
- Match scores are hand-set examples, not learned or tested against real outcomes.
- Email lookup and verification are described here but aren’t part of the app.
- The draft is a template and will need the user’s edits.
- Saved items and profile edits stay in one browser; there’s no account or sync.
- Company information can change, so someone would need to refresh the records.
- Google Fonts needs an internet connection; the rest of the page is static.

I left out bulk scraping, contact enrichment, tracking pixels, email sequences, and sending. They would add more privacy and deliverability risks before I know whether the core idea is helpful: does showing the reason for a match and offering a grounded draft make it easier to start a thoughtful conversation?

## Beyond the product (brownie points)

I’d want Orbit to help people have better conversations, not send more emails. Other job-search tools suggest a few useful directions. Simplify highlights warm paths through alumni and mutual connections; InTouch combines job or recruiter context with message drafts and follow-ups; Jobreach ties outreach to a specific opening and says it uses published addresses, with the user reviewing before sending. I’d borrow those product ideas carefully: add a way to note a real shared connection, let users attach a role or hiring post to a founder, and keep drafts and follow-ups in one place. I would not copy their products or automate bulk messages.

I’d also add filters for the kind of role and work a student cares about, a short company summary with links, and a few questions to help prepare for an informational chat. A private follow-up reminder could help users keep track without turning the app into a mass-email tool.

Before changing the ranking, I’d ask users which matches felt useful and compare those responses with a small set reviewed by people. If the list grew, I’d keep source links, dates, and correction or deletion options attached to each record. I’d consider open-weight embeddings for matching interests to company descriptions, but keep a simple fallback and show users why a result appeared.

## Source links

- Sarvam AI, [About us](https://www.sarvam.ai/about-us)
- Qure.ai, [About us](https://www.qure.ai/about-us)
- Atlan, [About us](https://atlan.com/about/) and [Varun Banka, co-founder](https://atlan.com/activate/data-mesh/)
- Hunter, [pricing](https://hunter.io/pricing/) and [Email Finder credit rules](https://help.hunter.io/en/articles/15921145-faqs-about-finding-emails-in-hunter)
- Mpped, [public product overview](https://mpped.com/)
- Simplify, [networking for job seekers](https://simplify.jobs/networking)
- InTouch, [job-search outreach workflow](https://www.intouchcopilot.com/)
- Jobreach, [how it works](https://jobreach.app/how-it-works)
