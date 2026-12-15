# NOVARIS Resource Platform — Source Audit

Audit date: 2026-12-15
Scope: Seven repositories currently forked under NOVARIS-AI.
Purpose: Establish what is physically present in each fork, what is only referenced externally, and how NOVARIS can lawfully integrate it into its customer-facing platform.

## Executive summary

The seven repositories are a mixture of:
- Structured catalogues and machine-readable data.
- Curated directories whose entries point to third-party websites or repositories.
- Actual utility scripts, validation code, build tooling, and static assets.
- A small amount of sample data.

A fork does not transfer ownership of the linked third-party projects, grant API access, or automatically grant redistribution rights to every item listed in its README. NOVARIS can use these repositories as discovery and metadata sources, then integrate or link to upstream resources according to each resource's own licence and terms.

## Repository-by-repository findings

### 1. novaris-ai-connector
- Default branch: main
- Repository licence metadata: MIT
- Present in the fork: README documentation, provider-logo SVG, code examples for Claude Code/Codex/Cursor, STATUS.md, and status.json.
- Structured content: status.json contains provider records, status, model counts, protocol information, base URLs and API-key destinations.
- Not present: a complete standalone API gateway/proxy implementation or provider-owned API keys.
- Classification: **structured API directory + documentation/examples + status snapshot**.
- NOVARIS integration: ingest provider metadata and expose provider/model discovery, setup instructions and links. Actual API calls require the user's own provider credentials or a separately authorised NOVARIS backend integration. Recheck provider limits and terms before displaying availability or offering a paid service.

### 2. novaris-public-apis
- Default branch: master
- Repository licence metadata: MIT
- Present in the fork: README catalogue, Python validation scripts, tests, GitHub workflows and supporting images.
- Catalogue content: API names, descriptions and upstream links are primarily in README.md.
- Not present: implementations or credentials for all listed APIs.
- Classification: **external API directory + reusable catalogue-validation code**.
- NOVARIS integration: parse and normalise entries into a searchable API directory. Connect an API only after checking its official documentation, authentication, pricing, rate limits, terms and CORS/server-side requirements.

### 3. novaris-free-programming-books
- Default branch: main
- Repository licence metadata: CC-BY-4.0
- Present in the fork: many language- and subject-organised Markdown catalogue files, contribution/lint workflows and documentation.
- Not present: the full contents of all listed books. The catalogue links to external books and learning resources.
- Classification: **substantial curated learning-resource catalogue**, not a book-content archive.
- NOVARIS integration: searchable learning library with language, topic, title and destination metadata. Preserve attribution and verify each book's own licence before hosting or redistributing its file.

### 4. novaris-public-datasets
- Default branch: master
- Repository licence metadata: MIT
- Present in the fork: README.rst catalogue and one bundled ZIP dataset at Datasets/titanic.csv.zip.
- The README explicitly warns that most listed datasets are free but some are not.
- Not present: local copies of the many datasets linked from the catalogue.
- Classification: **external dataset directory + one bundled sample dataset**.
- NOVARIS integration: dataset discovery cards with source, format, subject, access method and verified licence. Download/host only datasets whose individual terms permit it; do not assume the repository's MIT licence applies to every dataset.

### 5. novaris-design-resources
- Default branch: main
- GitHub API licence metadata: NOASSERTION; the checked-in LICENSE file contains CC0 1.0 text. This metadata discrepancy should be resolved before relying on the repository-level licence.
- Present in the fork: README, CSV directory of design resources and repository documentation.
- The CSV includes external destinations for fonts, icons (including Lucide, Heroicons, Tabler, Phosphor and others), illustrations, mockups and related resources.
- Not present: the actual icon packs, font files, illustration libraries or full source packages for those external services.
- Classification: **external design-resource directory only**.
- NOVARIS integration: use the CSV as a discovery index. For each selected resource, obtain the official upstream package/assets, record its exact licence and attribution requirements, then integrate or link appropriately. Never treat all entries as free for commercial redistribution merely because the directory is titled “free”.

