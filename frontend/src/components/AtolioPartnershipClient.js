"use client";
/* eslint-disable @next/next/no-html-link-for-pages */
import { useState, useEffect, useRef, Fragment } from 'react';
import s from "../app/atolio-partnership2/style.module.css";

function Reveal({ children, className = '' }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!('IntersectionObserver' in window)) {
      setVisible(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            setVisible(true);
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} className={`${s.reveal} ${visible ? s.revealVisible : ''} ${className}`}>
      {children}
    </div>
  );
}

/* Auto-trims empty (transparent / white) margins around a logo so every logo
   fills the hero pill. If the image host blocks canvas access (no CORS header)
   it silently falls back to the original image. */
function TrimmedLogo({ src, alt }) {
  const [out, setOut] = useState(src);

  useEffect(() => {
    setOut(src);
    if (!src) return;
    let cancelled = false;
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      try {
        const W = img.naturalWidth, H = img.naturalHeight;
        if (!W || !H) return;
        const c = document.createElement('canvas');
        c.width = W; c.height = H;
        const ctx = c.getContext('2d');
        ctx.drawImage(img, 0, 0);
        const { data } = ctx.getImageData(0, 0, W, H); // throws if tainted
        let x0 = W, y0 = H, x1 = -1, y1 = -1;
        for (let y = 0; y < H; y++) {
          for (let x = 0; x < W; x++) {
            const i = (y * W + x) * 4;
            const a = data[i + 3];
            const nearWhite = data[i] > 245 && data[i + 1] > 245 && data[i + 2] > 245;
            if (a > 20 && !nearWhite) {
              if (x < x0) x0 = x;
              if (x > x1) x1 = x;
              if (y < y0) y0 = y;
              if (y > y1) y1 = y;
            }
          }
        }
        if (x1 < 0) return;
        const cw = x1 - x0 + 1, ch = y1 - y0 + 1;
        if (cw >= W - 2 && ch >= H - 2) return; // nothing to trim
        const t = document.createElement('canvas');
        t.width = cw; t.height = ch;
        t.getContext('2d').drawImage(c, x0, y0, cw, ch, 0, 0, cw, ch);
        if (!cancelled) setOut(t.toDataURL('image/png'));
      } catch (e) {
        /* tainted canvas or decode problem: keep original */
      }
    };
    img.src = src;
    return () => { cancelled = true; };
  }, [src]);

  return <img src={out} alt={alt} />;
}

const BODY_TYPES = ['article', 'intro_section', 'content_section', 'faq_section', 'outcomes', 'market_focus', 'about_companies', 'media_contact', 'image_section', 'author_box', 'case_study'];

// Turn the ACF layouts into page sections, keeping the order added in WordPress.
// Consecutive body layouts are grouped into one white article card.
function buildSections(layouts) {
  const sections = [];
  const spotlight = layouts.find((l) => l.acf_fc_layout === 'spotlight_');
  let spotlightUsed = false;

  layouts.forEach((l) => {
    const t = l.acf_fc_layout;
    if (t === 'hero_section') {
      sections.push({ kind: 'hero', hero: l, spotlight });
      spotlightUsed = true;
    } else if (t === 'press_meta') {
      sections.push({ kind: 'pressMeta', data: l });
    } else if (BODY_TYPES.includes(t)) {
      const last = sections[sections.length - 1];
      if (last && last.kind === 'body') last.items.push(l);
      else sections.push({ kind: 'body', items: [l] });
    } else if (t === 'related_news') {
      sections.push({ kind: 'related', data: l });
    } else if (t === 'cta') {
      sections.push({ kind: 'cta', data: l });
    }
  });

  // Spotlight added without a Hero row: still show it on its own
  if (spotlight && !spotlightUsed) {
    const idx = layouts.indexOf(spotlight);
    sections.splice(Math.min(idx, sections.length), 0, { kind: 'hero', hero: null, spotlight });
  }
  return sections;
}

// ---- links / images helpers ------------------------------------------------
const escAttr = (v) => String(v || '').replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

// internal link = starts with "/" or "#" or points to qbotica.com -> opens in the same tab
const isInternalUrl = (u) =>
  /^\/(?!\/)/.test(u) || /^#/.test(u) || /^(https?:)?\/\/(www\.)?qbotica\.com(\/|$|[?#])/i.test(u);

// attributes for an <a> written as an HTML string
const htmlLinkAttrs = (u) => {
  if (/^(mailto:|tel:)/i.test(u) || isInternalUrl(u)) return `href="${escAttr(u)}"`;
  return `href="${escAttr(u)}" target="_blank" rel="noopener noreferrer"`;
};

// props for a React <a>
const linkProps = (u) => {
  const url = u || '#';
  if (/^(mailto:|tel:)/i.test(url) || isInternalUrl(url)) return { href: url };
  return { href: url, target: '_blank', rel: 'noopener noreferrer' };
};

// ![alt | caption](url)  ->  image (+ optional caption)
const IMG_MD = /!\[([^\]]*)\]\(([^\s)]+)\)/g;
const IMG_ONLY = /^!\[([^\]]*)\]\(([^\s)]+)\)$/;
function figureHtml(altRaw, url) {
  const parts = String(altRaw || '').split('|');
  const alt = (parts.shift() || '').trim();
  const caption = parts.join('|').trim();
  return `<figure class="${s.bodyFigure}"><img src="${escAttr(url)}" alt="${escAttr(alt)}" loading="lazy" />${caption ? `<figcaption>${caption}</figcaption>` : ''}</figure>`;
}

function formatInlineLegacy(input) {
  let out = input;
  out = out
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g, '<a href="$2" target="_blank" rel="noreferrer">$1</a>');
  out = out.replace(
    /(^|[\s(>])(https?:\/\/[^\s<)]+)/g,
    (m, pre, url) => {
      if (pre === '>') return m;
      const trail = (url.match(/[.,;:!?]+$/) || [''])[0];
      const clean = url.slice(0, url.length - trail.length);
      return `${pre}<a href="${clean}" target="_blank" rel="noreferrer">${clean}</a>${trail}`;
    }
  );
  return out;
}

