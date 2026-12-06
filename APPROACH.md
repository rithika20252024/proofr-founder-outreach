# Orbit — assignment approach

## Approach

I read the brief as a request to reduce the effort and awkwardness of starting a genuine career conversation. The first useful version should answer three things: who might be relevant, why they match, and what a respectful first note could say. I built Orbit as a compact discovery workspace: a candidate profile, four founder cards, explicit fit reasons, source links, save-for-later, and an editable draft. I kept the sample intentionally small so each entry can be checked. Drafts are for review and copying; the product does not send email.

I chose a client-side prototype because the brief values a working approach on a real sample over scale. It runs locally without an account, paid API, server, or secret. The score and copy are deterministic and inspectable rather than an opaque “AI” claim.

## Data sourcing

I chose companies whose public work intersects with applied AI, data, and useful software: Sarvam AI, Qure.ai, and Atlan. I manually curated four founder/company records from official company pages and linked each record to its source. Sarvam’s public page describes its co-founders and India-focused AI work; Qure.ai’s page lists Prashant Warier as founder and CEO; Atlan’s public story explains the company’s data collaboration roots, and its company material identifies Varun Banka as co-founder.

This is a deliberately narrow, manually reviewed seed list, not a claim to represent the Indian startup ecosystem. In a production workflow I would record source URL, date checked, fields supported by that source, and a review/refresh date. I would prefer company websites, official founder profiles, and permissioned directories. I would not scrape sites against their terms or infer private personal details.

## Email-finding method

The prototype does not contain or look up founder email addresses. For a real workflow, I would first check a company’s own public contact/team pages and use an address only when the company or founder has published it for professional contact. If no address is published, I would use a compliant email-finder provider such as Hunter with the founder’s name and company domain, then verify the returned address before presenting it. I would discard invalid, risky, and catch-all results rather than guess patterns or send to them. I would show the source, verification time, and confidence to the user. I would respect provider/site terms and data deletion requests.

For a transparent planning estimate, Hunter lists its annual Starter plan at $34/month billed annually and 24,000 credits/year on its pricing page. Its help center says an Email Finder result costs 1 credit and includes verification. Dividing the annual plan cost ($408) by 24,000 credits gives an indicative $17 per 1,000 successful lookups if every credit is used for Email Finder. This is a blended plan-equivalent estimate, not a standalone quote or guaranteed marginal cost; unused credits, plan features, taxes, currency conversion, and unsuccessful searches change the effective cost. A no-paid-vendor pilot could start with public, permissioned business contact addresses, but manual review time is still a cost. The prototype itself spends $0 on lookup or verification.

## Matching and personalisation

Each record has structured focus areas and skills. The UI displays a deterministic sample fit score and a human-readable explanation based on the overlap between Rithika’s stated interests/skills and the company’s public product focus. The score is a sorting aid, not a probability of a reply or job. A real version should expose the weighted features, let users adjust priorities, and avoid sensitive traits.

Drafts use a small template with the founder’s first name, company, a factual product detail, and the candidate’s own profile text. The user can edit the draft and subject before copying it. The interface explicitly asks the user to read the source and add a specific observation. It avoids fabricated shared history, exaggerated praise, unsupported claims, and automatic sending.

## Tools and AI used

The implementation is plain HTML, CSS, and JavaScript, with browser local storage and no model inference. I used no external AI model in the product: a language model is unnecessary for this small sample, and deterministic templates make unsupported personalization easier to avoid. Google Fonts is used for typography. No API keys or credentials are present. Research was limited to public company material linked from the product.

## Tech stack and architecture

The prototype is a static client-side app. `index.html` defines the screens and dialogs, `styles.css` provides responsive layouts, and `app.js` holds the small curated dataset and interaction logic. Browser local storage keeps the candidate’s edited interests, saved founders, and draft list on that device. The browser renders match cards and composes the editable note. External source pages open in a separate tab.

For a next version, I would move the dataset and user state to a small API with a relational database, add account consent and deletion, store source/verification metadata, and protect provider credentials on the server. A background job could refresh public company facts under each source’s terms. Sending should remain a separate explicit action with rate limits and a preview.

## Costs

The local prototype has no hosting or backend bill. It uses a system Python static server for local preview; hosting it as a static site can be done on a free tier, subject to that provider’s current limits. There are no model inference costs because the app uses no model. The primary recurring cost at scale would be human research and data-quality review, followed by any compliant email-finding/verification provider. The estimate above uses Hunter’s published annual Starter price only as a planning benchmark; it should be rechecked before purchasing.

## Limitations and trade-offs

- Four records are not broad coverage; the sample is curated to show the workflow.
- The profile is prefilled for this demo and is not an onboarding flow.
- Fit scores are illustrative fixed values, not learned or empirically validated.
- Email discovery and verification are explained but not connected; no addresses are stored.
- The draft template is deterministic and may need substantial human editing.
- State is browser-local and does not sync across devices; there is no login, server, or shared workspace.
- Company details can change, so source freshness needs a production process.
- Google Fonts requires internet access; the rest of the interface is static.

I cut automated scraping, broad enrichment, model-generated emails, tracking pixels, sequences, and sending. Those features add cost and privacy risk before validating the core question: do useful explanations and a grounded draft help someone take a better first step?

## Beyond the product (brownie points)

I would make this a “conversation quality” tool rather than an email-volume tool. Next I would add a user-controlled role and values filter, a short source-backed company brief, suggested questions for an informational chat, and a private log of follow-ups. I would learn from user feedback such as “relevant / not relevant” and compare ranking quality against a small, human-labelled set before changing weights.

At greater scale, company facts and contacts should be separate records with provenance, timestamps, retention rules, and confidence. An ingestion queue should accept only permitted sources and support correction/deletion. Ranking could combine interpretable structured features with local/open-weight embeddings for semantic interests, while keeping a rule-based fallback and showing reasons. A review queue, rate limits, audit events, and opt-in sending controls would help protect quality and prevent accidental bulk outreach.

## Source links

- Sarvam AI, [About us](https://www.sarvam.ai/about-us)
- Qure.ai, [About us](https://www.qure.ai/about-us)
- Atlan, [About us](https://atlan.com/about/) and [Varun Banka, co-founder](https://atlan.com/activate/data-mesh/)
- Hunter, [pricing](https://hunter.io/pricing/) and [Email Finder credit rules](https://help.hunter.io/en/articles/15921145-faqs-about-finding-emails-in-hunter)
