# NOVARIS FORGE

A static, responsive developer-resource platform. The customer-facing product is **NOVARIS FORGE**.

## Run locally

From the repository root:

```bash
npx serve apps/forge
```

Open `http://localhost:3000/`.

## Deploy to Render

Create a Render **Static Site** connected to `NOVARIS-AI/novaris-ai-connector`.

- Root directory: `apps/forge`
- Build command: leave blank
- Publish directory: `.`
- The deployed site's root URL opens NOVARIS FORGE directly.

Do not publish the repository root for the customer-facing site. Publishing the repository root exposes the repository's folder listing instead of opening the product. The app is plain HTML, CSS and JavaScript; no build step or environment variables are required.

## Current product features

- Branded NOVARIS FORGE workspace shell and responsive navigation
- Discover, APIs, AI model access, Developer tools, Design resources, Open source and Saved resources views
- Search, access filters and sorting
- Brand-led resource cards with provider favicon and official domain
- Full-page resource workspaces with overview, access/pricing facts, integration examples and official documentation links
- Copyable quick-start snippets and provider access links
- Local browser bookmarks using localStorage
- Responsive desktop and mobile layouts
- AI provider directory with catalogue model counts, featured model IDs, capability bands and plan-access preview
- Third-party pricing, availability, quota and licence caveats

## Important product boundaries

This release is a curated directory and resource workspace, not a hosted API proxy, account system, subscription processor or API-key vault. The AI model directory uses a 2026-12-14 external catalogue snapshot reporting 521 provider-model listings across 31 providers, representing 298 unique free/trial models, with 239 reported live-API verified. Forge currently displays a featured subset of model IDs; it does not yet mirror every model. These are catalogue listings, not credentials owned by NOVARIS. The displayed capability bands and Free/Plus/Pro gates are NOVARIS editorial policy previews, not independent benchmark results or live entitlement enforcement. Production plan restrictions require authenticated accounts, server-side billing entitlements and a secure backend gateway. Links lead to official providers. API credentials must not be entered into this static frontend or stored in browser localStorage. Pricing, quotas and model availability are provider-controlled and may change. Access labels are indicative classifications, not guarantees of unlimited free use. Each upstream resource has its own licence and terms.

Provider favicons are fetched from Google's public favicon service at runtime. They identify the linked provider and are not endorsements. Some provider documentation may restrict embedding, so documentation is opened at its official source rather than being presented as a potentially broken embedded frame.

## Source material

The repository's existing resource catalogues and icon explorer remain intact. This application is added at `apps/forge/` as the customer-facing product shell.


## Customer-facing catalogue boundaries

The app combines its core catalogue with `resources-extra.js`, a curated selection drawn from API, MCP and design-resource catalogues. Source repositories are internal curation inputs only: customer navigation, resource profiles and documentation links must never point to NOVARIS source repositories or expose repository folders, file listings or README pages. External links go to the original provider or official project documentation. NOVARIS FORGE is an independent directory; it does not operate third-party services, provide their credentials, or guarantee pricing, quotas, availability or licences. Entries marked **CHECK TERMS** deliberately avoid promising free access; customers must confirm current provider and asset terms.


## Multi-key access hub (control-plane UI)

The AI model department now has a separate **Multi-key hub** workspace. It is designed around one NOVARIS customer key being allowed to route across multiple provider credentials, with separate Free, Plus and Pro credential assignments, model eligibility, health checks and customer-key issuance.

The browser UI calls these same-origin backend routes:

- `GET /api/forge/key-hub/status` — authenticated status, credential metadata, health, model mappings, plan assignments, quotas, capability flags and issued-key count.
- `POST /api/admin/key-hub/providers` — add one provider credential to the server-side vault. Requires an authenticated administrator; encrypt the secret at rest and never return it.
- `PUT /api/admin/key-hub/assignments` — assign credential IDs to a plan. The server must validate provider/model permissions and commercial-use terms.
- `POST /api/forge/customer-keys` — check current plan capacity and issue a NOVARIS customer key server-side. Return the raw customer key once only.

