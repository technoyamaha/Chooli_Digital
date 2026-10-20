const { Page, Post } = require("../models");
const slugify = require("../utils/slugify");
const { isRequired } = require("../utils/validators");
const { Op } = require("sequelize");
const { isFlexiblePageContent } = require("../utils/flexiblePage");

const ALLOWED_TEMPLATES = ["normal", "service"];
const ALLOWED_PAGE_TYPES = ["none", "parent", "child"];
const EMBEDDED_IMAGE_REGEX = /data:image\/[a-zA-Z0-9.+-]+;base64,/;

// Helper
const normalizePagePriorities = async (transaction) => {
  const pages = await Page.findAll({
    order: [
      ["priority", "ASC"],
      ["createdAt", "ASC"],
      ["id", "ASC"],
    ],
    transaction,
  });

  for (let i = 0; i < pages.length; i++) {
    await pages[i].update({ priority: i + 1 }, { transaction });
  }
};

// END OF Helper

const getAllPages = async (req, res, next) => {
  try {
    const { status, template, pageType, slug } = req.query;

    const where = {};
    if (status) where.status = status;
    if (template) where.template = template;
    if (pageType) where.pageType = pageType;
    if (slug) where.slug = slug;

    const pages = await Page.findAll({
      where,
      attributes: [
        "id",
        "title",
        "slug",
        "status",
        "menuLocation",
        "template",
        "parentId",
        "priority",
      ],
      order: [
        ["priority", "ASC"],
        ["createdAt", "DESC"],
      ],
    });

    res.json({
      success: true,
      pages,
      totalCount: pages.length,
    });
  } catch (error) {
    next(error);
  }
};

const getPageById = async (req, res, next) => {
  try {
    const { id } = req.params;

    const page = await Page.findByPk(id, {
      include: [
        {
          model: Page,
          as: "parent",
          attributes: ["id", "title", "slug", "template"],
          required: false,
        },
        {
          model: Page,
          as: "children",
          attributes: ["id", "title", "slug", "template", "status"],
          required: false,
        },
      ],
    });

    if (!page) {
      return res.status(404).json({
        error: "Not Found",
        message: "Page not found",
      });
    }

    res.json({
      success: true,
      page,
    });
  } catch (error) {
    next(error);
  }
};

const getPageBySlug = async (req, res, next) => {
  try {
    const { slug } = req.params;

    const page = await Page.findOne({
      where: {
        slug,
        status: "published",
      },
      include: [
        {
          model: Page,
          as: "parent",
          attributes: ["id", "title", "slug", "template"],
          required: false,
        },
        {
          model: Page,
          as: "children",
          where: { status: "published" },
          attributes: [
            "id",
            "title",
            "slug",
            "template",
            "content",
            "priority",
          ],
          required: false,
        },
      ],
    });

    if (!page) {
      return res.status(404).json({
        error: "Not Found",
        message: "Page not found",
      });
    }

    res.json({
      success: true,
      page,
    });
  } catch (error) {
    next(error);
  }
};

