# NOVARIS FORGE API

Cloudflare Worker API for the NOVARIS FORGE Multi-key Hub.

## What it implements

- Admin sign-in using a Worker secret and short-lived HttpOnly session cookie.
- Provider credential discovery for Gemini and OpenAI-compatible APIs.
- AES-256-GCM encryption of provider credentials before they enter D1.
- One provider credential may be assigned to Free, Plus and Pro pools; each plan may have many credentials.
- Live provider model discovery when an administrator refreshes availability and immediately before issuing a customer key.
- Pause/enable controls for provider credentials.
- NOVARIS customer keys are generated randomly, returned once, and stored only as SHA-256 hashes.
- `GET /v1/models` and non-streaming `POST /v1/chat/completions` use the customer key, enforce plan model access and monthly usage limits, and fail over to another assigned credential when one fails.

## Health check

After deployment, open `https://YOUR-WORKER.YOUR-SUBDOMAIN.workers.dev/health`. A successful response confirms that the Worker is running and can query its D1 binding. It does not test provider credentials; add and probe those from the authenticated Multi-key Hub.

## Deploy

Run these commands from this directory.

1. Install Wrangler if needed: `npm install --save-dev wrangler`.
2. Create the D1 database: `npx wrangler d1 create novaris-forge`.
3. Copy the returned database ID into `wrangler.toml`.
4. Apply schema: `npx wrangler d1 execute novaris-forge --remote --file=./schema.sql`.
5. Create the vault key locally: `openssl rand -base64 32`. Save it in a password manager; it cannot be recovered from encrypted records.
6. Configure secrets:
   - `npx wrangler secret put ADMIN_PASSWORD`
   - `npx wrangler secret put VAULT_ENCRYPTION_KEY` (paste the base64 32-byte value)
7. Set `ALLOWED_ORIGINS` in `wrangler.toml` to the exact HTTPS origin serving Forge. Do not include a trailing slash. For a Render URL use that exact Render hostname; for a custom domain use that custom domain.
8. Optional: set `PUBLIC_APP_URL` to the actual public Forge URL for OpenRouter attribution.
9. Deploy: `npx wrangler deploy`.
10. Copy the Worker URL into `apps/forge/api-config.js` as `window.FORGE_API_BASE = "https://YOUR-WORKER.YOUR-SUBDOMAIN.workers.dev";`, then redeploy the Forge static site.

Use a custom API subdomain under the same registrable domain as Forge where possible. Cross-site browser cookie restrictions can interfere with admin sessions when the static site and Worker use unrelated domains.

## Supported provider formats

- Google Gemini: model discovery via Gemini's models endpoint; requests translated to Gemini generateContent.
- Groq, OpenRouter, Hugging Face Inference Router, Mistral and other OpenAI-compatible endpoints: `/models` and `/chat/completions`.
- Custom OpenAI-compatible providers: enter the provider's exact API base URL in the admin form.
- Cloudflare Workers AI can be added as a custom OpenAI-compatible endpoint when using its account-specific AI gateway URL.

A successful model-list call is a credential check, not a guarantee of remaining provider quota or permission to resell access. Provider quota exhaustion is detected through request errors and temporary cooldowns; there is no universal provider quota API. Verify provider terms for shared commercial access before enabling customer plans.

## Security and launch caveats

- Never put provider credentials in Forge static assets, GitHub, browser storage, or client-visible configuration.
- Keep the vault encryption key backed up securely. Rotating it requires decrypting and re-encrypting all provider credentials.
- The admin password is a single-owner bootstrap mechanism. Replace with a proper NOVARIS ID role-based admin login before a public commercial launch.
- Customer API keys currently have no end-user self-service account/ownership portal. Issuance is admin-only.
- Streaming is deliberately rejected in this first gateway version.
- Monthly quotas are token units, with provider-reported usage when available and a rough input estimate otherwise. Per-provider spend budgets, billing integration, usage ledger exports, abuse detection and stronger transactional quota reservation remain required before paid public launch.
- Do not sell access to free-tier provider credentials unless the provider explicitly permits the intended shared commercial use.
