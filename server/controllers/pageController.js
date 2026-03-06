// const { Page } = require('../models');
// const slugify = require('../utils/slugify');
// const { isRequired } = require('../utils/validators');


// const getAllPages = async (req, res, next) => {
//   try {
//     const { page = 1, limit = 10, status } = req.query;
//     const offset = (page - 1) * limit;

//     // Build where clause
//     const where = {};
//     if (status) {
//       where.status = status;
//     }

//     // Query pages
//     const { count, rows: pages } = await Page.findAndCountAll({
//       where,
//       limit: parseInt(limit),
//       offset: parseInt(offset),
//       order: [['createdAt', 'DESC']]
//     });

//     res.json({
//       success: true,
//       pages,
//       totalPages: Math.ceil(count / limit),
//       currentPage: parseInt(page),
//       totalCount: count
//     });
//   } catch (error) {
//     next(error);
//   }
// };


// const getPageById = async (req, res, next) => {
//   try {
//     const { id } = req.params;

//     const page = await Page.findByPk(id);

//     if (!page) {
//       return res.status(404).json({
//         error: 'Not Found',
//         message: 'Page not found'
//       });
//     }

//     res.json({
//       success: true,
//       page
//     });
//   } catch (error) {
//     next(error);
//   }
// };


// const getPageBySlug = async (req, res, next) => {
//   try {
//     const { slug } = req.params;

//     const page = await Page.findOne({
//       where: { 
//         slug,
//         status: 'published' // Only return published pages for public access
//       }
//     });

//     if (!page) {
//       return res.status(404).json({
//         error: 'Not Found',
//         message: 'Page not found'
//       });
//     }

//     res.json({
//       success: true,
//       page
//     });
//   } catch (error) {
//     next(error);
//   }
// };


// const createPageOLD = async (req, res, next) => {
//   try {
//     const {
//       title,
//       slug,
//       content,
//       status = 'draft',
//       menuLocation = 'none',
//       metaTitle,
//       metaDescription
//     } = req.body;

//     // Validate required fields
//     if (!isRequired(title)) {
//       return res.status(400).json({
//         error: 'Validation Error',
//         message: 'Title is required'
//       });
//     }

//     // Generate slug if not provided
//     const finalSlug = slug || slugify(title);

//     // Check if slug already exists
//     const existingPage = await Page.findOne({ where: { slug: finalSlug } });
//     if (existingPage) {
//       return res.status(400).json({
//         error: 'Validation Error',
//         message: 'A page with this slug already exists'
//       });
//     }

//     // Create page
//     const page = await Page.create({
//       title,
//       slug: finalSlug,
//       content,
//       status,
//       menuLocation,
//       metaTitle,
//       metaDescription
//     });

//     res.status(201).json({
//       success: true,
//       page
//     });
//   } catch (error) {
//     next(error);
//   }
// };

// // sourav
// const createPage = async (req, res, next) => {
//   try {
//     const {
//       title,
//       slug,
//       content,
//       status = 'draft',
//       menuLocation = 'none',
//       metaTitle,
//       metaDescription,
//       template = 'normal'
//     } = req.body;

//     if (!isRequired(title)) {
//       return res.status(400).json({
//         error: 'Validation Error',
//         message: 'Title is required'
//       });
//     }

//     const allowedTemplates = ['normal', 'service_parent', 'service_child'];
//     if (!allowedTemplates.includes(template)) {
//       return res.status(400).json({
//         error: 'Validation Error',
//         message: 'Invalid template selected'
//       });
//     }

//     const finalSlug = slug || slugify(title);

//     const existingPage = await Page.findOne({ where: { slug: finalSlug } });
//     if (existingPage) {
//       return res.status(400).json({
//         error: 'Validation Error',
//         message: 'A page with this slug already exists'
//       });
//     }

//     const page = await Page.create({
//       title,
//       slug: finalSlug,
//       content,
//       status,
//       menuLocation,
//       metaTitle,
//       metaDescription,
//       template
//     });

//     res.status(201).json({
//       success: true,
//       page
//     });
//   } catch (error) {
//     next(error);
//   }
// };

// const updatePageOLD = async (req, res, next) => {
//   try {
//     const { id } = req.params;
//     const {
//       title,
//       slug,
//       content,
//       status,
//       menuLocation,
//       metaTitle,
//       metaDescription
//     } = req.body;

//     // Find page
//     const page = await Page.findByPk(id);
//     if (!page) {
//       return res.status(404).json({
//         error: 'Not Found',
//         message: 'Page not found'
//       });
//     }

