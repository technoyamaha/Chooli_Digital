const { AboutPageSection, AboutPageSectionField } = require("../models");

// GET ABOUT PAGE CONTENT
const getAboutPage = async (req, res, next) => {
  try {
    const sections = await AboutPageSection.findAll({
      include: [
        {
          model: AboutPageSectionField,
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

// SAVE / UPDATE ABOUT PAGE CONTENT
const saveAboutPage = async (req, res, next) => {
  try {
    const content = req.body.content;

    if (!content) {
      return res.status(400).json({
        success: false,
        message: "About page content missing",
      });
    }

    let sortOrder = 1;

    for (const sectionKey of Object.keys(content)) {
      const sectionData = content[sectionKey];

      let section = await AboutPageSection.findOne({
        where: { section_key: sectionKey },
      });

      if (!section) {
        section = await AboutPageSection.create({
          section_key: sectionKey,
          title: sectionKey.replace(/_/g, " ").toUpperCase(),
          sort_order: sortOrder,
        });
      } else {
        section.sort_order = sortOrder;
        await section.save();
      }

      for (const fieldKey of Object.keys(sectionData)) {
        const value = sectionData[fieldKey];

        // let finalValue = value;

        // if (
        //   typeof finalValue === "string" &&
        //   finalValue.startsWith("blob:") &&
        //   fieldKey.includes("image")
        // ) {
        //   finalValue = "";
        // }

        let finalValue = value;

        if (
          typeof finalValue === "string" &&
          finalValue.startsWith("blob:") &&
          fieldKey.includes("image")
        ) {
          finalValue = "";
        }

        if (typeof finalValue === "string") {
          finalValue = finalValue
            .replace(/&nbsp;/g, " ")
            .replace(/\u00A0/g, " ")
            .replace(/>\s+</g, "><")
            .trim();
        }

        const [field, created] = await AboutPageSectionField.findOrCreate({
          where: {
            section_id: section.id,
            field_key: fieldKey,
          },
          defaults: {
            field_value: finalValue,
            field_type: fieldKey.includes("image") ? "image" : "text",
          },
        });

        if (!created) {
          field.field_value = finalValue;
          field.field_type = fieldKey.includes("image") ? "image" : "text";
          await field.save();
        }
      }

      sortOrder++;
    }

    res.json({
      success: true,
      message: "About page saved successfully",
    });
  } catch (error) {
    console.error("saveAboutPage error:", error);
    next(error);
  }
};

module.exports = {
  getAboutPage,
  saveAboutPage,
};
