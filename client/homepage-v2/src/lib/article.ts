/**
 * Turns a post's stored HTML (from the blog editor) into the reading page's article, at build time.
 * Every word stays as written; only the markup changes, so the page can style what the posts already
 * have:
 * - an H2 that opens the post becomes the hero's standfirst (it is the post's subtitle);
 * - the main headings get ids and numbers and become the contents trail;
 * - "Quick Answer: …" and the paragraph after it become a highlighted answer card;
 * - a paragraph that is only a link (the posts' calls to action) becomes the brand button;
 * - runs of short standalone lines ("Google Ads buys visibility.") become a pull quote;
 * - lists of short items become a two-column checklist; tables get a header row.
 * Scripts, inline handlers and `javascript:` links are removed.
 */

export interface TocItem {
  id: string;
  text: string;
  /** the section's number, as shown beside its heading ("01"); '' for an unnumbered section in a
   *  post that numbers its own points */
  n: string;
}

export interface Article {
  html: string;
  /** the opening H2 (the post's subtitle), or '' */
  dek: string;
  toc: TocItem[];
  /** the first call to action in the post, for the contents rail (text and link as written) */
  cta: { text: string; href: string } | null;
}

const text = (html: string) =>
  html
    .replace(/<[^>]+>/g, '')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/\s+/g, ' ')
    .trim();

const slugify = (s: string) =>
  s
    .toLowerCase()
    .replace(/&/g, ' and ')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 64) || 'section';

const ARROW = '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';

/** the brand button's markup (components/ui/BrandButton), for links inside the stored HTML */
const button = (href: string, label: string) =>
  `<p class="pa-cta"><a class="cb-btn" href="${href}"><span aria-hidden="true" class="cb-btn__fill"></span><span aria-hidden="true" class="cb-btn__arrow cb-btn__arrow--in">${ARROW}</span><span class="cb-btn__label">${label}</span><span aria-hidden="true" class="cb-btn__arrow cb-btn__arrow--out">${ARROW}</span></a></p>`;

