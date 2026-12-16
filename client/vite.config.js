import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    react(),
    // match the live server for homepage-v2's exported pages: /homepage-v2/seo gets a slash added
    // (on live the page sits at /homepage-v2/seo/index.html) and /seo-v2 goes to it for now.
    // Temporary (302) redirects, so browsers don't keep them; the slash URL is then passed to
    // the Next dev server without the slash (its trailingSlash is off and would remove it again).
    {
      name: 'homepage-v2-live-urls',
      configureServer(server) {
        server.middlewares.use((req, res, next) => {
          const url = req.url || '';
          const [pathname, query = ''] = url.split(/\?(.*)/s);
          const search = query ? `?${query}` : '';
          const page = req.method === 'GET' && /text\/html/.test(req.headers.accept || '') && !req.headers.rsc;
          const redirect = (to) => {
            res.statusCode = 302;
            res.setHeader('Location', `${to}${search}`);
            res.end();
          };
          if (/^\/seo-v2\/?$/.test(pathname)) return redirect('/homepage-v2/seo/');
          const route = pathname.match(/^\/homepage-v2\/(seo|landing|meta-ads|google-ads|paid-ads|local-services-ads|giving-back|contact|blog|blog\/[a-z0-9-]+)(\/?)$/);
          if (route && !route[2] && page) return redirect(`/homepage-v2/${route[1]}/`);
          if (route && route[2]) req.url = `/homepage-v2/${route[1]}${search}`;
          next();
        });
      },
    },
  ],
  base: '/',
  server: {
    port: 5173,
    watch: { ignored: ['**/homepage-new/.next/**', '**/homepage-new/out/**', '**/homepage-v2/.next/**',
    '**/homepage-v2/out/**',] },
    proxy: {
      '^/homepage-new(?:/|\\?|$)': {
        target: 'http://127.0.0.1:3010',
        ws: true,
      },
      '^/homepage-v2(?:/|\\?|$)': {"dev:homepage-new": "npm --prefix homepage-new run dev -- --hostname 127.0.0.1 --port 3010",
        target: 'http://127.0.0.1:3011',
        ws: true,
      },
      '/api': {
        target: 'http://localhost:5001',
        changeOrigin: true,
      }
    }
  },
  build: {
    cssCodeSplit: true,
    target: 'es2015',
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom', 'react-router-dom'],
          gsap: ['gsap'],
        }
      }
    }
  },
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: './src/test/setup.js',
    pool: 'forks',
  },
  define: {
    'global': 'globalThis',
  },
  ssr: {
    noExternal: true,
  },
})