const createPage = async (req, res, next) => {
  try {
    let {
      title,
      slug,
      content,
      status = "draft",
      noindex = false,
      menuLocation = "none",
      template = "normal",
      pageType = "none",
      parentId = null,
      metaTitle,
      metaDescription,
      ogTitle,
      ogDescription,
      ogImage,
      primaryKeyword,
      secondaryKeywords,
      faq,
    } = req.body;

    // Normalize pageType from frontend
    if (pageType) {
      pageType = pageType.toLowerCase();
    }

    if (!isRequired(title)) {
      return res.status(400).json({
        error: "Validation Error",
        message: "Title is required",
      });
    }

    if (!ALLOWED_TEMPLATES.includes(template)) {
      return res.status(400).json({
        error: "Validation Error",
        message: "Invalid template selected",
      });
    }

    if (!ALLOWED_PAGE_TYPES.includes(pageType)) {
      return res.status(400).json({
        error: "Validation Error",
        message: "Invalid page type selected",
      });
    }

    if (
      template === "normal" &&
      !["parent", "child", "none"].includes(pageType)
    ) {
      return res.status(400).json({
        error: "Validation Error",
        message: "Invalid page type for normal page",
      });
    }

    if (!["none", "parent", "child"].includes(pageType)) {
      return res.status(400).json({
        error: "Validation Error",
        message: "Invalid page type selected",
      });
    }

    if (template === "service" && pageType === "none") {
      return res.status(400).json({
        error: "Validation Error",
        message: "Service pages must have page type as parent or child",
      });
    }

    if (template === "service" && pageType === "parent" && parentId) {
      return res.status(400).json({
        error: "Validation Error",
        message: "Parent service pages cannot have a parent parentId",
      });
    }

    const finalSlug = slug || slugify(title);

    const existingPage = await Page.findOne({ where: { slug: finalSlug } });

    if (existingPage) {
      return res.status(400).json({
        error: "Validation Error",
        message: "A page with this slug already exists",
      });
    }

    const existingPost = await Post.findOne({ where: { slug: finalSlug } });
    if (existingPost) {
      return res.status(400).json({
        error: "Validation Error",
        message: "This slug is already used by a post",
      });
    }

    // Resolve parentId (slug or id)
    let resolvedParentId = null;

    if (parentId) {
      let parentPage;

      // If numeric → treat as ID
      if (!isNaN(parentId)) {
        parentPage = await Page.findByPk(parentId);
      } else {
        // Otherwise treat as slug
        parentPage = await Page.findOne({ where: { slug: parentId } });
      }

      // OLD==========================
      // if (!parentPage) {
      //   return res.status(400).json({
      //     error: "Validation Error",
      //     message: "Selected parent service page does not exist",
      //   });
      // }
      // NEW=====================
      if (!parentPage) {
        return res.status(400).json({
          error: "Validation Error",
          message: "Selected parent page does not exist",
        });
      }
      resolvedParentId = parentPage.id;
    }

    const maxPriority = (await Page.max("priority")) || 0;

    const page = await Page.create({
      title,
      slug: finalSlug,
      content,
      status,
      noindex: Boolean(noindex),
      menuLocation,
      template,
      pageType,
      parentId: resolvedParentId,
      priority: maxPriority + 1,
      metaTitle,
      metaDescription,
      ogTitle,
      ogDescription,
      ogImage,
      primaryKeyword,
      secondaryKeywords,
      faq: faq ? JSON.stringify(faq) : null,
    });

    const createdPage = await Page.findByPk(page.id, {
      include: [
        {
          model: Page,
          as: "parent",
          attributes: ["id", "title", "slug", "template"],
          required: false,
        },
      ],
    });

    res.status(201).json({
      success: true,
      page: createdPage,
    });
  } catch (error) {
    next(error);
  }
};

const duplicatePage = async (req, res, next) => {
  try {
    const source = await Page.findByPk(req.params.id);
    if (!source) {
      return res.status(404).json({ error: "Not Found", message: "Page not found" });
    }
    if (!isFlexiblePageContent(source.content)) {
      return res.status(400).json({
        error: "Validation Error",
        message: "Only flexible pages can be duplicated",
      });
    }

    // Read raw values so custom setters (especially FAQ serialization) do not
    // change the stored content while copying it.
    const { id, createdAt, updatedAt, ...data } = source.get({ plain: true, raw: true });
    const priority = ((await Page.max("priority")) || 0) + 1;
    for (let copyNumber = 1; ; copyNumber++) {
      const suffix = copyNumber === 1 ? "-copy" : `-copy-${copyNumber}`;
      const slug = `${source.slug.slice(0, 255 - suffix.length)}${suffix}`;
      const [existingPage, existingPost] = await Promise.all([
        Page.findOne({ where: { slug } }),
        Post.findOne({ where: { slug } }),
      ]);
      if (existingPage || existingPost) continue;

      try {
        const page = Page.build({ ...data, slug, priority }, { raw: true });
        await page.save();
        return res.status(201).json({ success: true, page });
      } catch (error) {
        // A simultaneous duplicate request may have claimed this slug.
        if (error.name !== "SequelizeUniqueConstraintError") throw error;
      }
    }
  } catch (error) {
    next(error);
  }
};

