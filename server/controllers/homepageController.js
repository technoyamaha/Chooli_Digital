const { HomepageSection, HomepageSectionField } = require("../models");

const getHomepage = async (req, res, next) => {
  try {
    const sections = await HomepageSection.findAll({
      include: [{ model: HomepageSectionField, as: "fields" }],
      order: [["sort_order", "ASC"]],
    });

    res.json({ success: true, data: sections });
  } catch (error) {
    next(error);
  }
};

const saveHomepage = async (req, res, next) => {
  try {

     console.log("FULL BODY:", req.body);
    const banner = req.body.content?.banner;

    if (!banner) {
      return res.status(400).json({
        success: false,
        message: "Banner data missing",
      });
    }

    let section = await HomepageSection.findOne({
      where: { section_key: "banner" },
    });

    if (!section) {
      section = await HomepageSection.create({
        section_key: "banner",
        title: "Section 1 — Banner",
        sort_order: 1,
      });
    }

    for (const key of Object.keys(banner)) {
      const value = banner[key];

      console.log("Saving field:", key, value);

      const [field, created] = await HomepageSectionField.findOrCreate({
        where: {
          section_id: section.id,
          field_key: key,
        },
        defaults: {
          field_value: value,
          field_type: key === "banner_image" ? "image" : "text",
        },
      });

      if (!created) {
        field.field_value = value;
        await field.save();
      }
    }

    res.json({
      success: true,
      message: "Banner saved successfully",
    });
  } catch (error) {
    console.error(error);
    next(error);
  }
};

module.exports = { getHomepage, saveHomepage };