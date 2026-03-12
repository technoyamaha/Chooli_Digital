const {
  MainServicePageSection,
  MainServicePageSectionField,
  Page,
} = require("../models");

// GET SERVICES PAGE CONTENT
const getServicesPageOLD = async (req, res, next) => {
  try {
    const sections = await MainServicePageSection.findAll({
      include: [
        {
          model: MainServicePageSectionField,
          as: "fields",
        },
      ],
      order: [["sort_order", "ASC"]],
    });

    res.json({
      success: true,
      data: sections,
    });
  } catch (error) {
    next(error);
  }
};

// GET SERVICES PAGE CONTENT
const getServicesPage = async (req, res, next) => {
  try {
    // Get builder sections
    const sections = await MainServicePageSection.findAll({
      include: [
        {
          model: MainServicePageSectionField,
          as: "fields",
        },
      ],
      order: [["sort_order", "ASC"]],
    });

    // Get SEO fields from pages table
    const page = await Page.findOne({
      where: { slug: "services" },
      attributes: ["meta_title", "meta_description"],
      raw: true,
    });

    console.log("page data: ", page);

    res.json({
      success: true,
      meta: {
        meta_title: page?.meta_title || "",
        meta_description: page?.meta_description || "",
      },
      data: sections,
    });
  } catch (error) {
    next(error);
  }
};

// SAVE SERVICES PAGE CONTENT
const saveServicesPage = async (req, res, next) => {
  try {
    const content = req.body.content;

    if (!content) {
      return res.status(400).json({
        success: false,
        message: "Services page content missing",
      });
    }

    for (const sectionKey of Object.keys(content)) {
      const sectionData = content[sectionKey];

      let section = await MainServicePageSection.findOne({
        where: { section_key: sectionKey },
      });

      if (!section) {
        section = await MainServicePageSection.create({
          section_key: sectionKey,
          title: sectionKey.replace("_", " ").toUpperCase(),
          sort_order: 1,
        });
      }

      for (const fieldKey of Object.keys(sectionData)) {
        if (fieldKey.endsWith("_preview") || fieldKey === "preview") continue;

        const value = sectionData[fieldKey];

        if (typeof value === "string" && value.startsWith("blob:")) continue;

        const [field, created] = await MainServicePageSectionField.findOrCreate(
          {
            where: {
              section_id: section.id,
              field_key: fieldKey,
            },
            defaults: {
              field_value: value,
              field_type: fieldKey.includes("image") ? "image" : "text",
            },
          },
        );

        if (!created) {
          field.field_value = value;
          field.field_type = fieldKey.includes("image") ? "image" : "text";
          await field.save();
        }
      }
    }

    res.json({
      success: true,
      message: "Services page saved successfully",
    });
  } catch (error) {
    console.error(error);
    next(error);
  }
};

module.exports = {
  getServicesPage,
  saveServicesPage,
};
