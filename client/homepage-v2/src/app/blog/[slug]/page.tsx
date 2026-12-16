import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { FloatingHeader } from '@/components/ui/FloatingHeader';
import { SmoothScroll } from '@/components/ui/SmoothScroll';
import { Footer } from '@/components/sections/Footer';
import { PostStory } from '@/components/blog/PostStory';
import { LINKS } from '@/lib/animation/config';
import { fetchPost, fetchPosts } from '@/lib/blog';
import { parseFaq, prepareArticle } from '@/lib/article';

/**
 * A blog post's reading page, at /homepage-v2/blog/<slug>/ (final home: /blog/<slug>). Every
 * published post gets a page when the site is built; the words are the post's own, from the
 * public posts API (see lib/article for how its HTML is dressed).
 */
export const dynamicParams = false;

export async function generateStaticParams() {
  const posts = await fetchPosts(LINKS.site);
  return posts.map((p) => ({ slug: p.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = await fetchPost(LINKS.site, slug);
  if (!post) return {};
  const url = `${LINKS.site}/homepage-v2/blog/${slug}/`;
  return {
    title: post.metaTitle,
    description: post.metaDescription || undefined,
    alternates: { canonical: url },
    openGraph: { title: post.metaTitle, description: post.metaDescription || undefined, url, type: 'article', images: post.image ? [post.image] : undefined },
  };
}

export default async function PostPage({ params }: Props) {
  const { slug } = await params;
  const [post, all] = await Promise.all([fetchPost(LINKS.site, slug), fetchPosts(LINKS.site)]);
  if (!post) notFound();
  const article = prepareArticle(post.content);
  const faq = parseFaq(post.faq);
  const more = all.filter((p) => p.slug !== slug).slice(0, 3);
  return (
    <>
      <SmoothScroll />
      <FloatingHeader standalone />
      <main className="font-sans text-brand-ink">
        <PostStory post={{ ...post, content: '' }} article={article} faq={faq} more={more} />
      </main>
      <Footer />
    </>
  );
}
