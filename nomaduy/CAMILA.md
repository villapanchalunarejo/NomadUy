# Camila and WhatsApp

Camila is mounted once in the shared locale layout, for every public ES/EN/PT page. The WhatsApp action opens https://wa.me/59897579380 with a localized message. Studio is intentionally excluded.

The Camila launcher is shown only when `OPENAI_API_KEY` is available at build time. WhatsApp stays visible independently. Redeploy after configuring the key.

## Configuration

- `OPENAI_API_KEY`: server-only API credential. Never use a `NEXT_PUBLIC_` name.
- `CAMILA_MODEL`: optional Responses model supporting `web_search`; defaults to `gpt-5-mini`.
- Existing `SANITY_PROJECT_ID`, `SANITY_DATASET` and optional `SANITY_API_TOKEN` supply published content.

## Retrieval

Uses the complete existing catalog: published guide bodies, places and facts, route itineraries, static directories and service links, the intent FAQs, the site's identity, and approved community recommendations. Cached for one hour. It retrieves matching published NomadUY HTML pages as additional context. The server fetches only fixed NomadUY URLs, never a visitor-supplied external URL. External source verification uses hosted web search limited to relevant linked providers and official domains, with clickable citations. Blocked or unavailable external pages cannot be guaranteed accessible.

## Privacy and usage

Conversation stays in component memory only and survives navigation within a locale. Changing language or starting a new conversation clears it. No question text is logged, and the Responses request uses `store: false`. The provider still applies its own data processing terms. The browser explains AI processing before submission. History accepts only bounded user/assistant turns.

Requests are same-origin, length-limited and time-limited. In-memory rate limits are best-effort per warm server instance (8/minute and 40/hour per IP; 60/minute globally per instance), not a distributed spending cap. Set provider project budgets and Vercel WAF limits before high-traffic promotion. No automatic provider retry occurs. Up to two web tool calls per answer and 1800 output tokens.

## Validation

Run TypeScript, ESLint, the focused `scripts/test-camila.test.ts` suite, and a production build. Live verification needs the configured Vercel environment and a real model request in ES, EN and PT; do not label this as verified before those checks pass.

## Support closing

Every successful answer (including the unverified-information fallback) ends with a deterministic support offer in the selected UI language, info@nomad.com.uy and a statement that some services have a fee. It is appended after generation so the model cannot omit it, and citation offsets remain unchanged. The email is clickable in the chat. The model answers the visitor first and avoids duplicating the generic closing.

## Guidance links

Answers support descriptive Markdown links, plain http(s) URLs, public NomadUY page paths and the team email as clickable links. Web links open in a new tab and internal links retain the selected locale. Rendering uses React text nodes and the URL allowlist, never raw HTML. When generation omits web links, the server appends up to two known source links (or the Explore page), before the support closing. Existing citation offsets remain unchanged.
