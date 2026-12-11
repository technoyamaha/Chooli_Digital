const express = require('express');
const cors = require('cors');
const path = require('path');
const fs = require('fs/promises');
const authRoutes = require('./routes/authRoutes');
const postRoutes = require('./routes/postRoutes');
const pageRoutes = require('./routes/pageRoutes');
const categoryRoutes = require('./routes/categoryRoutes');
const tagRoutes = require('./routes/tagRoutes');
const commentRoutes = require('./routes/commentRoutes');
const userRoutes = require('./routes/userRoutes');
const mediaRoutes = require('./routes/mediaRoutes');
const settingRoutes = require('./routes/settingRoutes');
// sourav
const socialRoutes = require('./routes/socialRoutes');
const dashboardRoutes = require('./routes/dashboardRoutes');
const publicRoutes = require('./routes/publicRoutes');
const servicesPageRoutes = require("./routes/mainServicePageRoutes");
const aboutPageRoutes = require("./routes/aboutPageRoutes");
const contactRoutes = require("./routes/contactRoutes");
// sourav
const homepageRoutes = require("./routes/homepageRoutes");
const uploadRoutes = require("./routes/uploadRoutes");

const contactPageRoutes = require("./routes/contactPageRoutes");

// 09-03-2026
const servicePageRoutes = require("./routes/subServicePageRoutes");
const givingBackPageRoutes = require("./routes/givingBackPageRoutes");
const seoRoutes = require("./routes/seoRoutes");
const { findPublicPageMeta, injectSeoIntoHtml } = require("./utils/seo");
const { loadSsrData } = require("./utils/ssrData");
const { normalizePublicPath } = require('./utils/publicPath');

const { verifyToken } = require('./middleware/authMiddleware');
const errorHandler = require('./middleware/errorHandler');

const app = express();

// Middleware
app.use(cors({
  origin: [
    process.env.CLIENT_URL || 'http://localhost:5173',
    'http://localhost:5173',
    'http://127.0.0.1:5173'
  ],
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));
app.use('/api/calendly', require('./routes/calendlyRoutes'));
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Serve uploaded files statically
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/public', publicRoutes);
app.use('/api/posts', postRoutes);
app.use('/api/pages', pageRoutes);
app.use('/api/categories', categoryRoutes);
app.use('/api/tags', tagRoutes);
app.use('/api/comments', commentRoutes);
app.use('/api/users', userRoutes);
app.use('/api/media', mediaRoutes);
app.use('/api/settings', settingRoutes);
app.use('/api/dashboard', dashboardRoutes);

// sourav
app.use('/api/homepage', homepageRoutes);
app.use('/api/upload', uploadRoutes);
app.use('/api/social-links', socialRoutes);
app.use("/api/services-page", servicesPageRoutes);
app.use("/api/contact", contactRoutes);
app.use('/api/forms', require('./routes/dynamicFormRoutes'));
app.use("/api/about-page", aboutPageRoutes);
app.use("/api/services", servicePageRoutes);
app.use("/api/contact-page", contactPageRoutes);
app.use("/api/giving-back-page", givingBackPageRoutes);

app.use('/', seoRoutes);


// Health check route
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'Server is running' });
});

// Test protected route
app.get('/api/protected', verifyToken, (req, res) => {
  res.json({
    success: true,
    message: 'Access granted',
    user: req.user
  });
});

const clientDistPath = process.env.CLIENT_BUILD_PATH
  ? path.resolve(process.env.CLIENT_BUILD_PATH)
  : path.resolve(__dirname, '../client/dist');
const liveRootPath = path.resolve(__dirname, '..');
const clientIndexPath = path.join(clientDistPath, 'index.html');
const ssrEntryPath = path.join(clientDistPath, 'server/entry-server.js');
const liveRootIndexPath = path.join(liveRootPath, 'index.html');
const liveRootSsrEntryPath = path.join(liveRootPath, 'server/entry-server.js');

// v2 SEO page (exported from homepage-v2's /seo route by copy-export.mjs). /seo-v2 is its only
// address, so the old /homepage-v2/seo path redirects there.
app.get(/^\/homepage-v2\/seo(?:\.html)?\/?$/, (req, res) => {
  const query = req.originalUrl.includes('?') ? req.originalUrl.slice(req.originalUrl.indexOf('?')) : '';
  res.redirect(301, `/seo-v2${query}`);
});
app.use('/homepage-new', express.static(path.join(clientDistPath, 'homepage-new'), { redirect: false }));
app.use('/homepage-new', express.static(path.join(liveRootPath, 'homepage-new'), { redirect: false }));
app.use(
  '/homepage-v2',
  express.static(path.join(clientDistPath, 'homepage-v2'), {
    redirect: false,
  })
);

app.use(
  '/homepage-v2',
  express.static(path.join(liveRootPath, 'homepage-v2'), {
    redirect: false,
  })
);
// v2 SEO page (see the /homepage-v2/seo redirect above)
app.use('/seo-v2', express.static(path.join(clientDistPath, 'seo-v2'), { redirect: false }));
app.use('/seo-v2', express.static(path.join(liveRootPath, 'seo-v2'), { redirect: false }));
app.use(express.static(clientDistPath, { index: false }));
['assets', 'css', 'fonts', 'images', 'js'].forEach((assetDir) => {
  app.use(`/${assetDir}`, express.static(path.join(liveRootPath, assetDir), { index: false }));
});

app.get('*', async (req, res, next) => {
  if (req.path.startsWith('/api/')) {
    return next();
  }

  try {
    let indexHtml;
    try {
      indexHtml = await fs.readFile(clientIndexPath, 'utf8');
    } catch (error) {
      if (error.code !== 'ENOENT') throw error;
      indexHtml = await fs.readFile(liveRootIndexPath, 'utf8');
    }
    const meta = await findPublicPageMeta(req);
    let appHtml = meta.snapshotHtml || '';
    let initialData = {};
    let ssrRendered = false;

    try {
      let activeSsrEntryPath = ssrEntryPath;
      try {
        await fs.access(activeSsrEntryPath);
      } catch (error) {
        if (error.code !== 'ENOENT') throw error;
        activeSsrEntryPath = liveRootSsrEntryPath;
        await fs.access(activeSsrEntryPath);
      }
      initialData = await loadSsrData(req.path);
      const ssrModule = await import(`file://${activeSsrEntryPath}`);
      appHtml = ssrModule.render({
        url: normalizePublicPath(req.path) === '/' ? '/' : req.originalUrl,
        initialData,
      });
      ssrRendered = true;
    } catch (error) {
      if (error.code !== 'ENOENT') {
        console.error('SSR render failed, using SEO snapshot fallback:', error);
      }
    }

    res.type('html').send(injectSeoIntoHtml(indexHtml, {
      ...meta,
      snapshotHtml: appHtml,
      initialData,
      ssrRendered,
    }));
  } catch (error) {
    if (error.code === 'ENOENT') return next();
    next(error);
  }
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    error: 'Not Found',
    message: 'The requested resource was not found'
  });
});

// Global error handler
app.use(errorHandler);

module.exports = app;