//     // Validate title if provided
//     if (title !== undefined && !isRequired(title)) {
//       return res.status(400).json({
//         error: 'Validation Error',
//         message: 'Title cannot be empty'
//       });
//     }

//     // Check slug uniqueness only if slug is being changed
//     if (slug && slug !== page.slug) {
//       const { Op } = require('sequelize');
//       const existingPage = await Page.findOne({ 
//         where: { 
//           slug,
//           id: { [Op.ne]: id }
//         } 
//       });
//       if (existingPage) {
//         return res.status(400).json({
//           error: 'Validation Error',
//           message: 'A page with this slug already exists'
//         });
//       }
//     }

//     // Update page - only update fields that are provided and changed
//     const updateData = {};
//     const fieldsToUpdate = [];
    
//     if (title !== undefined && title !== page.title) {
//       updateData.title = title;
//       fieldsToUpdate.push('title');
//     }
//     if (slug !== undefined && slug !== page.slug) {
//       updateData.slug = slug;
//       fieldsToUpdate.push('slug');
//     }
//     if (content !== undefined && content !== page.content) {
//       updateData.content = content;
//       fieldsToUpdate.push('content');
//     }
//     if (status !== undefined && status !== page.status) {
//       updateData.status = status;
//       fieldsToUpdate.push('status');
//     }
//     if (menuLocation !== undefined && menuLocation !== page.menuLocation) {
//       updateData.menuLocation = menuLocation;
//       fieldsToUpdate.push('menuLocation');
//     }
//     if (metaTitle !== undefined && metaTitle !== page.metaTitle) {
//       updateData.metaTitle = metaTitle;
//       fieldsToUpdate.push('metaTitle');
//     }
//     if (metaDescription !== undefined && metaDescription !== page.metaDescription) {
//       updateData.metaDescription = metaDescription;
//       fieldsToUpdate.push('metaDescription');
//     }

//     // Only update if there are changes
//     if (fieldsToUpdate.length > 0) {
//       await page.update(updateData, { fields: fieldsToUpdate });
//     }

//     res.json({
//       success: true,
//       page
//     });
//   } catch (error) {
//     next(error);
//   }
// };

// const updatePage = async (req, res, next) => {
//   try {
//     const { id } = req.params;
//     const {
//       title,
//       slug,
//       content,
//       status,
//       menuLocation,
//       metaTitle,
//       metaDescription,
//       template
//     } = req.body;

//     const page = await Page.findByPk(id);
//     if (!page) {
//       return res.status(404).json({
//         error: 'Not Found',
//         message: 'Page not found'
//       });
//     }

//     if (title !== undefined && !isRequired(title)) {
//       return res.status(400).json({
//         error: 'Validation Error',
//         message: 'Title cannot be empty'
//       });
//     }

//     if (slug && slug !== page.slug) {
//       const { Op } = require('sequelize');
//       const existingPage = await Page.findOne({
//         where: {
//           slug,
//           id: { [Op.ne]: id }
//         }
//       });

//       if (existingPage) {
//         return res.status(400).json({
//           error: 'Validation Error',
//           message: 'A page with this slug already exists'
//         });
//       }
//     }

//     if (template !== undefined) {
//       const allowedTemplates = ['normal', 'service_parent', 'service_child'];
//       if (!allowedTemplates.includes(template)) {
//         return res.status(400).json({
//           error: 'Validation Error',
//           message: 'Invalid template selected'
//         });
//       }
//     }

//     const updateData = {};
//     const fieldsToUpdate = [];

//     if (title !== undefined && title !== page.title) {
//       updateData.title = title;
//       fieldsToUpdate.push('title');
//     }
//     if (slug !== undefined && slug !== page.slug) {
//       updateData.slug = slug;
//       fieldsToUpdate.push('slug');
//     }
//     if (content !== undefined && content !== page.content) {
//       updateData.content = content;
//       fieldsToUpdate.push('content');
//     }
//     if (status !== undefined && status !== page.status) {
//       updateData.status = status;
//       fieldsToUpdate.push('status');
//     }
//     if (menuLocation !== undefined && menuLocation !== page.menuLocation) {
//       updateData.menuLocation = menuLocation;
//       fieldsToUpdate.push('menuLocation');
//     }
//     if (metaTitle !== undefined && metaTitle !== page.metaTitle) {
//       updateData.metaTitle = metaTitle;
//       fieldsToUpdate.push('metaTitle');
//     }
//     if (metaDescription !== undefined && metaDescription !== page.metaDescription) {
//       updateData.metaDescription = metaDescription;
//       fieldsToUpdate.push('metaDescription');
//     }
//     if (template !== undefined && template !== page.template) {
//       updateData.template = template;
//       fieldsToUpdate.push('template');
//     }