Expected status shape: `{ adminAuthenticated, capabilities: { manageCredentials, manageAssignments, issueCustomerKeys }, credentials: [{ id, provider, label, health, enabled, models: [] }], plans: { free: { credentialIds: [], quotaLabel }, plus: { credentialIds: [], quotaLabel }, pro: { credentialIds: [], quotaLabel } }, issuedKeyCount }`.

**Deployment boundary:** this repository currently contains a static frontend, not the key-vault/API-gateway backend. The new UI deliberately reports the backend as disconnected and disables secret submission, assignment writes and customer-key generation until those authenticated endpoints exist. No secrets or customer keys are saved in localStorage. Production implementation still requires encrypted credential storage, administrator authentication, customer authentication, quota accounting, provider health/quota checks, server-side plan enforcement, audit logs, and provider terms permitting the intended shared commercial access.


## Multi-key API gateway backend

A deployable Cloudflare Worker backend now lives in `apps/forge-api/`:

- `src/index.js`: administrator sessions, encrypted provider credential vault, provider model discovery, Free/Plus/Pro credential pools, one-time NOVARIS key issuance, model listing and OpenAI-compatible chat-completions routing with credential failover.
- `schema.sql`: D1 schema for encrypted credentials, plan assignments, customer-key hashes and admin sessions.
- `wrangler.toml`: Cloudflare Worker and D1 binding template.

### Required setup before deployment

1. Create a Cloudflare D1 database and replace `database_id` in `apps/forge-api/wrangler.toml`.
2. Set `ALLOWED_ORIGINS` to the exact HTTPS origin of the deployed Forge static site.
3. Add Worker secrets `ADMIN_PASSWORD` and `VAULT_ENCRYPTION_KEY`. Generate the latter as a base64-encoded random 32-byte value; keep a secure backup because losing it makes encrypted provider credentials unrecoverable.
4. Run `wrangler d1 execute novaris-forge --remote --file=apps/forge-api/schema.sql` and deploy from `apps/forge-api`.
5. Set `window.FORGE_API_BASE` in `apps/forge/api-config.js` to the deployed Worker URL.

The backend never stores raw provider API keys or raw customer API keys in D1: provider credentials are AES-GCM encrypted and customer keys are SHA-256 hashed. Customer keys are returned once at issuance. The admin password is held as a Worker secret; admin sessions are random, hashed in D1 and delivered in Secure, HttpOnly cookies.

Current gateway limits: OpenAI-compatible providers and Gemini are supported; streaming is explicitly rejected; usage is aggregated monthly by estimated/provider-reported tokens. Before selling access, add billing integration, customer identity/ownership management, stronger abuse controls, per-provider spend ceilings, audit exports, and verify each provider's commercial shared-access terms. Provider free tiers must not be assumed to permit resale.


## Immersive 3D visual layer

The Discover hero now uses a lightweight Three.js WebGL scene: a metallic geometric core, orbiting rings, ambient particles and pointer-responsive movement. The scene adapts its pixel ratio and particle count for smaller screens, pauses when it is off-screen or the page is hidden, and respects reduced-motion preferences. The rest of the interface uses restrained depth, glass-like surfaces and subtle perspective hover effects. Three.js is loaded as an ES module from jsDelivr; if the CDN or WebGL is unavailable, the rest of the directory remains usable.


## Full-workspace 3D depth system

The 3D design language now extends beyond the Discover hero: catalogue resource tiles, featured showcases, model-provider cards, Multi-key Hub panels, plan metrics, credential rows, and full resource profiles use layered geometry, restrained glow, perspective and pointer-responsive tilt. On touch devices the interactions are disabled to avoid accidental motion; reduced-motion preferences are respected. The separate `forge-depth.js` controller observes dynamically rendered cards so search, filters, plan changes and profile navigation receive the same treatment. The Three.js hero remains the primary real-time WebGL scene; the rest uses GPU-friendly CSS 3D transforms to keep the experience lighter on mobile.