export function prepareArticle(raw: string): Article {
  let html = (raw || '')
    // safety: the editor's HTML is ours, but never run script from it
    .replace(/<(script|style|iframe|object|embed)\b[\s\S]*?<\/\1>/gi, '')
    .replace(/\son[a-z]+\s*=\s*("[^"]*"|'[^']*'|[^\s>]+)/gi, '')
    .replace(/href\s*=\s*"\s*javascript:[^"]*"/gi, 'href="#"')
    // the editor's alignment classes (ql-align-justify…) and empty paragraphs, and inline styles on links
    .replace(/\sclass="ql-[^"]*"/g, '')
    // (empty paragraphs and link styles)
    .replace(/<p>\s*(<br\s*\/?>)?\s*<\/p>/gi, '')
    .replace(/(<a\b[^>]*?)\sstyle="[^"]*"/gi, '$1')
    // headings: plain text inside (the editor wraps them in <strong>); an H1 in the body is an H2
    .replace(/<h([1-4])([^>]*)>([\s\S]*?)<\/h\1>/gi, (_, l: string, _a: string, inner: string) => {
      const level = l === '1' ? '2' : l;
      return `<h${level}>${text(inner)}</h${level}>`;
    })
    .trim();

  // the subtitle
  let dek = '';
  const open = html.match(/^<h2>([\s\S]*?)<\/h2>/);
  if (open) {
    dek = open[1];
    html = html.slice(open[0].length).trim();
  }

  // Quick Answer cards
  html = html.replace(/<h([23])>(Quick Answer)\s*:?\s*([^<]*)<\/h\1>\s*(<p>[\s\S]*?<\/p>)/gi, (_, l: string, label: string, rest: string, p: string) => {
    return `<aside class="pa-quick"><span class="pa-quick__icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M13.2 2 4.5 13.4h6.1L9.8 22l8.7-11.4h-6.1z"/></svg></span><p class="pa-quick__label">${label}${rest ? ':' : ''}</p>${rest ? `<h${l} class="pa-quick__title">${rest}</h${l}>` : ''}${p}</aside>`;
  });

  // calls to action: a paragraph that is only a link
  let cta: Article['cta'] = null;
  html = html.replace(/<p[^>]*>\s*<a\b[^>]*href="([^"]+)"[^>]*>([^<]+)<\/a>\s*<\/p>/gi, (_, href: string, label: string) => {
    if (!cta) cta = { text: label.trim(), href };
    return button(href, label.trim());
  });

  // pull quotes: runs of short standalone lines (5 words or fewer), not a lead-in to a list or table
  html = html.replace(/(?:<p>[^<]{1,60}<\/p>\s*)+/g, (run, offset: number, all: string) => {
    const lines = [...run.matchAll(/<p>([^<]+)<\/p>/g)].map((m) => m[1].trim());
    const short = (t: string) => t.split(/\s+/).length <= 5 && /[.!]$/.test(t);
    // a short line right before a list or table introduces it: leave it as a paragraph
    const leadIn = /^\s*<(ul|ol|table|figure)/.test(all.slice(offset + run.length, offset + run.length + 16));
    let out = '';
    let quote: string[] = [];
    const flush = () => {
      if (quote.length) out += `<blockquote class="pa-punch">${quote.map((t) => `<p>${t}</p>`).join('')}</blockquote>`;
      quote = [];
    };
    lines.forEach((t, i) => {
      if (short(t) && !(leadIn && i === lines.length - 1)) quote.push(t);
      else {
        flush();
        out += `<p>${t}</p>`;
      }
    });
    flush();
    return out;
  });

  // checklists: lists of short items run in two columns
  html = html.replace(/<ul>([\s\S]*?)<\/ul>/g, (all, inner: string) => {
    const items = [...inner.matchAll(/<li[^>]*>([\s\S]*?)<\/li>/g)].map((m) => text(m[1]));
    const grid = items.length >= 4 && items.every((t) => t.length <= 44);
    return `<ul class="pa-list${grid ? ' pa-list--grid' : ''}">${inner}</ul>`;
  });

  // tables: the first row is the header
  html = html
    .replace(/<figure[^>]*>\s*(<table[\s\S]*?<\/table>)\s*<\/figure>/g, '$1')
    .replace(/<table[^>]*>([\s\S]*?)<\/table>/g, (_, inner: string) => {
      const body = inner.replace(/<\/?tbody[^>]*>/g, '');
      const rows = [...body.matchAll(/<tr[^>]*>([\s\S]*?)<\/tr>/g)].map((m) => m[1]);
      if (!rows.length) return '';
      const head = rows[0].replace(/<td([^>]*)>/g, '<th$1 scope="col">').replace(/<\/td>/g, '</th>');
      const rest = rows
        .slice(1)
        .map((r) => `<tr>${r.replace(/<td([^>]*)>([\s\S]*?)<\/td>/, '<th$1 scope="row">$2</th>')}</tr>`)
        .join('');
      return `<div class="pa-table"><table><thead><tr>${head}</tr></thead><tbody>${rest}</tbody></table></div>`;
    });

  // the trail: H2s when the post has two or more, otherwise H3s (Quick Answer titles left out)
  const level = (html.match(/<h2>/g) || []).length >= 2 ? 2 : 3;
  const toc: TocItem[] = [];
  const used = new Set<string>();
  const headRe = new RegExp(`<h${level}>([^<]*)</h${level}>`, 'g');
  const OWN = /^(\d{1,2})[.)]\s+(.+)$/;
  // a post that numbers its own points ("1. Your Website Message…") keeps those numbers: they move
  // into the badge, and its unnumbered sections get an arrow instead
  const ownNumbers = [...html.matchAll(headRe)].some((m) => OWN.test(text(m[1])));
  html = html.replace(headRe, (_, t: string) => {
    const plain = text(t);
    const own = plain.match(OWN);
    const label = own ? own[2] : plain;
    let id = slugify(label);
    while (used.has(id)) id += '-2';
    used.add(id);
    const n = ownNumbers ? (own ? own[1].padStart(2, '0') : '') : String(toc.length + 1).padStart(2, '0');
    toc.push({ id, text: label, n });
    const badge = n
      ? `<span class="pa-h__n"${own ? '' : ' aria-hidden="true"'}>${n}</span>`
      : `<span class="pa-h__n pa-h__n--go" aria-hidden="true">${ARROW}</span>`;
    return `<h${level} id="${id}" class="pa-h">${badge}<span class="pa-h__t">${own ? label : t}</span></h${level}>`;
  });

  // the opening paragraph
  html = html.replace(/<p>/, '<p class="pa-lede">');

  return { html, dek, toc, cta };
}

/** the post's FAQ, stored as JSON (sometimes JSON inside a string), as the live page reads it */
export function parseFaq(faq: unknown): { q: string; a: string }[] {
  let f = faq;
  for (let i = 0; i < 4 && typeof f === 'string'; i++) {
    try {
      f = JSON.parse(f);
    } catch {
      return [];
    }
  }
  const list = Array.isArray(f) ? f : f && typeof f === 'object' ? ((f as { faqs?: unknown[]; items?: unknown[] }).faqs ?? (f as { items?: unknown[] }).items ?? []) : [];
  return (list as { question?: string; answer?: string }[])
    .filter((x) => x && x.question && x.answer)
    .map((x) => ({ q: String(x.question), a: String(x.answer) }));
}
