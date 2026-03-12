// const {
//   WebDevelopmentPageSection,
//   WebDevelopmentPageSectionField,
// } = require("../models");

// const {
//   PageSection,
//   PageSectionField,
// } = require("../models");

// const getServicePageOLD = async (req, res, next) => {
//   try {
//     const { slug } = req.params;

//     if (slug === "web-development") {
//       const sections = await WebDevelopmentPageSection.findAll({
//         include: [
//           {
//             model: WebDevelopmentPageSectionField,
//             as: "fields",
//           },
//         ],
//         order: [["sort_order", "ASC"]],
//       });

//       return res.json({
//         success: true,
//         data: sections,
//       });
//     }

//     return res.status(404).json({
//       success: false,
//       message: "Service page not found",
//     });
//   } catch (error) {
//     next(error);
//   }
// };

// const getServicePage = async (req, res, next) => {
//   try {
//     const { slug } = req.params;

//     const sections = await PageSection.findAll({
//       where: { page_slug: slug },
//       include: [
//         {
//           model: PageSectionField,
//           as: "fields",
//         },
//       ],
//       order: [["sort_order", "ASC"]],
//     });

//     res.json({
//       success: true,
//       data: sections,
//     });
//   } catch (error) {
//     next(error);
//   }
// };

// const saveServicePage = async (req, res, next) => {
//   try {
//     const { slug } = req.params;
//     const content = req.body.content;

//     if (!content) {
//       return res.status(400).json({
//         success: false,
//         message: "Service page content missing",
//       });
//     }

//     if (slug === "web-development") {
//       let sortOrder = 1;

//       for (const sectionKey of Object.keys(content)) {
//         const sectionData = content[sectionKey];

//         let section = await WebDevelopmentPageSection.findOne({
//           where: { section_key: sectionKey },
//         });

//         if (!section) {
//           section = await WebDevelopmentPageSection.create({
//             section_key: sectionKey,
//             title: sectionKey.replace(/_/g, " ").toUpperCase(),
//             sort_order: sortOrder,
//           });
//         } else {
//           section.sort_order = sortOrder;
//           await section.save();
//         }

//         for (const fieldKey of Object.keys(sectionData)) {
//           if (fieldKey.endsWith("_preview") || fieldKey === "preview") continue;

//           const value = sectionData[fieldKey];

//           if (typeof value === "string" && value.startsWith("blob:")) continue;

//           const [field, created] =
//             await WebDevelopmentPageSectionField.findOrCreate({
//               where: {
//                 section_id: section.id,
//                 field_key: fieldKey,
//               },
//               defaults: {
//                 field_value: value,
//                 field_type: fieldKey.includes("image") ? "image" : "text",
//               },
//             });

//           if (!created) {
//             field.field_value = value;
//             field.field_type = fieldKey.includes("image") ? "image" : "text";
//             await field.save();
//           }
//         }

//         sortOrder++;
//       }

//       return res.json({
//         success: true,
//         message: "Web Development page saved successfully",
//       });
//     }

//     return res.status(404).json({
//       success: false,
//       message: "Service page not found",
//     });
//   } catch (error) {
//     next(error);
//   }
// };

// module.exports = {
//   getServicePage,
//   saveServicePage,
// };

// NEW
const {
  SubServicePageSection,
  SubServicePageSectionField,
  Page,
} = require("../models");

const getServicePageOLD = async (req, res, next) => {
  try {
    const { slug } = req.params;

    const sections = await SubServicePageSection.findAll({
      where: { page_slug: slug },
      include: [
        {
          model: SubServicePageSectionField,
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

const getServicePage = async (req, res, next) => {
  try {
    const { slug } = req.params;

    // Get page builder sections
    const sections = await SubServicePageSection.findAll({
      where: { page_slug: slug },
      include: [
        {
          model: SubServicePageSectionField,
          as: "fields",
        },
      ],
      order: [["sort_order", "ASC"]],
    });

    // Get SEO data from pages table
    const page = await Page.findOne({
      where: { slug },
      attributes: ["meta_title", "meta_description"],
      raw: true,
    });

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

const saveServicePage = async (req, res, next) => {
  try {
    const { slug } = req.params;
    const content = req.body.content;

    if (!content) {
      return res.status(400).json({
        success: false,
        message: "Service page content missing",
      });
    }

    let sortOrder = 1;

    for (const sectionKey of Object.keys(content)) {
      const sectionData = content[sectionKey];

      let section = await SubServicePageSection.findOne({
        where: {
          section_key: sectionKey,
          page_slug: slug,
        },
      });

      if (!section) {
        section = await SubServicePageSection.create({
          page_slug: slug,
          section_key: sectionKey,
          title: sectionKey.replace(/_/g, " ").toUpperCase(),
          sort_order: sortOrder,
        });
      } else {
        section.sort_order = sortOrder;
        await section.save();
      }

      for (const fieldKey of Object.keys(sectionData)) {
        if (fieldKey.endsWith("_preview") || fieldKey === "preview") continue;

        const value = sectionData[fieldKey];

        if (typeof value === "string" && value.startsWith("blob:")) continue;

        const [field, created] = await SubServicePageSectionField.findOrCreate({
          where: {
            section_id: section.id,
            field_key: fieldKey,
          },
          defaults: {
            field_value: value,
            field_type: fieldKey.includes("image") ? "image" : "text",
          },
        });

        if (!created) {
          field.field_value = value;
          field.field_type = fieldKey.includes("image") ? "image" : "text";
          await field.save();
        }
      }

      sortOrder++;
    }

    res.json({
      success: true,
      message: `${slug} page saved successfully`,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getServicePage,
  saveServicePage,
};
