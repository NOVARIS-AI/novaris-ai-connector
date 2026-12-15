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
- Discover, APIs, Developer tools, Design resources, Open source and Saved resources views
- Search, access filters and sorting
- Brand-led resource cards with provider favicon and official domain
- Full-page resource workspaces with overview, access/pricing facts, integration examples and official documentation links
- Copyable quick-start snippets and provider access links
- Local browser bookmarks using localStorage
- Responsive desktop and mobile layouts
- Third-party pricing, availability, quota and licence caveats

## Important product boundaries

This release is a curated directory and resource workspace, not a hosted API proxy, account system, subscription processor or API-key vault. Links lead to official providers. API credentials must not be entered into this static frontend. Pricing and quotas are provider-controlled and may change. Access labels are indicative classifications, not guarantees of unlimited free use. Each upstream resource has its own licence and terms.

Provider favicons are fetched from Google's public favicon service at runtime. They identify the linked provider and are not endorsements. Some provider documentation may restrict embedding, so documentation is opened at its official source rather than being presented as a potentially broken embedded frame.

## Source material

The repository's existing resource catalogues and icon explorer remain intact. This application is added at `apps/forge/` as the customer-facing product shell.


## Customer-facing catalogue boundaries

The app combines its core catalogue with `resources-extra.js`, a curated selection drawn from API, MCP and design-resource catalogues. Source repositories are internal curation inputs only: customer navigation, resource profiles and documentation links must never point to NOVARIS source repositories or expose repository folders, file listings or README pages. External links go to the original provider or official project documentation. NOVARIS FORGE is an independent directory; it does not operate third-party services, provide their credentials, or guarantee pricing, quotas, availability or licences. Entries marked **CHECK TERMS** deliberately avoid promising free access; customers must confirm current provider and asset terms.
