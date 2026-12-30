# Current technical handoff — Open Theory Cove

Date: 2026-12-28

- Restored year-round imagery and gift copy across CoveScapes products and directories; removed expired homepage and catalog holiday promotions and updated affected blog thumbnails.
- Retained original holiday assets, actual themed products, shop links, downloads, navigation, and analytics. Removed duplicate identical mockups from product galleries where applicable.
- Static audit verified 29 consistent product mockup references and local image files. Local browser executable was unavailable; verify desktop/mobile on the public site after deployment.

- Added five blog articles dated December 24–28 and their feature images, blog cards and sitemap entries. Confirm public deployment and responsive view after publishing.

## 2026-12-30 — Network-wide public search
- General search forms route title/topic queries to `https://lovingcolorado.org/search.html?q=…`; dedicated local directory/category filters remain local. Existing query links are handled without losing search terms. The centralized search includes this site's public sitemap pages. When adding/updating public content or a sitemap, refresh Loving Colorado's `assets/network-search-index.json` using the refresh script or equivalent verified metadata. Never index noindex, archive, private upgrade or preview pages.
- Shared search routing syntax checked; use the central search to verify the published site after deployment.

## 2026-12-30 — Loving Longmont starter-page directory link refresh
- Compared the directory links with the current Loving Longmont and Loving Colorado sitemaps and confirmed Tidy Books by Melissa now resolves to its Berthoud profile on Loving Colorado. Updated the hosted starter defaults and the directory JSON plus embedded defaults in all seven downloadable ZIP editions. Validated JSON parsing, preserved unchanged archive entries and existing design, and retained the download form and analytics. Public CDN availability remains to be checked after deployment.
