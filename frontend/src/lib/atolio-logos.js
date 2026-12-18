// Shared helpers for Atolio-designed pages (used by /blog/[slug]).
// Fetches a WordPress *post* with ACF in "standard" format (image fields as objects with .url)
// and trims empty margins around the hero logos on the server so they fill the pill.

const WP_API = process.env.NEXT_PUBLIC_WP_API_URL;

export async function fetchAtolioPost(slug) {
  try {
    const res = await fetch(
      `${WP_API}/wp/v2/posts?slug=${slug}&status=publish&acf_format=standard&_embed=wp:featuredmedia`,
      { next: { revalidate: 60 } }
    );
    if (!res.ok) return null;
    const data = await res.json();
    const post = data?.[0] || null;
    if (!post?.acf?.atolio?.length) return null;
    // Hero picture = the post's Featured Image (the same thumbnail shown on the blog list / home page).
    // If there is no Featured Image, the "Spotlight Image" field is used instead.
    const feat = post._embedded?.['wp:featuredmedia']?.[0]?.source_url;
    if (feat) {
      let spot = post.acf.atolio.find((l) => l.acf_fc_layout === 'spotlight_');
      if (!spot) {
        spot = { acf_fc_layout: 'spotlight_' };
        post.acf.atolio.push(spot);
      }
      spot.spotlight_image = { url: feat, alt: post._embedded['wp:featuredmedia'][0].alt_text || '' };
    }
    return post;
  } catch (error) {
    console.error('Error fetching Atolio post:', error);
    return null;
  }
}

const trimCache = new Map();
async function trimLogo(src) {
  if (!src) return null;
  if (trimCache.has(src)) return trimCache.get(src);
  let result = null;
  try {
    const sharp = (await import('sharp')).default;
    let buf;
    if (src.startsWith('/')) {
      const fs = await import('fs/promises');
      const path = await import('path');
      buf = await fs.readFile(path.join(process.cwd(), 'public', src));
    } else {
      const r = await fetch(src, { next: { revalidate: 3600 } });
      if (!r.ok) throw new Error(`logo fetch ${r.status}`);
      buf = Buffer.from(await r.arrayBuffer());
    }
    const out = await sharp(buf, { density: 144 })
      .trim({ threshold: 12 })
      .resize({ width: 600, withoutEnlargement: true })
      .png()
      .toBuffer();
    result = `data:image/png;base64,${out.toString('base64')}`;
  } catch (error) {
    console.error('Logo trim skipped:', src, error?.message);
  }
  trimCache.set(src, result);
  return result;
}

export async function attachTrimmedLogos(post) {
  const hero = post?.acf?.atolio?.find((l) => l.acf_fc_layout === 'hero_section');
  if (!hero) return;
  hero.partner_1_logo_src = await trimLogo(
    hero.partner_1_logo?.url || '/assets/images/logo-front.webp'
  );
  if (hero.partner_2_logo?.url) {
    hero.partner_2_logo_src = await trimLogo(hero.partner_2_logo.url);
  }
}

// ---------------------------------------------------------------------------
// Related Blog Posts (automatic).
// If the "Related News" row on a blog has NO articles added, the page shows the
// newest posts from the same category automatically (falls back to latest posts).
// ---------------------------------------------------------------------------
function decodeEntities(str) {
  return String(str || '')
    .replace(/<[^>]+>/g, '')
    .replace(/&#(\d+);/g, (m, n) => String.fromCharCode(Number(n)))
    .replace(/&#x([0-9a-f]+);/gi, (m, h) => String.fromCharCode(parseInt(h, 16)))
    .replace(/&nbsp;/g, ' ')
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&')
    .trim();
}

function toRelatedCard(p) {
  const media = p._embedded?.['wp:featuredmedia']?.[0];
  const cats = p._embedded?.['wp:term']?.[0] || [];
  const cat = cats.find((c) => c?.slug !== 'uncategorized') || null;
  return {
    id: p.id,
    title: decodeEntities(p.title?.rendered),
    url: `/blog/${p.slug}`,
    image: media?.source_url || '',
    tag: cat?.name ? decodeEntities(cat.name) : 'Blog',
  };
}

async function fetchPosts(query) {
  try {
    const res = await fetch(
      `${WP_API}/wp/v2/posts?status=publish&_embed=wp:featuredmedia,wp:term&orderby=date&order=desc&${query}`,
      { next: { revalidate: 60 } }
    );
    if (!res.ok) return [];
    const list = await res.json();
    return Array.isArray(list) ? list : [];
  } catch (error) {
    console.error('Related posts fetch failed:', error?.message);
    return [];
  }
}

export async function attachRelatedPosts(post, limit = 3) {
  try {
    const rel = post?.acf?.atolio?.find((l) => l.acf_fc_layout === 'related_news');
    if (!rel || (rel.related_articles || []).some((a) => a?.article_title)) return; // manual list wins
    const cats = (post.categories || []).filter((id) => id && id !== 1); // 1 = Uncategorized
    let picks = [];
    if (cats.length) {
      picks = await fetchPosts(`categories=${cats.join(',')}&exclude=${post.id}&per_page=${limit + 2}`);
    }
    if (picks.length < limit) {
      const have = new Set([post.id, ...picks.map((p) => p.id)]);
      const more = await fetchPosts(`exclude=${post.id}&per_page=${limit + 4}`);
      picks = picks.concat(more.filter((p) => !have.has(p.id)));
    }
    post.relatedPosts = picks.slice(0, limit).map(toRelatedCard);
  } catch (error) {
    console.error('attachRelatedPosts error:', error);
  }
}