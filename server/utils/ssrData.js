const { isFlexiblePageContent } = require('./flexiblePage');
const { loadHomepageMeta } = require('./homepageMeta');
const {
  AboutPageSection,
  AboutPageSectionField,
  Category,
  ContactPageSection,
  ContactPageSectionField,
  GivingBackPageSection,
  GivingBackPageSectionField,
  HomepageSection,
  HomepageSectionField,
  MainServicePageSection,
  MainServicePageSectionField,
  Page,
  Post,
  SubServicePageSection,
  SubServicePageSectionField,
  Setting,
  SocialLink,
  Tag,
  User,
  Comment,
} = require("../models");

const toJson = (value) => {
  if (!value) return value;
  if (Array.isArray(value)) return value.map(toJson);
  if (typeof value.toJSON === "function") return value.toJSON();
  return value;
};

const normalizeFaqs = (faq) => {
  let parsedFaq = faq;

  while (typeof parsedFaq === "string") {
    try {
      parsedFaq = JSON.parse(parsedFaq);
    } catch {
      return [];
    }
  }

  if (Array.isArray(parsedFaq)) return parsedFaq;
  if (!parsedFaq || typeof parsedFaq !== "object") return [];
  if (Array.isArray(parsedFaq.faqs)) return parsedFaq.faqs;
  if (Array.isArray(parsedFaq.items)) return parsedFaq.items;
  if (parsedFaq.question || parsedFaq.answer) return [parsedFaq];
  return [];
};

const normalizePath = (path = "/") => {
  const pathname = path.split("?")[0].split("#")[0] || "/";
  if (pathname.length > 1) return pathname.replace(/\/+$/, "");
  return "/";
};

const loadSections = (SectionModel, FieldModel, where = { is_active: true }) =>
  SectionModel.findAll({
    where,
    include: [{ model: FieldModel, as: "fields" }],
    order: [
      ["sort_order", "ASC"],
      [{ model: FieldModel, as: "fields" }, "id", "ASC"],
    ],
  });

const loadLayoutData = async () => {
  const [pages, settings, socialLinks, homepageData, homepageMeta] = await Promise.all([
    Page.findAll({
      where: { status: "published" },
      attributes: ["id", "title", "slug", "menuLocation", "parentId", "template", "priority"],
      order: [
        ["priority", "ASC"],
        ["createdAt", "DESC"],
      ],
    }),
    Setting.findOne(),
    SocialLink.findAll({ order: [["sort_order", "ASC"]] }).catch(() => []),
    loadSections(HomepageSection, HomepageSectionField).catch(() => []),
    loadHomepageMeta(),
  ]);

  const allPages = toJson(pages) || [];
  const headerPages = allPages.filter((page) => page.menuLocation === "header");
  const parentIds = new Set(
    headerPages
      .filter((page) => !page.parentId)
      .flatMap((page) => (headerPages.some((child) => child.parentId === page.id) ? [page.id] : [])),
  );

  return {
    headerPages,
    footerPages: headerPages.filter((page) => !page.parentId && !parentIds.has(page.id)),
    settings: toJson(settings) || null,
    socialLinks: toJson(socialLinks) || [],
    homepageData: toJson(homepageData) || [],
    homepageMeta,
  };
};

const loadPost = async (slug) => {
  const post = await Post.findOne({
    where: { slug, status: "published" },
    include: [
      { model: User, as: "author", attributes: ["id", "name", "email"] },
      { model: Category, as: "categories", attributes: ["id", "name", "slug"], through: { attributes: [] } },
      { model: Tag, as: "tags", attributes: ["id", "name", "slug"], through: { attributes: [] } },
      {
        model: Comment,
        as: "comments",
        where: { status: "approved" },
        required: false,
        include: [{ model: User, as: "author", attributes: ["id", "name"] }],
      },
    ],
  });

  if (!post) return null;
  const postData = toJson(post);
  return { ...postData, faq: normalizeFaqs(postData.faq) };
};

const loadPage = (slug) =>
  Page.findOne({
    where: { slug, status: "published" },
    include: [
      { model: Page, as: "parent", attributes: ["id", "title", "slug", "template"], required: false },
      {
        model: Page,
        as: "children",
        where: { status: "published" },
        attributes: ["id", "title", "slug", "template", "content", "priority"],
        required: false,
      },
    ],
  });

const loadBlog = async () => {
  const { count, rows } = await Post.findAndCountAll({
    where: { status: "published" },
    limit: 9,
    offset: 0,
    include: [
      { model: User, as: "author", attributes: ["id", "name", "email"] },
      { model: Category, as: "categories", attributes: ["id", "name", "slug"], through: { attributes: [] } },
      { model: Tag, as: "tags", attributes: ["id", "name", "slug"], through: { attributes: [] } },
    ],
    order: [["createdAt", "DESC"]],
  });

  return {
    type: "blog",
    posts: toJson(rows) || [],
    currentPage: 1,
    totalPages: Math.ceil(count / 9),
  };
};

