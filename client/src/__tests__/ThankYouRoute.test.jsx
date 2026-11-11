import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom/server';
import { expect, it, vi } from 'vitest';
import App from '../App';

vi.mock('../pages/public', () => Object.fromEntries([
  'Home', 'BlogList', 'SinglePost', 'SinglePage', 'CategoryPosts', 'Services',
  'ServiceDetail', 'About', 'Contact', 'PPCPage', 'GivingBack',
].map((name) => [name, () => null])));
vi.mock('../layouts/PublicLayout', () => ({
  default: () => { throw new Error('The thank-you route must not use the public layout'); },
}));
vi.mock('../context/AuthContext', () => ({
  AuthProvider: ({ children }) => children,
  useAuth: () => ({ user: null }),
}));

it('renders /thank-you independently of the public header and footer layout', () => {
  const html = renderToString(<App router={StaticRouter} location="/thank-you" />);
  expect(html).toContain('<h1>Thank you!</h1>');
  expect(html).toContain('Your call has been scheduled.');
});
