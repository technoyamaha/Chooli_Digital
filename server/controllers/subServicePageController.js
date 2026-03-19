const {
  SubServicePageSection,
  SubServicePageSectionField,
  Page,
} = require("../models");

// ----------------------
// reusable helpers
// ----------------------
const getPageBySlug = async (slug, res) => {
  try {
    const sections = await SubServicePageSection.findAll({
      where: { page_slug: slug },
      include: [
        {
          model: SubServicePageSectionField,
          as: "fields",
        },
      ],
      order: [
        ["sort_order", "ASC"],
        [{ model: SubServicePageSectionField, as: "fields" }, "id", "ASC"],
      ],
    });

    //     // Get SEO data from pages table
    const page = await Page.findOne({
      where: { slug },
      attributes: ["status", "menuLocation", "metaTitle", "metaDescription"],
      raw: true,
    });

    return res.status(200).json({
      success: true,
      meta: {
        status: page?.status || "draft",
        menu_location: page?.menuLocation || "none",
        meta_title: page?.metaTitle || "",
        meta_description: page?.metaDescription || "",
      },
      data: sections,
    });
  } catch (error) {
    console.error(`Failed to fetch page "${slug}":`, error);
    return res.status(500).json({
      success: false,
      message: "Failed to fetch page data",
    });
  }
};

const savePageBySlug = async (slug, content, pageMeta, res) => {
  const transaction = await SubServicePageSection.sequelize.transaction();

  try {
    const existingSections = await SubServicePageSection.findAll({
      where: { page_slug: slug },
      transaction,
    });

    const sectionIds = existingSections.map((section) => section.id);

    if (sectionIds.length > 0) {
      await SubServicePageSectionField.destroy({
        where: { section_id: sectionIds },
        transaction,
      });

      await SubServicePageSection.destroy({
        where: { page_slug: slug },
        transaction,
      });
    }

    const entries = Object.entries(content || {}).filter(
      ([, value]) =>
        value && typeof value === "object" && !Array.isArray(value),
    );
    let sortOrder = 0;

    for (const [sectionKey, fieldsObj] of entries) {
      const section = await SubServicePageSection.create(
        {
          page_slug: slug,
          section_key: sectionKey,
          title: sectionKey,
          is_active: true,
          sort_order: sortOrder++,
        },
        { transaction },
      );

      const fieldEntries = Object.entries(fieldsObj || {}).map(
        ([fieldKey, fieldValue]) => ({
          section_id: section.id,
          field_key: fieldKey,
          field_value:
            fieldValue === null || fieldValue === undefined
              ? ""
              : typeof fieldValue === "object"
                ? JSON.stringify(fieldValue)
                : String(fieldValue),
          field_type: "text",
        }),
      );

      if (fieldEntries.length > 0) {
        await SubServicePageSectionField.bulkCreate(fieldEntries, {
          transaction,
        });
      }
    }

    await Page.update(
      {
        status: pageMeta?.status || "draft",
        menuLocation: pageMeta?.menu_location || "none",
        metaTitle: pageMeta?.meta_title || "",
        metaDescription: pageMeta?.meta_description || "",
      },
      {
        where: { slug },
        transaction,
      },
    );

    await transaction.commit();

    return res.status(200).json({
      success: true,
      message: `${slug} page saved successfully`,
    });
  } catch (error) {
    await transaction.rollback();
    console.error(`Failed to save page "${slug}":`, error);
    return res.status(500).json({
      success: false,
      message: "Failed to save page data",
    });
  }
};

// ----------------------
// fixed handlers
// ----------------------
const getPayPerClickPage = async (req, res) => {
  return getPageBySlug("pay-per-click", res);
};

const savePayPerClickPage = async (req, res) => {
  const content = req.body?.content?.content || req.body?.content || req.body;
  const pageMeta = req.body?.page_meta || req.body?.content?.page_meta || {};

  return savePageBySlug("pay-per-click", content, pageMeta, res);
};

const getWebDevelopmentPage = async (req, res) => {
  return getPageBySlug("web-development", res);
};

const saveWebDevelopmentPage = async (req, res) => {
  const content = req.body?.content?.content || req.body?.content || req.body;
  const pageMeta = req.body?.page_meta || req.body?.content?.page_meta || {};

  return savePageBySlug("web-development", content, pageMeta, res);
};

module.exports = {
  getPayPerClickPage,
  savePayPerClickPage,
  getWebDevelopmentPage,
  saveWebDevelopmentPage,
};
