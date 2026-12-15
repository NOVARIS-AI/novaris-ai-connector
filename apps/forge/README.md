# NOVARIS FORGE

A static, responsive developer-resource platform interface. The customer-facing product name is **NOVARIS FORGE**.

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

## Included in this first product build

- Branded NOVARIS FORGE workspace shell and responsive navigation
- Discover, APIs, Developer tools, Design resources, Open source and Saved resources views
- Search, access filters and sorting
- Resource cards with photographic previews
- Resource detail drawer with provider, access model, official website, documentation and API-key links
- Copyable quick-start snippets
- Local browser bookmarks using localStorage
- Explicit third-party pricing, availability and licence caveats

## Important product boundaries

This first release is a working static directory, not a hosted API proxy, account system, subscription processor or API-key vault. Links lead to official providers. API credentials must not be entered into this static frontend. Pricing and quotas are provider-controlled and may change. The directory's access labels are indicative classifications, not guarantees of unlimited free use. Each upstream resource has its own licence and terms.

Photographic preview images are loaded from Unsplash image URLs at runtime. They are illustrative editorial imagery, not screenshots or endorsements of the listed products.

## Source material

The repository's existing resource catalogues and icon explorer remain intact. This application is added at `apps/forge/` as the customer-facing product shell.
