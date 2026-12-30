# Technical changelog — Open Theory Cove

## 2026-12-19
- Established shared, versioned project instructions and compact technical records for AI and human collaborators.
- Kept the existing link policy and documented known site paths, workflows and editing conventions.
- Documentation-only initialization; no site code, layouts, assets or deployment workflows changed by this work.

Append short, dated public-safe summaries of meaningful changes. Include relevant paths and verification; use Git commit history for full diffs. Do not include confidential plans, customer data or private messages.

2026-12-19 — Load the browser exclusion check before GA4 and assets/contact-clicks.js on public pages. Use analytics-preferences.html per browser. Verify website_click, phone_click, email_click and directions_click in GA4 after rollout.

## 2026-12-20
- Removed the intentionally noindex Loving Longmont browser start page from the XML sitemap; the page and download behavior remain unchanged.

## 2026-12-28
- Restored 29 year-round CoveScapes product mockups across the homepage, product pages, catalog directories, enlarged previews, and affected blog and social-share imagery. Removed the expired Christmas sale and Santa artwork; preserved holiday-themed merchandise and original seasonal assets for reuse.
- Static audit checked matching mockups and local asset existence; preview markup was reviewed. Local browser rendering was unavailable.

- Added five December 24–28 articles to the blog with category filtering, original feature artwork, article metadata, related links and sitemap entries.

## 2026-12-30 — Network-wide public search
- General search forms route title/topic queries to `https://lovingcolorado.org/search.html?q=…`; dedicated local directory/category filters remain local. Existing query links are handled without losing search terms. The centralized search includes this site's public sitemap pages. When adding/updating public content or a sitemap, refresh Loving Colorado's `assets/network-search-index.json` using the refresh script or equivalent verified metadata. Never index noindex, archive, private upgrade or preview pages.
- Shared search routing syntax checked; use the central search to verify the published site after deployment.

## 2026-12-30 — Loving Longmont starter-page directory link refresh
- Compared the directory links with the current Loving Longmont and Loving Colorado sitemaps and confirmed Tidy Books by Melissa now resolves to its Berthoud profile on Loving Colorado. Updated the hosted starter defaults and the directory JSON plus embedded defaults in all seven downloadable ZIP editions. Validated JSON parsing, preserved unchanged archive entries and existing design, and retained the download form and analytics. Public CDN availability remains to be checked after deployment.