//     if (fieldsToUpdate.length > 0) {
//       await page.update(updateData, { fields: fieldsToUpdate });
//     }

//     await page.reload();

//     res.json({
//       success: true,
//       page
//     });
//   } catch (error) {
//     next(error);
//   }
// };


// const deletePage = async (req, res, next) => {
//   try {
//     const { id } = req.params;

    
//     const page = await Page.findByPk(id);
//     if (!page) {
//       return res.status(404).json({
//         error: 'Not Found',
//         message: 'Page not found'
//       });
//     }

//     // Delete page
//     await page.destroy();

//     res.json({
//       success: true,
//       message: 'Page deleted successfully'
//     });
//   } catch (error) {
//     next(error);
//   }
// };

// module.exports = {
//   getAllPages,
//   getPageById,
//   getPageBySlug,
//   createPage,
//   updatePage,
//   deletePage
// };


const { Page } = require('../models');
const slugify = require('../utils/slugify');
const { isRequired } = require('../utils/validators');
const { Op } = require('sequelize');

const ALLOWED_TEMPLATES = ['normal', 'service_parent', 'service_child'];

const getAllPages = async (req, res, next) => {
  try {
    const { page = 1, limit = 10, status, template } = req.query;
    const offset = (parseInt(page) - 1) * parseInt(limit);

    const where = {};
    if (status) where.status = status;
    if (template) where.template = template;

    const { count, rows: pages } = await Page.findAndCountAll({
      where,
      include: [
        {
          model: Page,
          as: 'parent',
          attributes: ['id', 'title', 'slug', 'template'],
          required: false
        }
      ],
      distinct: true,
      limit: parseInt(limit),
      offset: parseInt(offset),
      order: [['createdAt', 'DESC']]
    });

    res.json({
      success: true,
      pages,
      totalPages: Math.ceil(count / parseInt(limit)),
      currentPage: parseInt(page),
      totalCount: count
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
          as: 'parent',
          attributes: ['id', 'title', 'slug', 'template'],
          required: false
        },
        {
          model: Page,
          as: 'children',
          attributes: ['id', 'title', 'slug', 'template', 'status'],
          required: false
        }
      ]
    });

    if (!page) {
      return res.status(404).json({
        error: 'Not Found',
        message: 'Page not found'
      });
    }

    res.json({
      success: true,
      page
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
        status: 'published'
      },
      include: [
        {
          model: Page,
          as: 'parent',
          attributes: ['id', 'title', 'slug', 'template'],
          required: false
        },
        {
          model: Page,
          as: 'children',
          where: { status: 'published' },
          attributes: ['id', 'title', 'slug', 'template'],
          required: false
        }
      ]
    });

    if (!page) {
      return res.status(404).json({
        error: 'Not Found',
        message: 'Page not found'
      });
    }

    res.json({
      success: true,
      page
    });
  } catch (error) {
    next(error);
  }
};

const createPage = async (req, res, next) => {
  try {
    const {
      title,
      slug,
      content,
      status = 'draft',
      menuLocation = 'none',
      template = 'normal',
      parentId = null,
      metaTitle,
      metaDescription
    } = req.body;

    if (!isRequired(title)) {
      return res.status(400).json({
        error: 'Validation Error',
        message: 'Title is required'
      });
    }

    if (!ALLOWED_TEMPLATES.includes(template)) {
      return res.status(400).json({
        error: 'Validation Error',
        message: 'Invalid template selected'
      });
    }

    const finalSlug = slug || slugify(title);

    const existingPage = await Page.findOne({ where: { slug: finalSlug } });
    if (existingPage) {
      return res.status(400).json({
        error: 'Validation Error',
        message: 'A page with this slug already exists'
      });
    }

    let validatedParentId = null;

    if (template === 'service_child') {
      if (!parentId) {
        return res.status(400).json({
          error: 'Validation Error',
          message: 'Parent page is required for service child pages'
        });
      }

      const parentPage = await Page.findByPk(parentId);
      if (!parentPage) {
        return res.status(400).json({
          error: 'Validation Error',
          message: 'Selected parent page does not exist'
        });
      }

      if (parentPage.template !== 'service_parent') {
        return res.status(400).json({
          error: 'Validation Error',
          message: 'Parent page must be a Services Parent Page'
        });
      }

      validatedParentId = parentId;
    }

    if (template !== 'service_child') {
      validatedParentId = null;
    }

    const page = await Page.create({
      title,
      slug: finalSlug,
      content,
      status,
      menuLocation,
      template,
      parentId: validatedParentId,
      metaTitle,
      metaDescription
    });

    const createdPage = await Page.findByPk(page.id, {
      include: [
        {
          model: Page,
          as: 'parent',
          attributes: ['id', 'title', 'slug', 'template'],
          required: false
        }
      ]
    });

    res.status(201).json({
      success: true,
      page: createdPage
    });
  } catch (error) {
    next(error);
  }
};

