const { Op } = require("sequelize");
const { Post, Page, Category, Setting } = require("../models");
const { loadHomepageMeta } = require('./homepageMeta');
const { normalizePublicPath: normalizePath } = require('./publicPath');

const DEFAULT_SITE_NAME = "Chooli Digital";
const DEFAULT_DESCRIPTION = "Chooli Digital Marketing";
const STATIC_ROUTES = [
  { path: "/", title: "Chooli Digital Marketing" },
  { path: "/blog", title: "Blog | Chooli Digital" },
  { path: "/seo", title: "SEO Services | Chooli Digital" },
  { path: "/paid-ads", title: "Pay Per Click Advertising | Chooli Digital" },
  { path: "/pay-per-click", title: "Pay Per Click Advertising | Chooli Digital" },
  { path: "/ppc-advertising", title: "Pay Per Click Advertising | Chooli Digital" },
  { path: "/web-dev", title: "Web Development | Chooli Digital" },
  { path: "/about-us", title: "About Us | Chooli Digital" },
  { path: "/contact", title: "Contact | Chooli Digital" },
  { path: "/giving-back", title: "Giving Back | Chooli Digital" },
];

const PPC_ALIASES = new Set(["/paid-ads", "/ppc-advertising"]);

const getSiteUrl = (req) => {
  const configuredUrl = process.env.SITE_URL || process.env.CLIENT_URL;
  if (configuredUrl) return configuredUrl.replace(/\/api\/?$/, "").replace(/\/+$/, "");
  return `${req.protocol}://${req.get("host")}`;
};

const escapeHtml = (value = "") =>
  String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

const escapeScriptJson = (value = "") =>
  String(value).replace(/</g, "\\u003c");

const stripHtml = (value = "") =>
  String(value)
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();

const sanitizeHtmlForSnapshot = (value = "") =>
  String(value)
    .replace(/<script[\s\S]*?<\/script>/gi, "")
    .replace(/<style[\s\S]*?<\/style>/gi, "")
    .replace(/\son[a-z]+\s*=\s*"[^"]*"/gi, "")
    .replace(/\son[a-z]+\s*=\s*'[^']*'/gi, "")
    .replace(/\shref\s*=\s*"javascript:[^"]*"/gi, "")
    .replace(/\shref\s*=\s*'javascript:[^']*'/gi, "");

const truncate = (value = "", maxLength = 160) => {
  const text = stripHtml(value);
  if (text.length <= maxLength) return text;
  return `${text.slice(0, maxLength - 3).trim()}...`;
};

const formatDate = (value) => {
  if (!value) return "";
  return new Date(value).toISOString().split("T")[0];
};

const parseFlexiblePageContent = (content) => {
  if (!content || typeof content !== "string") return null;
  try {
    const parsed = JSON.parse(content);
    return parsed?.layout === "flexible" ? parsed : null;
  } catch {
    return null;
  }
};

const hasText = (value) => stripHtml(value).length > 0;

const renderRichText = (value = "") => {
  if (!hasText(value)) return "";
  return sanitizeHtmlForSnapshot(value);
};

const renderLink = (href, label) => {
  if (!href || !label) return "";
  return `<p><a href="${escapeHtml(href)}">${escapeHtml(label)}</a></p>`;
};

const renderSimpleList = (items = []) => {
  const validItems = items.filter((item) => hasText(item));
  if (!validItems.length) return "";
  return `<ul>${validItems.map((item) => `<li>${renderRichText(item)}</li>`).join("")}</ul>`;
};

