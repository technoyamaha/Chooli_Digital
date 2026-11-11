import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom/server';
import { expect, it, vi } from 'vitest';
import App from '../App';

vi.mock('../pages/public', () => Object.fromEntries([
  'Home', 'BlogList', 'SinglePost', 'SinglePage', 'CategoryPosts', 'Services',
  'ServiceDetail', 'About', 'Contact', 'PPCPage', 'GivingBack',
].map((name) => [name, () => null])));
vi.mock('../layouts/PublicLayout', async () => {
  const { Outlet } = await import('react-router-dom');
  return { default: () => <><header>Site header</header><main><Outlet /></main><footer>Site footer</footer></> };
});
vi.mock('../context/AuthContext', () => ({
  AuthProvider: ({ children }) => children,
  useAuth: () => ({ user: null }),
}));

it('renders /thank-you inside the shared public layout', () => {
  const html = renderToString(<App router={StaticRouter} location="/thank-you" />);
  expect(html).toContain('<header>Site header</header>');
  expect(html).toContain('<footer>Site footer</footer>');
  expect(html).toContain('<h1 id="thank-you-title">Thank you!</h1>');
  expect(html).toContain('Your call has been scheduled.');
});
