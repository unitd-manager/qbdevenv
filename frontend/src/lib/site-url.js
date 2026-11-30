// WordPress (headless CMS) returns absolute permalinks that point at the CMS host,
// e.g. https://admin.qbotica.com/newsroom/some-post/. The CMS does not serve those
// pages, so a link built straight from `post.link` ends in a 404. This turns such a
// link into a path on the website itself (/newsroom/some-post/).

const KNOWN_CMS_HOSTS = [
  'admin.qbotica.com',
  'dev.srv975395.hstgr.cloud',
  'qbadevadmin.unitdtechnologies.com',
];

const cmsHosts = new Set(KNOWN_CMS_HOSTS);
for (const value of [
  process.env.WP_URL,
  process.env.WP_API_URL,
  process.env.NEXT_PUBLIC_WP_URL,
  process.env.NEXT_PUBLIC_WP_API_URL,
]) {
  try {
    if (value) cmsHosts.add(new URL(value).host);
  } catch {
    // ignore values that are not valid URLs
  }
}

// Canonical / og:url come from Rank Math with the CMS host. Point them at the website
// (NEXT_PUBLIC_SITE_URL) so crawlers and search engines do not land on the CMS copy.
// If NEXT_PUBLIC_SITE_URL is not set the URL is returned unchanged.
export function toSiteUrl(link) {
  if (!link || typeof link !== 'string') return link;
  const base = (process.env.NEXT_PUBLIC_SITE_URL || '').replace(/\/$/, '');
  if (!base) return link;
  try {
    const url = new URL(link);
    if (!cmsHosts.has(url.host)) return link;
    return `${base}${url.pathname}${url.search}${url.hash}`;
  } catch {
    return link;
  }
}

export function toSitePath(link, fallback = '#') {
  if (!link || typeof link !== 'string') return fallback;
  try {
    const url = new URL(link);
    if (!cmsHosts.has(url.host)) return link; // external or already the site URL
    // "?p=123" style ids cannot be mapped to a page path, keep them unchanged
    if (url.pathname === '/' && url.search.startsWith('?p=')) return link;
    return `${url.pathname}${url.search}${url.hash}` || '/';
  } catch {
    return link; // relative path or not a URL
  }
}
