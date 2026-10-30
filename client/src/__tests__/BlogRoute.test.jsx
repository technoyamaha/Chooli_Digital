import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom/server';
import { MemoryRouter } from 'react-router-dom';
import { render, screen } from '@testing-library/react';
import { expect, it, vi } from 'vitest';
import App from '../App';
import BlogCard from '../components/home/BlogCard';
import BlogList from '../pages/public/BlogList';
import { InitialDataProvider } from '../context/InitialDataContext';

vi.mock('../pages/public', async () => ({
  SinglePost: (await import('../pages/public/SinglePost')).default,
  ...Object.fromEntries(['Home', 'BlogList', 'SinglePage', 'CategoryPosts', 'Services',
    'ServiceDetail', 'About', 'Contact', 'PPCPage', 'GivingBack'].map((name) => [name, () => null])),
}));
vi.mock('../layouts/PublicLayout', async () => {
  const { Outlet } = await import('react-router-dom');
  return { default: () => <Outlet context={{}} /> };
});
vi.mock('../context/AuthContext', () => ({
  AuthProvider: ({ children }) => children,
  useAuth: () => ({ user: null }),
}));

const post = {
  id: 1, slug: 'marketing-tips', title: 'Marketing Tips', content: '<p>Article content</p>',
  featuredImage: '/images/test.jpg', createdAt: '2026-01-01', readTime: '4 Minutes',
};

it('renders an individual blog post at /blog/:slug using server data', () => {
  const html = renderToString(<App router={StaticRouter} location="/blog/marketing-tips"
    initialData={{ route: { type: 'post', slug: post.slug, post } }} />);
  expect(html).toContain('<h2>Marketing Tips</h2>');
  expect(html).toContain('<p>Article content</p>');
  expect(html).not.toContain('Page not found');
});

it('links homepage blog cards to /blog/:slug', () => {
  render(<MemoryRouter><BlogCard post={post} /></MemoryRouter>);
  const links = screen.getAllByRole('link');
  expect(links).toHaveLength(2);
  links.forEach((link) => expect(link).toHaveAttribute('href', '/blog/marketing-tips'));
});

it('links every featured and side post on /blog to /blog/:slug', () => {
  const posts = Array.from({ length: 6 }, (_, index) => ({
    ...post, id: index + 1, slug: `post-${index + 1}`, title: `Post ${index + 1}`,
  }));
  render(<InitialDataProvider data={{ route: { type: 'blog', posts, currentPage: 1, totalPages: 1 } }}>
    <MemoryRouter><BlogList /></MemoryRouter>
  </InitialDataProvider>);
  const links = screen.getAllByRole('link');
  expect(links).toHaveLength(12);
  posts.forEach(({ slug }) => {
    expect(links.filter((link) => link.getAttribute('href') === `/blog/${slug}`)).toHaveLength(2);
  });
});