const absoluteUrl = (req, value = "") => {
  if (!value) return "";
  if (/^https?:\/\//i.test(value)) return value;
  const baseUrl = getSiteUrl(req);
  return `${baseUrl}${value.startsWith("/") ? "" : "/"}${value}`;
};

const buildMeta = (req, data = {}) => {
  const siteUrl = getSiteUrl(req);
  const pathname = normalizePath(data.path || req.path);
  const canonicalPath = PPC_ALIASES.has(pathname) ? "/pay-per-click" : pathname;
  const canonicalUrl = `${siteUrl}${canonicalPath}`;
  const title = data.title || DEFAULT_SITE_NAME;
  const description = data.description || DEFAULT_DESCRIPTION;
  const image = absoluteUrl(req, data.image);
  const robots = data.noindex ? "noindex, nofollow" : "index, follow";
  const schema = data.schema || {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: title,
    description,
    url: canonicalUrl,
  };

  return {
    title,
    description,
    canonicalUrl,
    image,
    robots,
    ogTitle: data.ogTitle || title,
    ogDescription: data.ogDescription || description,
    ogType: data.ogType || "website",
    schema,
    snapshotHtml: data.snapshotHtml || "",
  };
};

const findPublicPageMeta = async (req) => {
  const path = normalizePath(req.path);
  const slug = path.slice(1);

  if (path === '/thank-you') {
    return buildMeta(req, {
      path,
      title: 'Thank You | Chooli Digital',
      description: 'Thank you for scheduling a call with Chooli Digital.',
      noindex: true,
    });
  }

  if (path === '/') {
    const meta = await loadHomepageMeta();
    const settings = await Setting.findOne();
    const title = meta.metaTitle || settings?.siteTitle || DEFAULT_SITE_NAME;
    const description = meta.metaDescription || settings?.siteDescription || DEFAULT_DESCRIPTION;
    return buildMeta(req, {
      path,
      title,
      description,
      snapshotHtml: renderStaticSnapshot(path, title, description),
    });
  }

  if (path === "/blog") {
    return buildMeta(req, {
      path,
      title: "Blog | Chooli Digital",
      description: "Latest News & Marketing Tips",
      snapshotHtml: await renderBlogSnapshot(req),
    });
  }

  if (path === "/post" || path === "/page" || path === "/category") {
    return buildMeta(req);
  }

  const postMatch = path.match(/^\/(?:blog|post)\/([^/]+)$/);
  if (postMatch) {
    return getPostMeta(req, postMatch[1], path);
  }

  const pageMatch = path.match(/^\/page\/([^/]+)$/);
  if (pageMatch) {
    return getPageMeta(req, pageMatch[1], path);
  }

  const categoryMatch = path.match(/^\/category\/([^/]+)$/);
  if (categoryMatch) {
    const category = await Category.findOne({
      where: { slug: categoryMatch[1] },
      attributes: ["id", "name", "slug", "updatedAt"],
    });
    return buildMeta(req, {
      path,
      title: category ? `${category.name} | Chooli Digital` : "Category | Chooli Digital",
      description: category ? `Read Chooli Digital posts in ${category.name}.` : DEFAULT_DESCRIPTION,
      snapshotHtml: await renderCategorySnapshot(req, category),
    });
  }

  if (slug) {
    const pageMeta = await getPageMeta(req, slug, path);
    if (pageMeta.title !== DEFAULT_SITE_NAME) return pageMeta;

    const postMeta = await getPostMeta(req, slug, path);
    if (postMeta.title !== DEFAULT_SITE_NAME) return postMeta;
  }

  const staticRoute = STATIC_ROUTES.find((route) => route.path === path);
  if (staticRoute) {
    return buildMeta(req, {
      path,
      title: staticRoute.title,
      description: DEFAULT_DESCRIPTION,
      snapshotHtml: renderStaticSnapshot(path, staticRoute.title, DEFAULT_DESCRIPTION),
    });
  }

  return buildMeta(req, { path });
};

const getPostMeta = async (req, slug, path) => {
  const post = await Post.findOne({
    where: { slug, status: "published" },
    attributes: ["title", "slug", "content", "excerpt", "featuredImage", "metaTitle", "metaDescription", "noindex", "faq", "updatedAt", "createdAt"],
  });
  if (!post) return buildMeta(req);
  const canonicalPath = `/blog/${post.slug}`;
  return buildMeta(req, {
    path: canonicalPath,
    title: post.metaTitle || post.title,
    description: post.metaDescription || post.excerpt || truncate(post.content),
    image: post.featuredImage,
    noindex: post.noindex,
    ogType: "article",
    snapshotHtml: renderPostSnapshot(req, post),
    schema: {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: post.title,
      description: post.metaDescription || post.excerpt || truncate(post.content),
      image: post.featuredImage ? absoluteUrl(req, post.featuredImage) : undefined,
      datePublished: post.createdAt,
      dateModified: post.updatedAt,
      mainEntityOfPage: `${getSiteUrl(req)}${canonicalPath}`,
    },
  });
};

const getPageMeta = async (req, slug, path) => {
  const page = await Page.findOne({
    where: { slug, status: "published" },
    attributes: ["title", "slug", "content", "metaTitle", "metaDescription", "ogTitle", "ogDescription", "ogImage", "noindex", "updatedAt"],
  });
  if (!page) return buildMeta(req);
  return buildMeta(req, {
    path,
    title: page.metaTitle || page.title,
    description: page.metaDescription || truncate(page.content),
    ogTitle: page.ogTitle,
    ogDescription: page.ogDescription,
    image: page.ogImage,
    noindex: page.noindex,
    snapshotHtml: renderPageSnapshot(req, page),
  });
};

const renderFlexiblePageSnapshot = (page, flexibleData) => {
  const sections = Array.isArray(flexibleData?.sections) ? flexibleData.sections : [];
  const renderedSections = sections.map((section) => {
    const parts = [
      section.subtitle ? `<p>${escapeHtml(section.subtitle)}</p>` : "",
      hasText(section.title) ? renderRichText(section.title) : "",
      hasText(section.body) ? renderRichText(section.body) : "",
      renderSimpleList(section.listItems || []),
      renderSimpleList((section.cards || []).map((card) => [card.title, card.body].filter(Boolean).join(" "))),
      renderSimpleList((section.faqs || []).map((faq) => [faq.question, faq.answer].filter(Boolean).join(" "))),
      renderRichText(section.rawHtml),
      renderLink(section.buttonUrl, section.buttonText),
    ];
    return parts.filter(Boolean).join("");
  });

  return [
    `<main data-ssr-snapshot="page">`,
    `<h1>${escapeHtml(page.title)}</h1>`,
    ...renderedSections,
    `</main>`,
  ].join("");
};

const renderPageSnapshot = (req, page) => {
  const flexibleData = parseFlexiblePageContent(page.content);
  if (flexibleData) return renderFlexiblePageSnapshot(page, flexibleData);

  return [
    `<main data-ssr-snapshot="page">`,
    `<h1>${escapeHtml(page.title)}</h1>`,
    renderRichText(page.content),
    `</main>`,
  ].filter(Boolean).join("");
};

const renderPostSnapshot = (req, post) => {
  const image = post.featuredImage ? absoluteUrl(req, post.featuredImage) : "";
  return [
    `<main data-ssr-snapshot="post">`,
    `<article>`,
    `<h1>${escapeHtml(post.title)}</h1>`,
    post.createdAt ? `<p><time datetime="${escapeHtml(formatDate(post.createdAt))}">${escapeHtml(formatDate(post.createdAt))}</time></p>` : "",
    image ? `<img src="${escapeHtml(image)}" alt="${escapeHtml(post.title)}" />` : "",
    renderRichText(post.content),
    `</article>`,
    `</main>`,
  ].filter(Boolean).join("");
};

const renderBlogSnapshot = async (req) => {
  const posts = await Post.findAll({
    where: { status: "published" },
    attributes: ["title", "slug", "content", "excerpt", "featuredImage", "createdAt"],
    order: [["createdAt", "DESC"]],
    limit: 9,
  });

  return [
    `<main data-ssr-snapshot="blog">`,
    `<h1>Latest News & Marketing Tips</h1>`,
    `<section>`,
    ...posts.map((post) => [
      `<article>`,
      `<h2><a href="${escapeHtml(`/blog/${post.slug}`)}">${escapeHtml(post.title)}</a></h2>`,
      post.createdAt ? `<p><time datetime="${escapeHtml(formatDate(post.createdAt))}">${escapeHtml(formatDate(post.createdAt))}</time></p>` : "",
      `<p>${escapeHtml(post.excerpt || truncate(post.content))}</p>`,
      `</article>`,
    ].join("")),
    `</section>`,
    `</main>`,
  ].join("");
};

const renderCategorySnapshot = async (req, category) => {
  const posts = category ? await Post.findAll({
    where: { status: "published" },
    attributes: ["title", "slug", "content", "excerpt", "createdAt"],
    include: [{
      model: Category,
      as: "categories",
      where: { id: category.id },
      attributes: [],
      through: { attributes: [] },
    }],
    order: [["createdAt", "DESC"]],
    limit: 9,
  }) : [];

  return [
    `<main data-ssr-snapshot="category">`,
    `<h1>${escapeHtml(category ? category.name : "Category")}</h1>`,
    ...posts.map((post) => [
      `<article>`,
      `<h2><a href="${escapeHtml(`/blog/${post.slug}`)}">${escapeHtml(post.title)}</a></h2>`,
      `<p>${escapeHtml(post.excerpt || truncate(post.content))}</p>`,
      `</article>`,
    ].join("")),
    `</main>`,
  ].join("");
};

const renderStaticSnapshot = (path, title, description) => [
  `<main data-ssr-snapshot="static">`,
  `<h1>${escapeHtml(title.replace(/\s*\|\s*Chooli Digital.*/, ""))}</h1>`,
  `<p>${escapeHtml(description)}</p>`,
  `</main>`,
].join("");

const renderMetaTags = (meta) => {
  const tags = [
    `<title>${escapeHtml(meta.title)}</title>`,
    `<meta name="description" content="${escapeHtml(meta.description)}" />`,
    `<meta name="robots" content="${escapeHtml(meta.robots)}" />`,
    `<link rel="canonical" href="${escapeHtml(meta.canonicalUrl)}" />`,
    `<meta property="og:title" content="${escapeHtml(meta.ogTitle)}" />`,
    `<meta property="og:description" content="${escapeHtml(meta.ogDescription)}" />`,
    `<meta property="og:url" content="${escapeHtml(meta.canonicalUrl)}" />`,
    `<meta property="og:type" content="${escapeHtml(meta.ogType)}" />`,
    `<meta property="og:site_name" content="${DEFAULT_SITE_NAME}" />`,
    `<meta name="twitter:card" content="${meta.image ? "summary_large_image" : "summary"}" />`,
    `<meta name="twitter:title" content="${escapeHtml(meta.ogTitle)}" />`,
    `<meta name="twitter:description" content="${escapeHtml(meta.ogDescription)}" />`,
  ];

  if (meta.image) {
    tags.push(`<meta property="og:image" content="${escapeHtml(meta.image)}" />`);
    tags.push(`<meta name="twitter:image" content="${escapeHtml(meta.image)}" />`);
  }

  if (meta.schema) {
    tags.push(`<script type="application/ld+json">${escapeScriptJson(JSON.stringify(meta.schema))}</script>`);
  }

  return tags.join("\n    ");
};

const injectSeoIntoHtml = (html, meta) => {
  const seoTags = renderMetaTags(meta);
  const initialDataScript = meta.initialData || meta.ssrRendered
    ? `<script>window.__INITIAL_DATA__=${escapeScriptJson(JSON.stringify(meta.initialData || {}))};window.__SSR_RENDERED__=${meta.ssrRendered ? "true" : "false"}</script>`
    : "";
  return html
    .replace(/<title>[\s\S]*?<\/title>/i, "")
    .replace(/<meta\s+name=["']description["'][^>]*>\s*/gi, "")
    .replace(/<meta\s+name=["']robots["'][^>]*>\s*/gi, "")
    .replace(/<link\s+rel=["']canonical["'][^>]*>\s*/gi, "")
    .replace(/<meta\s+property=["']og:[^"']+["'][^>]*>\s*/gi, "")
    .replace(/<meta\s+name=["']twitter:[^"']+["'][^>]*>\s*/gi, "")
    .replace("</head>", `    ${seoTags}\n  </head>`)
    .replace("</body>", `    ${initialDataScript}\n  </body>`)
    .replace('<div id="root"></div>', `<div id="root">${meta.snapshotHtml || ""}</div>`);
};

const getSitemapEntries = async (req) => {
  const siteUrl = getSiteUrl(req);
  const [posts, pages, categories] = await Promise.all([
    Post.findAll({
      where: { status: "published", noindex: { [Op.not]: true } },
      attributes: ["slug", "updatedAt"],
    }),
    Page.findAll({
      where: { status: "published", noindex: { [Op.not]: true } },
      attributes: ["slug", "updatedAt"],
    }),
    Category.findAll({ attributes: ["slug", "updatedAt"] }),
  ]);

  return [
    ...STATIC_ROUTES.map((route) => ({ loc: `${siteUrl}${route.path === "/" ? "" : route.path}` })),
    ...posts.map((post) => ({ loc: `${siteUrl}/blog/${post.slug}`, lastmod: post.updatedAt })),
    ...pages.map((page) => ({ loc: `${siteUrl}/${page.slug}`, lastmod: page.updatedAt })),
    ...categories.map((category) => ({ loc: `${siteUrl}/category/${category.slug}`, lastmod: category.updatedAt })),
  ];
};

module.exports = {
  buildMeta,
  escapeHtml,
  findPublicPageMeta,
  getSitemapEntries,
  injectSeoIntoHtml,
};
