import type { Metadata } from 'next';
import { FloatingHeader } from '@/components/ui/FloatingHeader';
import { SmoothScroll } from '@/components/ui/SmoothScroll';
import { Footer } from '@/components/sections/Footer';
import { BlogStory } from '@/components/blog/BlogStory';
import { LINKS } from '@/lib/animation/config';
import { fetchPosts } from '@/lib/blog';

/**
 * The blog, at /homepage-v2/blog/ (copy-export.mjs puts it in the blog/ folder); its final home
 * is /blog. Gus on the summit in daylight presents the newest post, and the rest follow as a
 * magazine (see components/blog). Copy: the live page's heading and labels, word for word; the
 * posts come from the site's public posts API, read when the page is built.
 */
const URL = `${LINKS.site}/homepage-v2/blog/`;
const TITLE = 'Blog - Chooli Digital Marketing';
const DESCRIPTION = 'Latest News & Marketing Tips';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: URL },
  openGraph: { title: TITLE, description: DESCRIPTION, url: URL, images: ['/homepage-v2/images/blog-poster.webp'] },
};

export default async function BlogPage() {
  const posts = await fetchPosts(LINKS.site);
  return (
    <>
      <SmoothScroll />
      <FloatingHeader standalone />
      <main className="font-sans text-brand-ink">
        <BlogStory initial={posts} />
      </main>
      <Footer />
    </>
  );
}
