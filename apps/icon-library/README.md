# NOVARIS Icon Library

A lightweight, static customer-facing browser for the icon-source catalogue in `resources/icons/catalog.json`.

## What works

- Search collection names, package names, licence labels and descriptions.
- Filter source-checked collections separately from collections awaiting licence review.
- Copy an npm install command for package-backed collections.
- Open each collection's official website, source repository and licence.
- Responsive layout for desktop and mobile.

## Run locally

Serve the repository root with any static HTTP server, then open:

`/apps/icon-library/`

The page loads its data from `/resources/icons/catalog.json`. Opening the HTML directly with a `file://` URL will not work because browsers block local fetch requests.

## Deployment

This is a static site with no build step and no server-side dependencies. For a static-host deployment, use the repository root as the project root and publish the repository contents; the browser is available at `/apps/icon-library/`.

## Scope and licensing

This first browser release is a searchable collection directory, not a mirror of the upstream SVG artwork. It does not rehost icon files or claim ownership of third-party collections. The catalogue's source-status labels record metadata checks, not legal advice or blanket approval for every icon. Review upstream terms and asset-level restrictions before redistribution or commercial use.