const updatePage = async (req, res, next) => {
  const { id } = req.params;

  try {
    const {
      title,
      slug,
      content,
      status,
      noindex,
      menuLocation,
      template,
      pageType,
      parentId,
      priority,
      metaTitle,
      metaDescription,
      ogTitle,
      ogDescription,
      ogImage,
      primaryKeyword,
      secondaryKeywords,
      faq,
    } = req.body;

    const page = await Page.findByPk(id);

    if (!page) {
      return res.status(404).json({
        error: "Not Found",
        message: "Page not found",
      });
    }

    if (title !== undefined && !isRequired(title)) {
      return res.status(400).json({
        error: "Validation Error",
        message: "Title cannot be empty",
      });
    }

    if (slug && slug !== page.slug) {
      const existingPage = await Page.findOne({
        where: {
          slug,
          id: { [Op.ne]: id },
        },
      });

      if (existingPage) {
        return res.status(400).json({
          error: "Validation Error",
          message: "A page with this slug already exists",
        });
      }

      const existingPost = await Post.findOne({ where: { slug } });
      if (existingPost) {
        return res.status(400).json({
          error: "Validation Error",
          message: "This slug is already used by a post",
        });
      }
    }

    if (template !== undefined && !ALLOWED_TEMPLATES.includes(template)) {
      return res.status(400).json({
        error: "Validation Error",
        message: "Invalid template selected",
      });
    }

    if (pageType !== undefined && !ALLOWED_PAGE_TYPES.includes(pageType)) {
      return res.status(400).json({
        error: "Validation Error",
        message: "Invalid page type selected",
      });
    }

    if (
      priority !== undefined &&
      (!Number.isInteger(Number(priority)) || Number(priority) < 1)
    ) {
      return res.status(400).json({
        error: "Validation Error",
        message: "Priority must be a positive number",
      });
    }

    // const finalTemplate = template !== undefined ? template : page.template;
    const finalPageType = pageType !== undefined ? pageType : page.pageType;
    const finalparentId = parentId !== undefined ? parentId : page.parentId;

    // if (finalTemplate === "normal" && finalPageType !== "none") {
    //   return res.status(400).json({
    //     error: "Validation Error",
    //     message: "Normal pages must have page type as none",
    //   });
    // }

    // if (finalTemplate === "service" && finalPageType === "none") {
    //   return res.status(400).json({
    //     error: "Validation Error",
    //     message: "Service pages must have page type as parent or child",
    //   });
    // }

    if (
      // finalTemplate === "service" &&
      finalPageType === "parent" &&
      finalparentId
    ) {
      return res.status(400).json({
        error: "Validation Error",
        message: "Parent service pages cannot have a parent parentId",
      });
    }

    // if (
    //   finalTemplate === "service" &&
    //   finalPageType === "child" &&
    //   !finalparentId
    // ) {
    //   return res.status(400).json({
    //     error: "Validation Error",
    //     message: "Child service pages must have a parentId",
    //   });
    // }

    if (finalparentId) {
      if (parseInt(finalparentId) === parseInt(id)) {
        return res.status(400).json({
          error: "Validation Error",
          message: "A page cannot be its own parent",
        });
      }

      const parentPage = await Page.findByPk(finalparentId);

      if (!parentPage) {
        return res.status(400).json({
          error: "Validation Error",
          message: "Selected parent page does not exist",
        });
      }

      // if (
      //   parentPage.template !== "service" ||
      //   parentPage.pageType !== "parent"
      // ) {
      //   return res.status(400).json({
      //     error: "Validation Error",
      //     message: "parentId must point to a parent service page",
      //   });
      // }
    }

    const updateData = {};
    const fieldsToUpdate = [];

    if (title !== undefined && title !== page.title) {
      updateData.title = title;
      fieldsToUpdate.push("title");
    }

    if (slug !== undefined && slug !== page.slug) {
      updateData.slug = slug;
      fieldsToUpdate.push("slug");
    }

    if (content !== undefined && content !== page.content) {
      if (EMBEDDED_IMAGE_REGEX.test(content)) {
        return res.status(413).json({
          error: "Payload Too Large",
          message:
            "Page content contains an embedded/base64 image. Upload the image through Media/Upload and use the uploaded image URL instead.",
        });
      }

      updateData.content = content;
      fieldsToUpdate.push("content");
    }

    if (status !== undefined && status !== page.status) {
      updateData.status = status;
      fieldsToUpdate.push("status");
    }

    if (noindex !== undefined && Boolean(noindex) !== page.noindex) {
      updateData.noindex = Boolean(noindex);
      fieldsToUpdate.push("noindex");
    }

    if (menuLocation !== undefined && menuLocation !== page.menuLocation) {
      updateData.menuLocation = menuLocation;
      fieldsToUpdate.push("menuLocation");
    }

    if (template !== undefined && template !== page.template) {
      updateData.template = template;
      fieldsToUpdate.push("template");
    }

    if (pageType !== undefined && pageType !== page.pageType) {
      updateData.pageType = pageType;
      fieldsToUpdate.push("pageType");
    }

    if (parentId !== undefined && parentId !== page.parentId) {
      updateData.parentId = parentId;
      fieldsToUpdate.push("parentId");
    }

    if (priority !== undefined && Number(priority) !== Number(page.priority)) {
      updateData.priority = Number(priority);
      fieldsToUpdate.push("priority");
    }

    if (metaTitle !== undefined && metaTitle !== page.metaTitle) {
      updateData.metaTitle = metaTitle;
      fieldsToUpdate.push("metaTitle");
    }

    if (
      metaDescription !== undefined &&
      metaDescription !== page.metaDescription
    ) {
      updateData.metaDescription = metaDescription;
      fieldsToUpdate.push("metaDescription");
    }

    if (ogTitle !== undefined && ogTitle !== page.ogTitle) {
      updateData.ogTitle = ogTitle;
      fieldsToUpdate.push("ogTitle");
    }

    if (ogDescription !== undefined && ogDescription !== page.ogDescription) {
      updateData.ogDescription = ogDescription;
      fieldsToUpdate.push("ogDescription");
    }

    if (ogImage !== undefined && ogImage !== page.ogImage) {
      updateData.ogImage = ogImage;
      fieldsToUpdate.push("ogImage");
    }

    if (primaryKeyword !== undefined && primaryKeyword !== page.primaryKeyword) {
      updateData.primaryKeyword = primaryKeyword;
      fieldsToUpdate.push("primaryKeyword");
    }

    if (
      secondaryKeywords !== undefined &&
      secondaryKeywords !== page.secondaryKeywords
    ) {
      updateData.secondaryKeywords = secondaryKeywords;
      fieldsToUpdate.push("secondaryKeywords");
    }

    if (faq !== undefined) {
      updateData.faq = faq ? JSON.stringify(faq) : null;
      fieldsToUpdate.push("faq");
    }

    if (fieldsToUpdate.length > 0) {
      await page.update(updateData, { fields: fieldsToUpdate });
    }

    const updatedPage = await Page.findByPk(id, {
      include: [
        {
          model: Page,
          as: "parent",
          attributes: [
            "id",
            "title",
            "slug",
            "template",
            "pageType",
            "parentId",
          ],
          required: false,
        },
        {
          model: Page,
          as: "children",
          attributes: [
            "id",
            "title",
            "slug",
            "template",
            "pageType",
            "parentId",
            "status",
          ],
          required: false,
        },
      ],
    });

    res.json({
      success: true,
      page: updatedPage,
    });
  } catch (error) {
    next(error);
  }
};

