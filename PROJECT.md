# Open Theory Cove — technical project map

Public website: https://opentheorycove.com/
Repository: `LovingLongmont/OpenTheoryCove` · default branch: `main`.

Creative studio and online shop for customizable browser start pages, digital downloads, journals and books.

## Key paths (not exhaustive)

- `index.html`: homepage; `blog.html` and `blog-*.html`: editorial content.
- `covescapes.html`, `covescapes-*.html`, `covescapes-setup.html`: browser start pages and setup.
- `digital-downloads.html`, `downloads/`: download listings and files; `data/`, `assets/`, `asset/`: supporting data and media.
- `assets/drafts.css`, `assets/studio.css`, `product.css`: existing styling.
- `scripts/sync_navigation.py` and `.github/workflows/sync-navigation.yml`: navigation synchronization; inspect before changing shared navigation.
- `search.html`, `sitemap.html`, `sitemap.xml`: discovery.
- `CNAME`: custom domain; preserve unless explicitly changing hosting.
- `.github/workflows/external-link-policy.yml`: existing external-link enforcement; check relevant workflow triggers before changes.
- Root `AGENTS.md`: instructions; `DECISIONS.md`, `TODO.md`, `HANDOFF.md`, `CHANGELOG.md`: public-safe technical project memory.

## Working with the site

This is a static HTML/CSS/JavaScript website. Start from the actual current source; paths and workflows can evolve. Verify case-sensitive paths, internal and external links, metadata, responsive layout and affected behavior. Review relevant site workflows before deploying. Do not assume build or preview commands without checking the current repo. Update this map only when verified changes make it stale.

Last verified structure: 2026-12-19.
