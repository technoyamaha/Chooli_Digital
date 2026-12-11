import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    react(),
    // the v2 SEO page has one public address, /seo-v2: send the old /homepage-v2/seo there
    // (runs before the proxy, which serves /seo-v2 from homepage-v2's /seo route)
    {
      name: 'seo-v2-redirect',
      configureServer(server) {
        server.middlewares.use((req, res, next) => {
          const m = req.url && req.url.match(/^\/homepage-v2\/seo(?:\.html)?\/?(\?.*)?$/);
          if (!m) return next();
          res.statusCode = 301;
          res.setHeader('Location', `/seo-v2${m[1] || ''}`);
          res.end();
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
      // the v2 SEO page lives at /seo-v2 (built from homepage-v2's /seo route)
      '^/seo-v2/?(?:\\?|$)': {
        target: 'http://127.0.0.1:3011',
        rewrite: (path) => path.replace(/^\/seo-v2\/?/, '/homepage-v2/seo'),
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
