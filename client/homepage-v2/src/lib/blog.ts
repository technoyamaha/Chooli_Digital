/**
 * Blog posts for the new blog page, read from the site's public posts API
 * (`server/routes/publicRoutes.js`: GET /api/public/posts). The page reads them when it is built,
 * so they are in its HTML, and again in the browser on the live site, so a new post shows without
 * a rebuild.
 */
import { LINKS } from '@/lib/animation/config';

export interface BlogPost {
  id: number;
  title: string;
  slug: string;
  /** the featured image (1920×1080, its title drawn into the picture), or null */
  image: string | null;
  /** ISO date the post was created */
  date: string;
  /** "10 Minutes", worked out as the live blog does */
  readTime: string;
}

interface RawPost {
  id: number;
  title: string;
  slug: string;
  featuredImage?: string | null;
  createdAt?: string;
  created_at?: string;
  content?: string | null;
}

/** the live blog's own sum: words in the post's content (as stored) at 200 a minute */
function readTime(content?: string | null) {
  if (!content) return '4 Minutes';
  const minutes = Math.ceil(content.split(/\s+/).length / 200);
  return `${minutes} Minute${minutes !== 1 ? 's' : ''}`;
}

/** uploads live on the main site; the address is encoded (file names have spaces and brackets) */
function imageUrl(featured?: string | null) {
  if (!featured) return null;
  return featured.startsWith('/uploads/') ? `${LINKS.site}${encodeURI(featured)}` : featured;
}

export function toPost(raw: RawPost): BlogPost {
  return {
    id: raw.id,
    title: raw.title,
    slug: raw.slug,
    image: imageUrl(raw.featuredImage),
    date: raw.createdAt || raw.created_at || '',
    readTime: readTime(raw.content),
  };
}

/** the post's reading page (components/blog/PostStory); its final home is /blog/<slug> */
export const postUrl = (slug: string) => `/homepage-v2/blog/${slug}/`;

/** "May 12, 2026", in Louisville's time zone (the same on the server and in the browser) */
export const postDate = (iso: string) =>
  iso ? new Date(iso).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'America/New_York' }) : '';

/** every published post, newest first; [] if the API can't be reached */
export async function fetchPosts(base: string): Promise<BlogPost[]> {
  try {
    const res = await fetch(`${base}/api/public/posts?page=1&limit=100`, { cache: 'force-cache' });
    if (!res.ok) return [];
    const json = (await res.json()) as { posts?: RawPost[] };
    return (json.posts ?? []).map(toPost);
  } catch {
    return [];
  }
}

/** a post with everything the reading page needs */
export interface FullPost extends BlogPost {
  content: string;
  faq: unknown;
  author: string;
  metaTitle: string;
  metaDescription: string;
  comments: PostComment[];
}

export interface PostComment {
  id: number;
  name: string;
  content: string;
  date: string;
}

interface RawFull extends RawPost {
  faq?: unknown;
  metaTitle?: string | null;
  metaDescription?: string | null;
  author?: { name?: string } | null;
  comments?: { id: number; content: string; status?: string; createdAt?: string; guestName?: string; author?: { name?: string } | null }[];
}

export function toFullPost(raw: RawFull): FullPost {
  return {
    ...toPost(raw),
    content: raw.content ?? '',
    faq: raw.faq ?? null,
    author: raw.author?.name || 'Anonymous',
    metaTitle: raw.metaTitle || raw.title,
    metaDescription: raw.metaDescription || '',
    comments: (raw.comments ?? [])
      .filter((c) => c.status === 'approved')
      .map((c) => ({ id: c.id, name: c.author?.name || c.guestName || 'Anonymous', content: c.content, date: c.createdAt || '' })),
  };
}

/** one post by its slug (GET /api/public/posts/slug/:slug, as the live page reads it), or null */
export async function fetchPost(base: string, slug: string): Promise<FullPost | null> {
  try {
    const res = await fetch(`${base}/api/public/posts/slug/${encodeURIComponent(slug)}`, { cache: 'force-cache' });
    if (!res.ok) return null;
    const json = (await res.json()) as { post?: RawFull };
    return json.post ? toFullPost(json.post) : null;
  } catch {
    return null;
  }
}
