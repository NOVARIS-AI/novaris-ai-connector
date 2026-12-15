# NOVARIS Icon Sources

This folder is the first Stage 2 resource collection deliverable.

## What is included

- `catalog.json`: machine-readable source registry for ten icon collections, with official source repositories, package names, licence identifiers, licence-file links and integration notes.
- `package.dependencies.json`: optional React package dependency list for the customer-facing frontend.
- This guide: integration and compliance rules.

## Important architecture boundary

This repository (`novaris-ai-connector`) is a resource catalogue/connector source. It is not the customer-facing frontend. Therefore, these packages are registered here but are **not installed into this repository**. Install selected packages in the actual NOVARIS frontend when its repository is selected. This avoids adding unrelated runtime dependencies to a catalogue.

## First recommended frontend integration

Start with Lucide as the default general-purpose outline collection. Add Tabler, Heroicons and Phosphor as selectable collections after the first icon browser works. Keep other collections modular and load only what the user selects.

Example React usage after installing `lucide-react` in the frontend:

```tsx
import { Search, House, Settings } from "lucide-react";

export function IconExample() {
  return (
    <div>
      <Search aria-label="Search" />
      <House aria-label="Home" />
      <Settings aria-label="Settings" />
    </div>
  );
}
```

For a customer-facing browser, expose:
- Collection selector.
- Search by icon name and tags.
- Preview at multiple sizes.
- Copy SVG and copy component import.
- Download SVG where the collection licence permits.
- Source and licence details for every collection.
- Keyboard-accessible controls and responsive layout.

## Licence and provenance rules

1. The licence of this catalogue repository does not override the licence of any icon collection.
2. Keep upstream copyright and licence notices with redistributed packages/assets.
3. Record the exact upstream version or commit used in production.
4. Check asset-specific terms, especially for brand marks and aggregated collections.
5. Do not present third-party artwork as NOVARIS-created artwork.
6. Do not promise that every item in a directory is free for commercial redistribution.
7. Review licences again before every material update.

## Verification performed

Repository and package metadata were inspected directly from the upstream GitHub repositories on 2026-12-15. Lucide's ISC licence, Remix Icon's custom licence, and Google's Apache-2.0 licence were checked from their upstream licence files. Package names and licence identifiers were checked in upstream package metadata where available.

This is an engineering source audit, not legal advice. A collection marked checked still requires a final version-specific review before shipping.