const updatePage = async (req, res, next) => {
  try {
    const { id } = req.params;
    const {
      title,
      slug,
      content,
      status,
      menuLocation,
      template,
      parentId,
      metaTitle,
      metaDescription
    } = req.body;

    const page = await Page.findByPk(id);

    if (!page) {
      return res.status(404).json({
        error: 'Not Found',
        message: 'Page not found'
      });
    }

    if (title !== undefined && !isRequired(title)) {
      return res.status(400).json({
        error: 'Validation Error',
        message: 'Title cannot be empty'
      });
    }

    if (slug && slug !== page.slug) {
      const existingPage = await Page.findOne({
        where: {
          slug,
          id: { [Op.ne]: id }
        }
      });

      if (existingPage) {
        return res.status(400).json({
          error: 'Validation Error',
          message: 'A page with this slug already exists'
        });
      }
    }

    if (template !== undefined && !ALLOWED_TEMPLATES.includes(template)) {
      return res.status(400).json({
        error: 'Validation Error',
        message: 'Invalid template selected'
      });
    }

    const finalTemplate = template !== undefined ? template : page.template;
    let finalParentId = parentId !== undefined ? parentId : page.parentId;

    if (finalTemplate === 'service_child') {
      if (!finalParentId) {
        return res.status(400).json({
          error: 'Validation Error',
          message: 'Parent page is required for service child pages'
        });
      }

      if (parseInt(finalParentId) === parseInt(id)) {
        return res.status(400).json({
          error: 'Validation Error',
          message: 'A page cannot be its own parent'
        });
      }

      const parentPage = await Page.findByPk(finalParentId);
      if (!parentPage) {
        return res.status(400).json({
          error: 'Validation Error',
          message: 'Selected parent page does not exist'
        });
      }

      if (parentPage.template !== 'service_parent') {
        return res.status(400).json({
          error: 'Validation Error',
          message: 'Parent page must be a Services Parent Page'
        });
      }
    } else {
      finalParentId = null;
    }

    const updateData = {};
    const fieldsToUpdate = [];

    if (title !== undefined && title !== page.title) {
      updateData.title = title;
      fieldsToUpdate.push('title');
    }

    if (slug !== undefined && slug !== page.slug) {
      updateData.slug = slug;
      fieldsToUpdate.push('slug');
    }

    if (content !== undefined && content !== page.content) {
      updateData.content = content;
      fieldsToUpdate.push('content');
    }

    if (status !== undefined && status !== page.status) {
      updateData.status = status;
      fieldsToUpdate.push('status');
    }

    if (menuLocation !== undefined && menuLocation !== page.menuLocation) {
      updateData.menuLocation = menuLocation;
      fieldsToUpdate.push('menuLocation');
    }

    if (template !== undefined && template !== page.template) {
      updateData.template = template;
      fieldsToUpdate.push('template');
    }

    if (finalParentId !== page.parentId) {
      updateData.parentId = finalParentId;
      fieldsToUpdate.push('parentId');
    }

    if (metaTitle !== undefined && metaTitle !== page.metaTitle) {
      updateData.metaTitle = metaTitle;
      fieldsToUpdate.push('metaTitle');
    }

    if (metaDescription !== undefined && metaDescription !== page.metaDescription) {
      updateData.metaDescription = metaDescription;
      fieldsToUpdate.push('metaDescription');
    }

    if (fieldsToUpdate.length > 0) {
      await page.update(updateData, { fields: fieldsToUpdate });
    }

    const updatedPage = await Page.findByPk(id, {
      include: [
        {
          model: Page,
          as: 'parent',
          attributes: ['id', 'title', 'slug', 'template'],
          required: false
        },
        {
          model: Page,
          as: 'children',
          attributes: ['id', 'title', 'slug', 'template', 'status'],
          required: false
        }
      ]
    });

    res.json({
      success: true,
      page: updatedPage
    });
  } catch (error) {
    next(error);
  }
};

const deletePage = async (req, res, next) => {
  try {
    const { id } = req.params;

    const page = await Page.findByPk(id);
    if (!page) {
      return res.status(404).json({
        error: 'Not Found',
        message: 'Page not found'
      });
    }

    await page.destroy();

    res.json({
      success: true,
      message: 'Page deleted successfully'
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getAllPages,
  getPageById,
  getPageBySlug,
  createPage,
  updatePage,
  deletePage
};