### 6. novaris-web-hosting
- Default branch: main
- Repository licence metadata: MIT
- Present in the fork: README directory of hosting providers, STATUS.md, validation scripts and automated status-update workflows.
- Not present: hosting-provider infrastructure, deployment runtimes or an ability to create accounts on behalf of users.
- Classification: **hosting-provider directory + monitoring/validation automation**.
- NOVARIS integration: searchable hosting comparison with last-checked timestamps, supported features, limits and official signup/documentation links. Recheck live provider terms and limits; a reachability check is not a guarantee of free availability or service quality.

### 7. awesome-mcp-servers-2
- Default branch: main
- Repository licence metadata: MIT
- Present in the fork: structured data/servers.json and data/categories.json, JSON schemas, Node.js build/validation/generation scripts, generated catalogue files, site assets and many SVG logos.
- README describes a searchable catalogue of MCP servers and a JSON data source. The listed server implementations are generally linked to their own upstream repositories; they are not all bundled here.
- Classification: **structured MCP catalogue + working catalogue tooling + static logo assets**.
- NOVARIS integration: strongest immediate candidate for direct catalogue ingestion. Use the JSON data and schemas as an import source, then offer server details, install/config guidance and links. Only deploy an MCP server after separately obtaining and reviewing its actual implementation, licence, security posture and required credentials. Verify each logo's rights independently.

## Cross-repository classification

| Repository | Actual code/assets in fork | Main catalogue content | Recommended use |
|---|---|---|---|
| novaris-ai-connector | Examples, SVG, status data | Provider/API directory | API discovery and setup |
| novaris-public-apis | Python validators/tests, images | README API links | API discovery |
| novaris-free-programming-books | Markdown lists, workflows | Book/resource links | Learning library |
| novaris-public-datasets | One ZIP dataset | README dataset links | Dataset directory |
| novaris-design-resources | CSV and docs | External design-resource links | Design-resource discovery |
| novaris-web-hosting | Validation/status scripts | Hosting-provider links | Hosting comparison |
| awesome-mcp-servers-2 | JSON data, schemas, scripts, SVG logos, site assets | Structured MCP server catalogue | MCP directory and configuration discovery |

## Integration policy for NOVARIS

Every catalogue item should have a source record with:
1. Name and description.
2. Official upstream URL and, where relevant, source repository/package.
3. Resource type and category.
4. Access method: bundled asset, installable package, API, hosted service, or external download.
5. Exact resource-level licence/terms URL and attribution requirements.
6. Commercial-use and redistribution status: verified, restricted, unclear, or not applicable.
7. Version/revision and last-checked date.
8. Credentials, billing, quotas, rate limits and account requirements, where relevant.
9. NOVARIS delivery mode: preview, copy, download, install/configure, API connection, or external link.
10. Verification status and responsible update process.

Do not infer the licence of a listed third-party resource from the licence of the directory repository. Do not promise a free tier, uptime, API quota, or redistribution right without current evidence. NOVARIS subscriptions may charge for NOVARIS-hosted value-added services, organisation, convenience, support or processing, but must not misrepresent third-party ownership or bypass upstream terms.

## Recommended next implementation order

1. Build a canonical resource schema and importer for the structured MCP JSON catalogue.
2. Build CSV/Markdown importers for design resources, public APIs, hosting and books.
3. Add dataset metadata ingestion with per-dataset licence/access review.
4. Add resource-level licence verification and provenance records before enabling hosting, downloads or paid access.
5. Select the first real customer-facing collection (recommended: icon packs) and import actual upstream assets/packages after checking their individual licences.

## Audit limitations

This is a repository-content audit, not a complete legal review or a live verification of every external destination. External URLs, API terms, resource licences, prices, free-tier quotas and provider availability must be checked individually immediately before integration and periodically thereafter.