const deletePageOLD = async (req, res, next) => {
  try {
    const { id } = req.params;

    const page = await Page.findByPk(id);
    if (!page) {
      return res.status(404).json({
        error: "Not Found",
        message: "Page not found",
      });
    }

    await page.destroy();

    res.json({
      success: true,
      message: "Page deleted successfully",
    });
  } catch (error) {
    next(error);
  }
};

// Sourav NEW
const deletePage = async (req, res, next) => {
  const transaction = await Page.sequelize.transaction();

  try {
    const { id } = req.params;

    const page = await Page.findByPk(id, { transaction });

    if (!page) {
      await transaction.rollback();
      return res.status(404).json({
        error: "Not Found",
        message: "Page not found",
      });
    }

    await page.destroy({ transaction });

    await normalizePagePriorities(transaction);

    await transaction.commit();

    return res.json({
      success: true,
      message: "Page deleted successfully",
    });
  } catch (error) {
    await transaction.rollback();
    next(error);
  }
};

// Sourav
const reorderPagesOLD = async (req, res, next) => {
  try {
    const { pages } = req.body;

    if (!Array.isArray(pages) || pages.length === 0) {
      return res.status(400).json({
        error: "Validation Error",
        message: "Pages array is required",
      });
    }

    for (const item of pages) {
      if (!item.id || typeof item.priority !== "number") {
        return res.status(400).json({
          error: "Validation Error",
          message: "Each page must include id and numeric priority",
        });
      }
    }

    await Promise.all(
      pages.map((item) =>
        Page.update({ priority: item.priority }, { where: { id: item.id } }),
      ),
    );

    res.json({
      success: true,
      message: "Page priorities updated successfully",
    });
  } catch (error) {
    next(error);
  }
};

