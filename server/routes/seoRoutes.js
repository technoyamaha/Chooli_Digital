const express = require("express");
const { escapeHtml, getSitemapEntries } = require("../utils/seo");

const router = express.Router();

router.get("/robots.txt", (req, res) => {
  const siteUrl = (process.env.SITE_URL || process.env.CLIENT_URL || `${req.protocol}://${req.get("host")}`)
    .replace(/\/api\/?$/, "")
    .replace(/\/+$/, "");
  res.type("text/plain").send([
    "User-agent: *",
    "Allow: /",
    "Disallow: /admin",
    "Disallow: /login",
    "Disallow: /register",
    `Sitemap: ${siteUrl}/sitemap.xml`,
    "",
  ].join("\n"));
});

router.get("/sitemap.xml", async (req, res, next) => {
  try {
    const entries = await getSitemapEntries(req);
    const urls = entries.map((entry) => {
      const lastmod = entry.lastmod ? `\n    <lastmod>${new Date(entry.lastmod).toISOString()}</lastmod>` : "";
      return `  <url>\n    <loc>${escapeHtml(entry.loc)}</loc>${lastmod}\n  </url>`;
    });

    res.type("application/xml").send([
      '<?xml version="1.0" encoding="UTF-8"?>',
      '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
      ...urls,
      '</urlset>',
      '',
    ].join("\n"));
  } catch (error) {
    next(error);
  }
});

module.exports = router;
