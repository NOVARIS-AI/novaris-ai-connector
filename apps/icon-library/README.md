# NOVARIS Icon Explorer

A responsive, static icon browser powered by the NOVARIS source catalogue and Iconify's public API.

## Features

- Search real icons across supported collections.
- Switch between Lucide, Heroicons, Tabler, Phosphor, Iconoir, Remix Icon, Feather, Bootstrap Icons, Radix Icons and Material Symbols.
- Preview individual icons in a detail modal.
- Copy raw SVG markup, download an SVG file, or copy the collection-qualified icon name.
- Show the selected collection's licence and official source.
- Mobile-responsive grid and keyboard-dismissable preview.

## Run and deploy on Render

This is a static site; it needs no build command, backend, environment variables or API key.

1. Create a **Static Site** on Render and connect this repository.
2. Set the **Root Directory** to the repository root (leave it blank).
3. Set **Build Command** to blank / none.
4. Set **Publish Directory** to `.`.
5. Deploy. Open `/apps/icon-library/`.

The browser fetches its catalogue from `/resources/icons/catalog.json` and icon SVGs/search results from `https://api.iconify.design`. The site must be served over HTTP(S); opening the HTML as a local file will not work.

## Data and licensing

The NOVARIS catalogue records official source URLs and licence metadata. Iconify is used as a delivery/search API; it does not change the underlying licence of any icon set. Each collection keeps its own licence. Verify the current upstream licence and any asset-level conditions before commercial use, bundling or redistribution. This app does not mirror or claim ownership of third-party icon artwork.

## Current limitations

- Search and previews require a network connection to Iconify's public API.
- Search is scoped to one collection at a time.
- The browser does not yet support user accounts, favourites, saved projects or a self-hosted icon cache.