function formatInline(input, blog = false) {
  if (!blog) return formatInlineLegacy(input); // newsroom / recognition pages: unchanged

  let out = String(input || '');
  out = out
    // inline image (an image on its own line is turned into a <figure> by formatRich)
    .replace(IMG_MD, (m, alt, url) => `<img class="${s.bodyImg}" src="${escAttr(url)}" alt="${escAttr(String(alt).split('|')[0].trim())}" loading="lazy" />`)
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    // [text](https://…)  [text](/internal-page)  [text](mailto:a@b.com)  [text](tel:+1…)  [text](#id)
    .replace(
      /\[([^\]]+)\]\(((?:https?:\/\/|mailto:|tel:|\/|#)[^\s)]*)\)/g,
      (m, text, url) => `<a ${htmlLinkAttrs(url)}>${text}</a>`
    );
  // Auto-link bare URLs and e-mail addresses in plain text (never inside tags / existing links)
  let inAnchor = 0;
  out = out
    .split(/(<[^>]*>)/)
    .map((seg) => {
      if (seg.startsWith('<')) {
        if (/^<a[\s>]/i.test(seg)) inAnchor++;
        else if (/^<\/a>/i.test(seg)) inAnchor = Math.max(0, inAnchor - 1);
        return seg;
      }
      if (inAnchor) return seg;
      return seg.replace(
        /(https?:\/\/[^\s<)]+)|([A-Za-z0-9._%+-]+@[A-Za-z0-9-]+(?:\.[A-Za-z0-9-]+)*\.[A-Za-z]{2,})/g,
        (m, url, email) => {
          if (email) return `<a href="mailto:${email}">${email}</a>`;
          const trail = (url.match(/[.,;:!?]+$/) || [''])[0];
          const clean = url.slice(0, url.length - trail.length);
          return `<a ${htmlLinkAttrs(clean)}>${clean}</a>${trail}`;
        }
      );
    })
    .join('');
  return out;
}

// Titles / headings (H2): allows **bold** and [links](…) inside the heading text
const formatTitle = (t) => formatInline(String(t || '').replace(/^\s*#{1,6}\s+/, '').trim(), true);

// bullet markers accepted at the start of a line (typed text OR what WordPress/Word produce):
//   -  –  —  •  ·  ●  ○  ▪  ■  ◦   (also as &ndash; &mdash; &bull; &#8211; … entities)   and  "* "
// "- item", "-item" (when followed by a capital / quote / bracket), "–item", "&nbsp;- item" all work.
const WS = '(?:\\s|&nbsp;|&#160;|\\u00a0)';
const MARK = '(?:[-\\u2013\\u2014\\u2022\\u00b7\\u25cf\\u25cb\\u25aa\\u25a0\\u25e6]|&ndash;|&mdash;|&bull;|&middot;|&#8211;|&#8212;|&#8226;|&#x2013;|&#x2014;|&#x2022;)';
const BULLET_CORE = `${WS}*(?:${MARK}(?:${WS}+|(?=[A-Z\\u201c\\u2018"'(\\[*]))|\\*${WS}+)`;
const BULLET_LINE = new RegExp(`^${BULLET_CORE}([\\s\\S]*)$`);
const BULLET_TEST = new RegExp(`^${BULLET_CORE}`, 'm');

function stripHeadingMarker(text) {
  return String(text || '').replace(/^\s*#{1,6}\s+/, '').trim();
}

// Content fields: works with HTML (WYSIWYG) OR plain text.
// Plain-text shortcuts (no HTML tags needed):
//   blank line        -> new paragraph
//   ## Heading        -> sub-heading
//   - item            -> bullet list (one "- " per line)
//   **bold**          -> bold
//   [text](https://x) -> link
//   https://x         -> clickable link
//   me@site.com       -> clickable e-mail
//   [text](/page)     -> internal link (same tab)
//   ![alt | caption](https://img-url) -> image between paragraphs
function formatRich(html, blog = false) {
  let out = (html || '').trim();
  if (!out) return '';
  if (!/<(p|ul|ol|h[1-6]|div|table|blockquote)[\s>]/i.test(out)) {
    out = out
      .split(/\n\s*\n/)
      .map((para) => {
        const txt = para.trim();
        if (/^#{1,4}\s+/.test(txt)) return `<h3>${stripHeadingMarker(txt)}</h3>`;
        // image on its own line(s):  ![alt | optional caption](https://image-url)
        const imgLines = txt.split('\n').map((x) => x.trim()).filter(Boolean);
        if (blog && imgLines.length && imgLines.every((l) => IMG_ONLY.test(l))) {
          return imgLines.map((l) => { const m = l.match(IMG_ONLY); return figureHtml(m[1], m[2]); }).join('');
        }
        // "- item" lines -> bullet list (mixed text + bullets in one block is fine)
        if (blog && BULLET_TEST.test(txt)) {
          const parts = [];
          let list = [];
          let text = [];
          const flushText = () => { if (text.length) { parts.push(`<p>${text.join('<br />')}</p>`); text = []; } };
          const flushList = () => { if (list.length) { parts.push(`<ul>${list.map((li) => `<li>${li}</li>`).join('')}</ul>`); list = []; } };
          txt.split('\n').forEach((line) => {
            const m = line.match(BULLET_LINE);
            if (m) { flushText(); list.push(m[1]); }
            else if (line.trim()) { flushList(); text.push(line.trim()); }
          });
          flushText(); flushList();
          return parts.join('');
        }
        return `<p>${txt.replace(/\n/g, '<br />')}</p>`;
      })
      .join('');
  } else {
    // HTML (WYSIWYG) paragraphs whose lines start with "– " / "- " / "• " -> real bullet list
    out = out.replace(/<p(\s[^>]*)?>([\s\S]*?)<\/p>/gi, (full, attrs, inner) => {
      const lines = inner.split(/<br\s*\/?>|\n/i).map((l) => l.trim()).filter(Boolean);
      if (!blog || !lines.some((l) => BULLET_LINE.test(l))) return full;
      const parts = [];
      let list = [];
      let text = [];
      const flushText = () => { if (text.length) { parts.push(`<p>${text.join('<br />')}</p>`); text = []; } };
      const flushList = () => { if (list.length) { parts.push(`<ul>${list.map((li) => `<li>${li}</li>`).join('')}</ul>`); list = []; } };
      lines.forEach((l) => {
        const m = l.match(BULLET_LINE);
        if (m) { flushText(); list.push(m[1]); } else { flushList(); text.push(l); }
      });
      flushText(); flushList();
      return parts.join('');
    });
    if (blog) out = out.replace(/<\/ul>\s*<ul>/gi, '');
    out = out
      .replace(/<p(?:\s[^>]*)?>\s*#{1,4}\s+([\s\S]*?)<\/p>/gi, '<h3>$1</h3>')
      .replace(/<(h[1-6])([^>]*)>([\s\S]*?)<\/\1>/gi, (_, tag, attrs, content) =>
        `<${tag}${attrs}>${stripHeadingMarker(content)}</${tag}>`
      );
  }
  out = formatInline(out, blog);
  return out;
}

// CTA title: highlight part of it in the orange gradient (like "Agentic AI?").
// Wrap the words in *stars* in WordPress to choose them, e.g. Ready to explore *Agentic AI?*
// If no stars are used, the last two words are highlighted automatically.
function renderCtaTitle(title) {
  const text = String(title || '').replace(/<\/?em>/gi, '*').trim();
  if (!text) return null;
  const m = text.match(/^(.*?)\*(.+?)\*(.*)$/);
  if (m) {
    return (<>{m[1]}<em>{m[2]}</em>{m[3]}</>);
  }
  const words = text.split(/\s+/);
  if (words.length < 3) return text;
  return (<>{words.slice(0, -2).join(' ')} <em>{words.slice(-2).join(' ')}</em></>);
}

// ---------------------------------------------------------------------------
// Blog hero helpers (used only by the new blog hero styles)
// ---------------------------------------------------------------------------
const HERO_STYLES = ['editorial', 'centered', 'dark'];
const heroStyleOf = (hero) => {
  const v = hero?.hero_style;
  const val = typeof v === 'object' && v ? v.value : v;
  return HERO_STYLES.includes(val) ? val : 'classic';
};

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
// "2026-09-07T10:00:00" -> { iso: '2026-09-07', label: 'September 7, 2026' }  (no timezone maths = no hydration mismatch)
function parseDay(value) {
  const m = String(value || '').match(/^(\d{4})-(\d{2})-(\d{2})/);
  if (!m) return null;
  const mon = Number(m[2]);
  if (mon < 1 || mon > 12) return null;
  return { iso: `${m[1]}-${m[2]}-${m[3]}`, label: `${MONTHS[mon - 1]} ${Number(m[3])}, ${m[1]}`, t: Date.UTC(+m[1], mon - 1, +m[3]) };
}
// "September 7, 2026" (text typed in Press Meta) -> same shape
function parseLabelDay(text) {
  const m = String(text || '').match(/([A-Za-z]+)\.?\s+(\d{1,2}),?\s+(\d{4})/);
  if (!m) return null;
  const idx = MONTHS.findIndex((x) => x.toLowerCase().startsWith(m[1].toLowerCase().slice(0, 3)));
  if (idx < 0) return null;
  const mm = String(idx + 1).padStart(2, '0');
  return parseDay(`${m[3]}-${mm}-${String(m[2]).padStart(2, '0')}`);
}

const plainText = (v) =>
  String(v || '')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/<[^>]+>/g, ' ')
    .replace(/[*#]+/g, '')
    .replace(/\s+/g, ' ')
    .trim();

const slugifyId = (t) =>
  plainText(t).toLowerCase().replace(/&/g, ' and ').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 60);

// all readable text of the body layouts -> reading time
function wordsOfLayouts(layouts) {
  let n = 0;
  const walk = (v, key = '') => {
    if (v == null) return;
    if (typeof v === 'string') {
      if (/url|image|logo|color|avatar|photo|link|email|slug|acf_fc_layout|style/i.test(key)) return;
      n += plainText(v).split(/\s+/).filter(Boolean).length;
    } else if (Array.isArray(v)) v.forEach((x) => walk(x, key));
    else if (typeof v === 'object') Object.entries(v).forEach(([k, x]) => walk(x, k));
  };
  layouts.forEach((l) => {
    if (BODY_TYPES.includes(l.acf_fc_layout) && l.acf_fc_layout !== 'author_box') walk(l);
  });
  return n;
}

function ShareRow({ slug, title }) {
  const [url, setUrl] = useState(`https://www.qbotica.com/blog/${slug || ''}`);
  const [copied, setCopied] = useState(false);
  useEffect(() => {
    setUrl(`${window.location.origin}${window.location.pathname}`);
  }, []);
  const u = encodeURIComponent(url);
  const t = encodeURIComponent(title || '');
  const items = [
    { key: 'linkedin', label: 'Share on LinkedIn', href: `https://www.linkedin.com/sharing/share-offsite/?url=${u}` },
    { key: 'x', label: 'Share on X', href: `https://twitter.com/intent/tweet?url=${u}&text=${t}` },
    { key: 'facebook', label: 'Share on Facebook', href: `https://www.facebook.com/sharer/sharer.php?u=${u}` },
  ];
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch (e) { /* clipboard blocked: ignore */ }
  };
  return (
    <div className={s.bhShare}>
      <span className={s.bhShareLabel}>Share</span>
      {items.map((x) => (
        <a key={x.key} href={x.href} target="_blank" rel="noopener noreferrer" aria-label={x.label} title={x.label}>
          <SocialIcon name={x.key} />
        </a>
      ))}
      <button type="button" onClick={copy} aria-label="Copy link" title={copied ? 'Copied!' : 'Copy link'}>
        <SocialIcon name="copy" />
      </button>
    </div>
  );
}

function SocialIcon({ name }) {
  const common = { width: 18, height: 18, viewBox: '0 0 24 24', 'aria-hidden': true, focusable: 'false' };
  const stroke = { fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round' };
  switch (name) {
    case 'linkedin':
      return (<svg {...common} fill="currentColor"><path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.47-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 110-4.12 2.06 2.06 0 010 4.12zM7.12 20.45H3.56V9h3.56v11.45z" /></svg>);
    case 'x':
      return (<svg {...common} fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" /></svg>);
    case 'facebook':
      return (<svg {...common} fill="currentColor"><path d="M22 12a10 10 0 10-11.56 9.88v-6.99H7.9V12h2.54V9.8c0-2.5 1.49-3.89 3.78-3.89 1.09 0 2.24.2 2.24.2v2.47h-1.26c-1.24 0-1.63.77-1.63 1.56V12h2.78l-.44 2.89h-2.34v6.99A10 10 0 0022 12z" /></svg>);
    case 'instagram':
      return (<svg {...common} {...stroke}><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" /></svg>);
    case 'email':
      return (<svg {...common} {...stroke}><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3 7l9 6 9-6" /></svg>);
    case 'copy':
      return (<svg {...common} {...stroke}><path d="M10 14a4 4 0 005.66 0l3-3a4 4 0 00-5.66-5.66l-1 1" /><path d="M14 10a4 4 0 00-5.66 0l-3 3a4 4 0 005.66 5.66l1-1" /></svg>);
    default:
      return (<svg {...common} {...stroke}><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c2.5 2.7 3.8 5.7 3.8 9s-1.3 6.3-3.8 9c-2.5-2.7-3.8-5.7-3.8-9S9.5 5.7 12 3z" /></svg>);
  }
}

export default function AtolioPartnershipClient({ data }) {
  const layouts = data?.acf?.atolio || [];
  const sections = buildSections(layouts);
  // Blog posts get the extra features; newsroom / recognition pages keep their original behaviour.
  const isBlog = data?.type === 'post';
  const fr = (x) => formatRich(x, isBlog);
  const fi = (x) => formatInline(x, isBlog);

  // "In this article" list + heading ids (blogs only): one id per H2 so the hero can link to it
  const headingIds = new Map();
  const tocItems = [];
  if (isBlog) {
    const seen = {};
    layouts.forEach((l) => {
      const t = l.acf_fc_layout;
      let label = '';
      if ((t === 'intro_section' || t === 'content_section') && l.section_content?.trim()) label = l.section_heading;
      else if (t === 'faq_section' && (l.faq_items || []).some((f) => f.faq_question && f.faq_answer)) label = l.faq_title || 'Frequently Asked Questions';
      else if (t === 'case_study' && (l.case_title || l.case_content)) label = l.case_title;
      label = plainText(label);
      if (!label) return;
      let id = slugifyId(label) || 'section';
      seen[id] = (seen[id] || 0) + 1;
      if (seen[id] > 1) id = `${id}-${seen[id]}`;
      headingIds.set(l, id);
      tocItems.push({ id, label });
    });
  }
  const goTo = (e, id) => {
    const el = document.getElementById(id);
    if (!el) return;
    e.preventDefault();
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    try { window.history.replaceState(null, '', `#${id}`); } catch (err) { /* ignore */ }
  };

  const [openItem, setOpenItem] = useState('a0');
  const [openFaq, setOpenFaq] = useState(null);
  const [heroDims, setHeroDims] = useState(null); // picture size measured in the browser (when WordPress did not send it)
  const toggle = (key) => setOpenItem((prev) => (prev === key ? null : key));

  // Spotlight: if an image is set in the "Spotlight Image" field (blog pages) show
  // the image on the right; otherwise show the dark card (press-release / recognition pages).
  const renderSpotlight = (spotlight) => {
    if (!spotlight) return null;
    const spotImg =
      typeof spotlight.spotlight_image === 'string'
        ? { url: spotlight.spotlight_image }
        : spotlight.spotlight_image;
    if (spotImg?.url) {
      return (
        <aside className={s.heroImageCard}>
          <img src={spotImg.url} alt={spotImg.alt || spotlight.spotlight_title || ''} />
        </aside>
      );
    }
    return (
      <aside className={s.spotlightCard}>
        <div>
          <h3>{spotlight.spotlight_title}</h3>
          <p>{spotlight.spotlight_description}</p>
          <div className={s.checkList}>
            {(spotlight.spotlight_checklist_ || []).map((item, i) => (
              <div key={i} className={s.check}>
                <div className={s.checkIcon}>&#10003;</div>
                {item.checklist_item}
              </div>
            ))}
          </div>
        </div>
      </aside>
    );
  };

  // ---- New blog hero styles: editorial / centered / dark (blogs only; "classic" keeps the original hero) ----
  const renderBlogHero = (hero, spotlight, key, style) => {
    const title = plainText(`${hero.headline_before || ''} ${hero.hero_headline || ''} ${hero.headline_after || ''}`);
    const pm = layouts.find((l) => l.acf_fc_layout === 'press_meta') || {};
    const author = layouts.find((l) => l.acf_fc_layout === 'author_box') || {};
    const authorPhoto = typeof author.author_photo === 'string' ? { url: author.author_photo } : author.author_photo;
    const authorName = author.author_name || 'qBotica Team';
    const initials = authorName.split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0]).join('').toUpperCase();

    // Dates: Press Meta "Published" text wins (editor controlled), else the WordPress publish date
    const wpDay = parseDay(data?.date);
    const pubDay = parseLabelDay(pm.published_date) || wpDay;
    const modDay = parseDay(data?.modified);
    const showUpdated = !!(modDay && pubDay && modDay.t - pubDay.t > 24 * 3600 * 1000);
    const minutes = Math.max(1, Math.round(wordsOfLayouts(layouts) / 220));
    const crumbLast = title.length > 70 ? `${title.slice(0, 67)}...` : title;

    const text = (
      <div className={s.bhText}>
        <nav className={s.bhCrumbs} aria-label="Breadcrumb">
          <ol>
            <li><a href="/">Home</a></li>
            <li><a href="/blog">Blog</a></li>
            <li aria-current="page"><span>{crumbLast}</span></li>
          </ol>
        </nav>
        {hero._hero_kicker && (
          <div className={`${s.kicker} ${s.bhKicker}`}>
            <span className={s.kickerDot} /> {hero._hero_kicker}
          </div>
        )}
        <h1 className={s.bhTitle}>
          {hero.headline_before} <em>{hero.hero_headline}</em> {hero.headline_after}
        </h1>
        <div className={s.bhByline}>
          <div className={s.bhAuthor}>
            {authorPhoto?.url ? (
              <img className={s.bhAvatar} src={authorPhoto.url} alt={authorName} width="44" height="44" />
            ) : (
              <span className={s.bhAvatarInitials} aria-hidden="true">{initials || 'qB'}</span>
            )}
            <span className={s.bhAuthorText}>
              <span className={s.bhAuthorName}>{authorName}</span>
              {author.author_designation && <span className={s.bhAuthorRole}>{author.author_designation}</span>}
            </span>
          </div>
          <ul className={s.bhFacts}>
            {pubDay && <li><time dateTime={pubDay.iso}>{pubDay.label}</time></li>}
            {showUpdated && <li>Updated <time dateTime={modDay.iso}>{modDay.label}</time></li>}
            <li>{minutes} min read</li>
          </ul>
        </div>
        {(hero.hero_tags || []).length > 0 && (
          <div className={`${s.metaRow} ${s.bhTags}`}>
            {hero.hero_tags.map((tag, i) => (
              <span key={i} className={s.metaPill}>{tag.tag_label}</span>
            ))}
          </div>
        )}
        {style !== 'dark' && <ShareRow slug={data?.slug} title={title} />}
      </div>
    );

    const toc =
      style === 'dark' && tocItems.length >= 2 ? (
        <nav className={s.bhToc} aria-label="In this article">
          <div className={s.bhTocHead}>
            <span className={s.bhTocLabel}>In this article</span>
            <ShareRow slug={data?.slug} title={title} />
          </div>
          <ol className={s.bhTocList}>
            {tocItems.slice(0, 8).map((it, i) => (
              <li key={it.id}>
                <a href={`#${it.id}`} onClick={(e) => goTo(e, it.id)}>
                  <span>{String(i + 1).padStart(2, '0')}</span>
                  {it.label}
                </a>
              </li>
            ))}
          </ol>
        </nav>
      ) : null;

    const cls = { editorial: s.bhEditorial, centered: s.bhCentered, dark: s.bhDark }[style];
    return (
      <section key={key} className={`${s.bhHero} ${cls}`}>
        <div className={s.bhInner}>
          {text}
          {toc}
        </div>
      </section>
    );
  };

  // ---- Blog hero (default for blogs): plain dark hero - back link, category | date, title, short summary. No picture. ----
  const renderInsightHero = (hero, key) => {
    const title = plainText(`${hero.headline_before || ''} ${hero.hero_headline || ''} ${hero.headline_after || ''}`);
    const pm = layouts.find((l) => l.acf_fc_layout === 'press_meta') || {};
    const day = parseLabelDay(pm.published_date) || parseDay(data?.date);
    const category = pm.category || hero._hero_kicker || '';
    const summary = plainText(hero.hero_summary);
    return (
      <section key={key} className={s.ihero}>
        <div className={s.iheroInner}>
          <a href="/newsroom" className={s.iheroBack}><span aria-hidden="true">&larr;</span> Back to all insights</a>
          {(category || day) && (
            <div className={s.iheroMeta}>
              {category && <span className={s.iheroCat}>{category}</span>}
              {category && day && <span className={s.iheroSep} aria-hidden="true" />}
              {day && <time dateTime={day.iso}>{day.label}</time>}
            </div>
          )}
          <h1 className={s.iheroTitle}>
            {plainText(hero.headline_before)} {hero.hero_headline && <em>{plainText(hero.hero_headline)}</em>} {plainText(hero.headline_after)}
          </h1>
          {summary && <p className={s.iheroDek}>{summary}</p>}
        </div>
      </section>
    );
  };

  const renderHero = (hero, spotlight, key) => {
    const heroStyle = isBlog && hero ? heroStyleOf(hero) : 'classic';
    if (heroStyle !== 'classic') return renderBlogHero(hero, spotlight, key, heroStyle);
    if (isBlog && hero) return renderInsightHero(hero, key);
    const heroImg =
      typeof spotlight?.spotlight_image === 'string'
        ? { url: spotlight.spotlight_image }
        : spotlight?.spotlight_image;
    const hasImg = !!heroImg?.url;
    // blogs: hero height follows the picture so it fills the right side top to bottom (no strip above/below).
    // Very tall pictures are capped (ratio >= 1.9) and shown whole on the plain navy panel.
    let heroRatio = null;
    let heroFit = false;
    const dimW = Number(heroImg?.width) > 0 && Number(heroImg?.height) > 0 ? Number(heroImg.width) : heroDims?.w;
    const dimH = Number(heroImg?.width) > 0 && Number(heroImg?.height) > 0 ? Number(heroImg.height) : heroDims?.h;
    if (isBlog && hasImg && dimW > 0 && dimH > 0) {
      const r = dimW / (0.64 * dimH);
      heroFit = r < 1.9;
      heroRatio = Math.max(r, 1.9).toFixed(4);
    }
    return (
    <section
      key={key}
      className={`${s.hero} ${hasImg ? s.heroHasImage : ''}${heroFit ? ` ${s.heroFitContain}` : ''}`}
      style={heroRatio ? { '--hero-ratio': heroRatio } : undefined}
    >
      {hasImg && (
        <div className={s.heroBgImage} role="img" aria-label={heroImg.alt || hero?.hero_headline || ''}>
          {!isBlog && (
          <div className={s.heroBgBackdrop} aria-hidden="true">
            <img src={heroImg.url} alt="" />
          </div>
          )}
          <div className={s.heroBgCard}>
            <div className={s.heroBgFrame}>
              <div className={s.heroBgPhoto}>
                <img
                  src={heroImg.url}
                  alt={heroImg.alt || hero?.hero_headline || ''}
                  ref={isBlog ? (el) => {
                    if (el && el.complete && el.naturalWidth && !heroDims) setHeroDims({ w: el.naturalWidth, h: el.naturalHeight });
                  } : undefined}
                  onLoad={isBlog ? (e) => setHeroDims({ w: e.currentTarget.naturalWidth, h: e.currentTarget.naturalHeight }) : undefined}
                />
              </div>
            </div>
          </div>
        </div>
      )}
      <div className={s.heroInner}>
        {hero ? (
          <div>
            {hero._hero_kicker && (
              <div className={s.kicker}>
                <span className={s.kickerDot} /> {hero._hero_kicker}
              </div>
            )}

            {/* Blogs: no qBotica logo in the hero (only a partner logo, if one is set). Other pages unchanged. */}
            {(!isBlog || hero.partner_2_logo?.url) && (
            <div className={s.heroPartnerRow}>
              {!isBlog && (
              <div className={s.heroPartnerPill}>
                <TrimmedLogo
                  src={hero.partner_1_logo_src || hero.partner_1_logo?.url || '/assets/images/logo-front.webp'}
                  alt="qBotica"
                />
              </div>
              )}
              {hero.partner_2_logo?.url && (
                <>
                  {!isBlog && <span className={s.heroX}>&times;</span>}
                  <div className={s.heroPartnerPill}>
                    <TrimmedLogo
                      src={hero.partner_2_logo_src || hero.partner_2_logo.url}
                      alt={hero.partner_2_logo.alt || 'Partner'}
                    />
                  </div>
                </>
              )}
            </div>
            )}

            <h1>
              {hero.headline_before} <em>{hero.hero_headline}</em> {hero.headline_after}
            </h1>
            {!isBlog && <p className={s.heroSummary}>{hero.hero_summary}</p>}

            <div className={s.metaRow}>
              {(hero.hero_tags || []).map((tag, i) => (
                <div key={i} className={s.metaPill}>{tag.tag_label}</div>
              ))}
            </div>
          </div>
        ) : (
          <div />
        )}
        {!hasImg && renderSpotlight(spotlight)}
      </div>
    </section>
    );
  };

  // Blogs: the Published / Location / Category / Focus bar is not shown (the hero already shows category and date)
  const renderPressMeta = (m, key) => isBlog ? null : (
    <section key={key} className={s.pressMeta}>
      <Reveal className={s.pressMetaGrid}>
        {m.published_date && <div className={s.pmi}><span>Published</span><strong>{m.published_date}</strong></div>}
        {m.location && <div className={s.pmi}><span>Location</span><strong>{m.location}</strong></div>}
        {m.category && <div className={s.pmi}><span>Category</span><strong>{m.category}</strong></div>}
        {m.focus && <div className={s.pmi}><span>Focus</span><strong>{m.focus}</strong></div>}
      </Reveal>
    </section>
  );

  const renderAccordions = (items) => {
    const abouts = items.filter((l) => l.acf_fc_layout === 'about_companies');
    const contacts = items.filter((l) => l.acf_fc_layout === 'media_contact');
    const aboutItems = abouts.flatMap((a) => a.accordion_items || []);
    let n = 0;
    return (
      <section className={s.articleSection}>
        <h2 className={s.sectionTitle}>About the Companies</h2>
        <div className={s.accordionWrap}>
          {aboutItems.map((item, i) => {
            const key = `a${n++}`;
            return (
              <div key={`about-${i}`} className={`${s.accordion} ${openItem === key ? s.accordionActive : ''}`}>
                <button type="button" className={s.accordionHeader} onClick={() => toggle(key)}>
                  <div className={s.accordionHeaderLeft}>
                    {item.accordion_icon?.url && (
                      <img
                        src={item.accordion_icon.url}
                        alt={item.accordion_title}
                        style={{ width: 32, height: 32, objectFit: 'contain', flexShrink: 0 }}
                      />
                    )}
                    {item.accordion_title}
                  </div>
                  <div className={s.accordionIcon}>+</div>
                </button>
                <div className={s.accordionContent}>
                  <div dangerouslySetInnerHTML={{ __html: fr(item.accordion_content) }} />
                  {item.accordion_link_url && (
                    <a href={item.accordion_link_url} target="_blank" rel="noreferrer" className={s.acLink}>
                      {item.accordion_link_text}
                    </a>
                  )}
                </div>
              </div>
            );
          })}

          {contacts.map((mc, ci) => {
            const key = `a${n++}`;
            return (
              <div key={`contact-${ci}`} className={`${s.accordion} ${openItem === key ? s.accordionActive : ''}`}>
                <button type="button" className={s.accordionHeader} onClick={() => toggle(key)}>
                  <div className={s.accordionHeaderLeft}>
                    <div className={s.accordionLogoMark} style={{ background: '#6B7280' }}>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5">
                        <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" />
                      </svg>
                    </div>
                    Media Contact
                  </div>
                  <div className={s.accordionIcon}>+</div>
                </button>
                <div className={s.accordionContent}>
                  <div className={s.contactGrid}>
                    {(mc.contacts || []).map((c, i) => (
                      <div key={i} className={s.contactCard}>
                        <div className={s.contactCardLabel}>{c.contact_label}</div>
                        <div className={s.contactCardName}>{c.contact_name}</div>
                        <div className={s.contactCardDetail}>
                          {c.contact_email && <a href={`mailto:${c.contact_email}`}>{c.contact_email}</a>}
                          <br />
                          {c.contact_detail}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    );
  };

  const renderBlock = (block, idx) => {
    const type = block.acf_fc_layout;

    if (type === 'article') {
      return (
        <Fragment key={idx}>
          <section className={`${s.articleSection} ${s.intro}`}>
            {(() => {
              const paras = String(block.intro_content || '').split(/\n\s*\n|\n/).map((x) => x.trim()).filter(Boolean);
              const dateline = (block.article_dateline || '').replace(/[\s|]+$/, '');
              return paras.map((para, pi) => (
                <p key={pi}>
                  {pi === 0 && dateline && (
                    <>
                      <span className={s.dateline}>{dateline}</span>
                      {' '}&mdash;{' '}
                    </>
                  )}
                  <span dangerouslySetInnerHTML={{ __html: fi(para) }} />
                </p>
              ));
            })()}
            {block.intro_content2 && String(block.intro_content2).split(/\n\s*\n|\n/).map((x) => x.trim()).filter(Boolean).map((para, pi) => (
              <p key={`b${pi}`} dangerouslySetInnerHTML={{ __html: fi(para) }} />
            ))}
          </section>

          {block.tech_section_content && block.tech_section_content.trim() && (
            <section
              className={`${s.articleSection} ${s.techSection}`}
              dangerouslySetInnerHTML={{ __html: fr(block.tech_section_content) }}
            />
          )}

          {(block.quotes || []).map((q, i) => (
            <section key={i} className={`${s.articleSection} ${s.quote}`}>
              <div className={s.quoteHead}>
                <div className={s.quoteAvatar} style={{ background: q.quote_avatar_color }}>
                  {q.quote_initials}
                </div>
                <div>
                  <div className={s.quoteCiteName}>{q.quote_name}</div>
                  <div className={s.quoteCiteRole}>{q.quote_role}</div>
                </div>
              </div>
              <blockquote>&ldquo;{q.quote_text}&rdquo;</blockquote>
            </section>
          ))}
        </Fragment>
      );
    }

    if (type === 'intro_section' || type === 'content_section') {
      if (!block.section_content || !block.section_content.trim()) return null; // skip empty rows
      return (
        <section key={idx} className={s.articleSection}>
          {block.section_heading && (isBlog ? (
            <h2 className={s.sectionTitle} id={headingIds.get(block)}>
              <span dangerouslySetInnerHTML={{ __html: formatTitle(block.section_heading) }} />
            </h2>
          ) : (
            <h2 className={s.sectionTitle}>{block.section_heading}</h2>
          ))}
          {block.section_logo?.url && (() => {
            const logoImg = (
              <img
                src={block.section_logo.url}
                alt={block.section_logo.alt || block.section_heading || ''}
                className={s.qubiLogo}
              />
            );
            // Link source (first match wins):
            // 1) optional ACF field `section_logo_url`
            // 2) the image's Media Library "Description" or "Caption" if it is a URL
            const isUrl = (v) => typeof v === 'string' && /^https?:\/\//i.test(v.trim());
            const fieldUrl =
              typeof block.section_logo_url === 'string'
                ? block.section_logo_url
                : block.section_logo_url?.url || '';
            const logoHref = [fieldUrl, block.section_logo.description, block.section_logo.caption]
              .map((v) => (typeof v === 'string' ? v.trim() : ''))
              .find(isUrl) || '';
            return logoHref ? (
              <a href={logoHref} target="_blank" rel="noreferrer" className={s.qubiLogoLink}>
                {logoImg}
              </a>
            ) : (
              <div className={s.qubiLogoLink}>{logoImg}</div>
            );
          })()}
          <div className={s.sectionBody} dangerouslySetInnerHTML={{ __html: fr(block.section_content) }} />
        </section>
      );
    }

    if (type === 'faq_section') {
      const items = (block.faq_items || []).filter((f) => f.faq_question && f.faq_answer);
      if (!items.length) return null;
      const plain = (v) => String(v || '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
      const jsonLd = {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: items.map((f) => ({
          '@type': 'Question',
          name: plain(f.faq_question),
          acceptedAnswer: { '@type': 'Answer', text: isBlog ? fr(f.faq_answer) : plain(f.faq_answer) },
        })),
      };
      return (
        <section key={idx} className={s.articleSection}>
          {isBlog ? (
            <h2 className={s.sectionTitle} id={headingIds.get(block)}>
              <span dangerouslySetInnerHTML={{ __html: formatTitle(block.faq_title) || 'Frequently Asked Questions' }} />
            </h2>
          ) : (
            <h2 className={s.sectionTitle}>{stripHeadingMarker(block.faq_title) || 'Frequently Asked Questions'}</h2>
          )}
          <div className={s.accordionWrap}>
            {items.map((f, i) => {
              const key = `${idx}-${i}`;
              const isOpen = openFaq === key;
              return (
                <div key={key} className={`${s.accordion} ${isOpen ? s.accordionActive : ''}${isBlog ? ` ${s.faqAccordion}` : ''}`}>
                  <button
                    type="button"
                    className={`${s.accordionHeader} ${s.faqHeader}`}
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq((prev) => (prev === key ? null : key))}
                  >
                    <div className={s.accordionHeaderLeft}>{stripHeadingMarker(f.faq_question)}</div>
                    <div className={s.accordionIcon}>+</div>
                  </button>
                  <div className={s.accordionContent}>
                    <div dangerouslySetInnerHTML={{ __html: fr(f.faq_answer) }} />
                  </div>
                </div>
              );
            })}
          </div>
          {isBlog && block.faq_footer && String(block.faq_footer).trim() && (
            <div className={s.sectionBody} style={{ marginTop: '1.5rem' }} dangerouslySetInnerHTML={{ __html: fr(block.faq_footer) }} />
          )}
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
          />
        </section>
      );
    }

    if (type === 'image_section') {
      const img = typeof block.image_file === 'string' ? { url: block.image_file } : block.image_file;
      if (!img?.url) return null;
      const alt = block.image_alt || img.alt || block.image_caption || '';
      const pic = <img src={img.url} alt={alt} loading="lazy" />;
      return (
        <section key={idx} className={`${s.articleSection} ${s.imageSection}`}>
          <figure className={s.imageFigure}>
            {block.image_link ? <a {...linkProps(block.image_link)}>{pic}</a> : pic}
            {block.image_caption && <figcaption>{block.image_caption}</figcaption>}
          </figure>
        </section>
      );
    }

    if (type === 'author_box') {
      const photo = typeof block.author_photo === 'string' ? { url: block.author_photo } : block.author_photo;
      const name = block.author_name || '';
      if (!name && !photo?.url) return null;
      const initials = name.split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0]).join('').toUpperCase();
      const fixUrl = (u) => {
        const v = String(u || '').trim();
        if (!v) return '';
        return /^(https?:|mailto:|tel:)/i.test(v) ? v : `https://${v.replace(/^\/+/, '')}`;
      };
      const email = String(block.author_email || '').trim().replace(/^mailto:/i, '');
      const socials = [
        { key: 'linkedin', label: 'LinkedIn', url: fixUrl(block.author_linkedin) },
        { key: 'x', label: 'X (Twitter)', url: fixUrl(block.author_twitter) },
        { key: 'facebook', label: 'Facebook', url: fixUrl(block.author_facebook) },
        { key: 'instagram', label: 'Instagram', url: fixUrl(block.author_instagram) },
        { key: 'website', label: 'Website', url: fixUrl(block.author_website) },
        { key: 'email', label: 'Email', url: email ? `mailto:${email}` : '' },
      ].filter((x) => x.url);
      return (
        <section key={idx} className={`${s.articleSection} ${s.authorBox}`}>
          <div className={s.authorCard}>
            {photo?.url ? (
              <img className={s.authorPhoto} src={photo.url} alt={photo.alt || name} loading="lazy" />
            ) : (
              <div className={s.authorInitials} aria-hidden="true">{initials || 'Q'}</div>
            )}
            <div className={s.authorInfo}>
              <div className={s.authorLabel}>{block.author_label || 'About the Author'}</div>
              {name && <div className={s.authorName}>{name}</div>}
              {block.author_designation && <div className={s.authorRole}>{block.author_designation}</div>}
              {block.author_bio && (
                <div className={s.authorBio} dangerouslySetInnerHTML={{ __html: fr(block.author_bio) }} />
              )}
              {socials.length > 0 && (
                <div className={s.authorSocial}>
                  {socials.map((x) => (
                    <a key={x.key} {...linkProps(x.url)} aria-label={`${name ? `${name} on ` : ''}${x.label}`} title={x.label}>
                      <SocialIcon name={x.key} />
                    </a>
                  ))}
                </div>
              )}
            </div>
          </div>
        </section>
      );
    }

    if (type === 'case_study') {
      if (!block.case_title && !block.case_content) return null;
      const cimg = typeof block.case_image === 'string' ? { url: block.case_image } : block.case_image;
      const stats = (block.case_stats || []).filter((x) => x.stat_value || x.stat_label);
      return (
        <section key={idx} className={`${s.articleSection} ${s.caseStudy}`}>
          <div className={s.caseCard}>
            <span className={s.caseLabel}>{block.case_label || 'Case Study'}</span>
            {block.case_title && (
              <h2 className={s.caseTitle} id={headingIds.get(block)} dangerouslySetInnerHTML={{ __html: formatTitle(block.case_title) }} />
            )}
            {block.case_client && <p className={s.caseClient}>{block.case_client}</p>}
            {cimg?.url && <img className={s.caseImage} src={cimg.url} alt={cimg.alt || block.case_title || ''} loading="lazy" />}
            {block.case_content && (
              <div className={s.caseBody} dangerouslySetInnerHTML={{ __html: fr(block.case_content) }} />
            )}
            {stats.length > 0 && (
              <div className={s.caseStats}>
                {stats.map((x, i) => (
                  <div key={i} className={s.caseStat}>
                    <strong>{x.stat_value}</strong>
                    <span>{x.stat_label}</span>
                  </div>
                ))}
              </div>
            )}
            {block.case_button_url && (
              <a {...linkProps(block.case_button_url)} className={`${s.btn} ${s.btnPrimary} ${s.caseBtn}`}>
                {block.case_button_text || 'Read the full case study'}
              </a>
            )}
          </div>
        </section>
      );
    }

    if (type === 'outcomes') {
      return (
        <section key={idx} className={s.articleSection}>
          <h2 className={s.sectionTitle}>{block.outcomes_title}</h2>
          <div className={s.outcomeGrid}>
            {(block.outcomes_list || []).map((o, i) => (
              <div key={i} className={s.outcomeCard}>
                <div className={s.outcomeNumber}>{o.outcome_number}</div>
                <h3>{o.outcome_title}</h3>
                <p>{o.outcome_description}</p>
              </div>
            ))}
          </div>
        </section>
      );
    }

    if (type === 'market_focus' && isBlog) {
      // Blog: text boxes accept links, emails, URLs, bullets and paragraphs, like the other content sections
      const l1 = block.market_focus_link_1_url;
      const l2 = block.market_focus_link_2_url;
      return (
        <section key={idx} className={s.articleSection}>
          <h2 className={s.sectionTitle} dangerouslySetInnerHTML={{ __html: formatTitle(block.market_focus_title) }} />
          {(block.market_tags || []).some((tag) => tag.tag_name) && (
            <div className={s.marketTags}>
              {(block.market_tags || []).filter((tag) => tag.tag_name).map((tag, i) => (
                <span key={i} className={`${s.marketTag} ${tag.is_active ? s.marketTagActive : ''}`}>
                  {tag.tag_name}
                </span>
              ))}
            </div>
          )}
          {block.market_focus_description && (
            <div className={s.sectionBody} dangerouslySetInnerHTML={{ __html: fr(block.market_focus_description) }} />
          )}
          {l1 && (
            <p>
              {block.market_focus_links_text}{' '}
              <a {...linkProps(l1)}>{block.market_focus_link_1_text}</a>
              {l2 && (<>{' '}and{' '}<a {...linkProps(l2)}>{block.market_focus_link_2_text}</a></>)}.
            </p>
          )}
        </section>
      );
    }

    if (type === 'market_focus') {
      return (
        <section key={idx} className={s.articleSection}>
          <h2 className={s.sectionTitle}>{block.market_focus_title}</h2>
          <div className={s.marketTags}>
            {(block.market_tags || []).map((tag, i) => (
              <span key={i} className={`${s.marketTag} ${tag.is_active ? s.marketTagActive : ''}`}>
                {tag.tag_name}
              </span>
            ))}
          </div>
          <p>{block.market_focus_description}</p>
          {block.market_focus_link_1_url && (
            <p>
              {block.market_focus_links_text}{' '}
              <a href={block.market_focus_link_1_url} target="_blank" rel="noreferrer">
                {block.market_focus_link_1_text}
              </a>
              {block.market_focus_link_2_url && (
                <>
                  {' '}and{' '}
                  <a href={block.market_focus_link_2_url} target="_blank" rel="noreferrer">
                    {block.market_focus_link_2_text}
                  </a>
                </>
              )}.
            </p>
          )}
        </section>
      );
    }

    return null;
  };

  const renderBody = (items, key) => {
    let accordionsDone = false;
    return (
      <main key={key} className={s.articleWrap}>
        <Reveal className={s.article}>
          <article>
            {items.map((block, idx) => {
              const t = block.acf_fc_layout;
              if (t === 'about_companies' || t === 'media_contact') {
                if (accordionsDone) return null;
                accordionsDone = true;
                return <Fragment key={idx}>{renderAccordions(items)}</Fragment>;
              }
              return renderBlock(block, idx);
            })}
          </article>
        </Reveal>
      </main>
    );
  };

  const renderRelatedLegacy = (r, key) => (
    <Reveal key={key}>
      <section className={s.related}>
        <div className={s.relatedInner}>
          <div className={s.relatedHeader}>
            <h2>{r.related_news_title || 'Related News'}</h2>
            <p>{r.related_news_description}</p>
          </div>
          <div className={s.relatedGrid}>
            {(r.related_articles || []).map((a, i) => {
              const bgStyle = {
                backgroundImage: `linear-gradient(to bottom, rgba(11,17,32,.08), rgba(11,17,32,.88)), url('${a.article_image?.url || ''}')`,
              };
              return (
                <a key={i} href={a.article_url || '#'} target="_blank" rel="noreferrer" className={s.relatedCard} style={bgStyle}>
                  <span>{a.article_tag}</span>
                  <h3>{a.article_title}</h3>
                </a>
              );
            })}
          </div>
        </div>
      </section>
    </Reveal>
  );

  const renderRelated = (r, key) => {
    if (!isBlog) return renderRelatedLegacy(r, key);
    const manual = (r.related_articles || []).filter((a) => a.article_title);
    // Empty list on a blog = automatic "Related Blog Posts" (same category, newest first; filled by the server)
    const auto = (data?.relatedPosts || []).map((p) => ({
      article_title: p.title,
      article_url: p.url,
      article_tag: p.tag,
      article_image: { url: p.image },
    }));
    const cards = manual.length ? manual : auto;
    if (!cards.length) return null;
    const isPost = data?.type === 'post';
    const title = r.related_news_title || (isPost ? 'Related Blog Posts' : 'Related News');
    const desc = r.related_news_description || (isPost ? 'Keep reading: more insights from the qBotica blog.' : '');
    return (
      <Reveal key={key}>
        <section className={s.related}>
          <div className={s.relatedInner}>
            <div className={s.relatedHeader}>
              <h2>{title}</h2>
              {desc && <p>{desc}</p>}
            </div>
            <div className={s.relatedGrid}>
              {cards.map((a, i) => {
                const img = a.article_image?.url;
                const bgStyle = {
                  backgroundImage: img
                    ? `linear-gradient(to bottom, rgba(11,17,32,.08), rgba(11,17,32,.88)), url('${img}')`
                    : 'linear-gradient(140deg, #0B1120, #162032)',
                };
                return (
                  <a key={i} {...linkProps(a.article_url)} className={s.relatedCard} style={bgStyle}>
                    <span>{a.article_tag}</span>
                    <h3>{a.article_title}</h3>
                  </a>
                );
              })}
            </div>
          </div>
        </section>
      </Reveal>
    );
  };

  const renderCtaLegacy = (c, key) => (
    <section key={key} className={s.cta}>
      <div className={s.ctaInner}>
        <h2>{renderCtaTitle(c.cta_title)}</h2>
        <p>{c.cta_description}</p>
        <div className={s.ctaActions}>
          <a href={c.cta_primary_url || '#'} target="_blank" rel="noreferrer" className={`${s.btn} ${s.btnPrimary}`}>
            {c.cta_primary_text}
          </a>
          <a href={c.cta_secondary_url || '#'} className={`${s.btn} ${s.btnSecondary}`}>
            {c.cta_secondary_text}
          </a>
        </div>
      </div>
    </section>
  );

  const renderCta = (c, key) => !isBlog ? renderCtaLegacy(c, key) : (
    <section key={key} className={s.cta}>
      <div className={s.ctaInner}>
        <h2>{renderCtaTitle(c.cta_title)}</h2>
        {c.cta_description && <p dangerouslySetInnerHTML={{ __html: formatInline(c.cta_description, true) }} />}
        <div className={s.ctaActions}>
          {c.cta_primary_text && (
            <a {...linkProps(c.cta_primary_url)} className={`${s.btn} ${s.btnPrimary}`}>
              {c.cta_primary_text}
            </a>
          )}
          {c.cta_secondary_text && (
            <a {...linkProps(c.cta_secondary_url)} className={`${s.btn} ${s.btnSecondary}`}>
              {c.cta_secondary_text}
            </a>
          )}
        </div>
      </div>
    </section>
  );

  return (
    <div className={isBlog ? `${s.apPage} ${s.isBlog}` : data?.type === 'newsroom' ? `${s.apPage} ${s.isNewsroom}` : s.apPage}>
      {sections.map((sec, i) => {
        switch (sec.kind) {
          case 'hero': return renderHero(sec.hero, sec.spotlight, i);
          case 'pressMeta': return renderPressMeta(sec.data, i);
          case 'body': return renderBody(sec.items, i);
          case 'related': return renderRelated(sec.data, i);
          case 'cta': return renderCta(sec.data, i);
          default: return null;
        }
      })}
    </div>
  );
}