const reorderPages = async (req, res, next) => {
  const transaction = await Page.sequelize.transaction();

  try {
    const { pages } = req.body;

    if (!Array.isArray(pages) || pages.length === 0) {
      await transaction.rollback();
      return res.status(400).json({
        error: "Validation Error",
        message: "Pages array is required",
      });
    }

    for (const item of pages) {
      if (!item.id || typeof item.priority !== "number") {
        await transaction.rollback();
        return res.status(400).json({
          error: "Validation Error",
          message: "Each page must include id and numeric priority",
        });
      }
    }

    await Promise.all(
      pages.map((item) =>
        Page.update(
          { priority: item.priority },
          { where: { id: item.id }, transaction },
        ),
      ),
    );

    await normalizePagePriorities(transaction);

    await transaction.commit();

    return res.json({
      success: true,
      message: "Page priorities updated successfully",
    });
  } catch (error) {
    await transaction.rollback();
    next(error);
  }
};
// Admin- Side Pages List
const getAllPagesAdmin = async (req, res, next) => {
  try {
    const {
      page = 1,
      limit = 10,
      status,
      template,
      pageType,
      slug,
      search,
      noindex,
    } = req.query;

    const parsedPage = parseInt(page, 10) || 1;
    const parsedLimit = parseInt(limit, 10) || 10;
    const offset = (parsedPage - 1) * parsedLimit;

    const where = {};
    if (status) where.status = status;
    if (template) where.template = template;
    if (pageType) where.pageType = pageType;
    if (slug) where.slug = slug;
    if (noindex === "true") where.noindex = true;
    if (noindex === "false") where.noindex = false;
    if (search?.trim()) {
      const searchTerm = `%${search.trim()}%`;
      where[Op.or] = [
        { title: { [Op.like]: searchTerm } },
        { slug: { [Op.like]: searchTerm } },
        { metaTitle: { [Op.like]: searchTerm } },
        { primaryKeyword: { [Op.like]: searchTerm } },
      ];
    }

    const { count, rows: pages } = await Page.findAndCountAll({
      where,
      attributes: [
        "id",
        "title",
        "slug",
        "status",
        "menuLocation",
        "template",
        "parentId",
        "priority",
        "metaTitle",
        "metaDescription",
        "ogTitle",
        "ogDescription",
        "ogImage",
        "primaryKeyword",
        "secondaryKeywords",
        "noindex",
        "createdAt",
        "updatedAt",
        "content",
      ],
      order: [
        ["priority", "ASC"],
        ["createdAt", "DESC"],
      ],
      limit: parsedLimit,
      offset,
    });

    res.json({
      success: true,
      pages: pages.map((page) => {
        const { content, ...data } = page.get({ plain: true });
        return { ...data, isFlexible: isFlexiblePageContent(content) };
      }),
      totalPages: Math.ceil(count / parsedLimit),
      currentPage: parsedPage,
      totalCount: count,
    });
  } catch (error) {
    next(error);
  }
};

const getAvailableParentPages = async (req, res, next) => {
  try {
    const { id } = req.params;

    const currentPage = await Page.findByPk(id, {
      attributes: ["id", "title", "slug", "parentId", "pageType", "template"],
    });

    if (!currentPage) {
      return res.status(404).json({
        error: "Not Found",
        message: "Page not found",
      });
    }

    const excludedIds = [currentPage.id];

    if (currentPage.parentId) {
      excludedIds.push(currentPage.parentId);
    }

    const parentPages = await Page.findAll({
      where: {
        id: {
          [Op.notIn]: excludedIds,
        },
        [Op.or]: [
          { pageType: "none" },
          { pageType: null },
          { pageType: "parent" }, // keep this only if you also want old parent pages
        ],
      },
      attributes: ["id", "title", "slug", "pageType", "template", "parentId"],
      order: [["title", "ASC"]],
      raw: true,
    });

    const currentParent = currentPage.parentId
      ? await Page.findByPk(currentPage.parentId, {
        attributes: ["id", "title", "slug"],
        raw: true,
      })
      : null;

    return res.status(200).json({
      success: true,
      currentParentId: currentPage.parentId || null,
      currentParent,
      pages: parentPages,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  duplicatePage,
  getAllPages,
  getPageById,
  getPageBySlug,
  createPage,
  updatePage,
  deletePage,
  reorderPages,
  getAllPagesAdmin,
  getAvailableParentPages,
};