const loadCategory = async (slug) => {
  const category = await Category.findOne({
    where: { slug },
    attributes: ["id", "name", "slug"],
  });

  if (!category) return null;

  const { count, rows } = await Post.findAndCountAll({
    where: { status: "published" },
    limit: 10,
    offset: 0,
    include: [
      {
        model: Category,
        as: "categories",
        where: { id: category.id },
        attributes: ["id", "name", "slug"],
        through: { attributes: [] },
      },
      { model: User, as: "author", attributes: ["id", "name", "email"] },
      { model: Tag, as: "tags", attributes: ["id", "name", "slug"], through: { attributes: [] } },
    ],
    order: [["createdAt", "DESC"]],
  });

  return {
    type: "category",
    category: toJson(category),
    posts: toJson(rows) || [],
    currentPage: 1,
    totalPages: Math.ceil(count / 10),
  };
};

const loadRouteData = async (path) => {
  const pathname = normalizePath(path);
  const slug = pathname.slice(1);

  if (pathname === "/") {
    const posts = await Post.findAll({
      where: { status: "published" },
      limit: 10,
      order: [["createdAt", "DESC"]],
    });
    return { type: "home", posts: toJson(posts) || [] };
  }

  if (pathname === "/blog") return loadBlog();

  const categoryMatch = pathname.match(/^\/category\/([^/]+)$/);
  if (categoryMatch) return loadCategory(categoryMatch[1]);

  const postMatch = pathname.match(/^\/(?:blog|post)\/([^/]+)$/);
  if (postMatch) {
    const post = await loadPost(postMatch[1]);
    return post ? { type: "post", slug: postMatch[1], post: toJson(post) } : null;
  }

  const pageMatch = pathname.match(/^\/page\/([^/]+)$/);
  if (pageMatch) {
    const page = await loadPage(pageMatch[1]);
    return page ? { type: "page", slug: pageMatch[1], page: toJson(page) } : null;
  }

  if (pathname === "/about-us") {
    const aboutData = await loadSections(AboutPageSection, AboutPageSectionField).catch(() => []);
    return { type: "about", aboutData: toJson(aboutData) || [] };
  }

  if (pathname === "/seo") {
    const page = await loadPage(slug);
    if (page && isFlexiblePageContent(page.content)) {
      return { type: "page", slug, page: toJson(page) };
    }

    const servicesData = await loadSections(MainServicePageSection, MainServicePageSectionField).catch(() => []);
    return {
      type: "services",
      slug,
      servicesData: toJson(servicesData) || [],
      metaData: { meta_title: "SEO Services | Chooli Digital Marketing", meta_description: "Expert SEO services to boost your business" },
    };
  }

  if (pathname === "/paid-ads" || pathname === "/pay-per-click" || pathname === "/ppc-advertising") {
    const pageData = await loadSections(SubServicePageSection, SubServicePageSectionField, {
      page_slug: "pay-per-click",
      is_active: true,
    }).catch(() => []);
    return { type: "ppc", pageData: toJson(pageData) || [] };
  }

  if (pathname === "/contact") {
    const contactPageData = await loadSections(ContactPageSection, ContactPageSectionField).catch(() => []);
    return { type: "contact", contactPageData: toJson(contactPageData) || [] };
  }

  if (pathname === "/giving-back") {
    const pageData = await loadSections(GivingBackPageSection, GivingBackPageSectionField).catch(() => []);
    return { type: "giving-back", pageData: toJson(pageData) || [] };
  }

  if (pathname === "/web-dev") {
    // The public Web Development page is stored with the other sub-service
    // pages under the `web-development` slug. Keep SSR in sync with the API
    // endpoint used by ServiceDetail so navigation does not hydrate with an
    // empty, legacy payload.
    const [apiData, page] = await Promise.all([
      loadSections(SubServicePageSection, SubServicePageSectionField, {
        page_slug: "web-development",
        is_active: true,
      }).catch(() => []),
      Page.findOne({
        where: { slug: "web-development" },
        attributes: ["metaTitle", "metaDescription"],
        raw: true,
      }).catch(() => null),
    ]);

    return {
      type: "web-dev",
      apiData: toJson(apiData) || [],
      metaData: {
        meta_title: page?.metaTitle || "",
        meta_description: page?.metaDescription || "",
      },
    };
  }

  if (slug && !pathname.startsWith("/admin")) {
    const post = await loadPost(slug);
    if (post) return { type: "post", slug, post: toJson(post) };

    const page = await loadPage(slug);
    if (page) {
      const builtInSlugs = ['web-dev', 'seo', 'paid-ads', 'pay-per-click', 'ppc-advertising', 'about-us', 'contact', 'giving-back'];
      if (slug.includes('/') && builtInSlugs.includes(page.slug.split('/').at(-1)) && !isFlexiblePageContent(page.content)) {
        const route = await loadRouteData(`/${page.slug.split('/').at(-1)}`);
        return { ...route, pathname, page: toJson(page) };
      }
      return { type: "page", slug, page: toJson(page) };
    }
  }

  return null;
};

const loadSsrData = async (path) => ({
  layout: await loadLayoutData(),
  route: await loadRouteData(path),
});

module.exports = { loadSsrData };
