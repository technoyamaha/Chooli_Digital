const { Page } = require('../models');
const slugify = require('../utils/slugify');
const { isRequired } = require('../utils/validators');

/**
 * Get all pages with pagination and filtering
 */
const getAllPages = async (req, res, next) => {
  try {
    const { page = 1, limit = 10, status } = req.query;
    const offset = (page - 1) * limit;

    // Build where clause
    const where = {};
    if (status) {
      where.status = status;
    }

    // Query pages
    const { count, rows: pages } = await Page.findAndCountAll({
      where,
      limit: parseInt(limit),
      offset: parseInt(offset),
      order: [['createdAt', 'DESC']]
    });

    res.json({
      success: true,
      pages,
      totalPages: Math.ceil(count / limit),
      currentPage: parseInt(page),
      totalCount: count
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Get page by ID
 */
const getPageById = async (req, res, next) => {
  try {
    const { id } = req.params;

    const page = await Page.findByPk(id);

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

/**
 * Get page by slug
 */
const getPageBySlug = async (req, res, next) => {
  try {
    const { slug } = req.params;

    const page = await Page.findOne({
      where: { 
        slug,
        status: 'published' // Only return published pages for public access
      }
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

/**
 * Create a new page
 */
const createPage = async (req, res, next) => {
  try {
    const {
      title,
      slug,
      content,
      status = 'draft',
      menuLocation = 'none',
      metaTitle,
      metaDescription
    } = req.body;

    // Validate required fields
    if (!isRequired(title)) {
      return res.status(400).json({
        error: 'Validation Error',
        message: 'Title is required'
      });
    }

    // Generate slug if not provided
    const finalSlug = slug || slugify(title);

    // Check if slug already exists
    const existingPage = await Page.findOne({ where: { slug: finalSlug } });
    if (existingPage) {
      return res.status(400).json({
        error: 'Validation Error',
        message: 'A page with this slug already exists'
      });
    }

    // Create page
    const page = await Page.create({
      title,
      slug: finalSlug,
      content,
      status,
      menuLocation,
      metaTitle,
      metaDescription
    });

    res.status(201).json({
      success: true,
      page
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Update a page
 */
const updatePage = async (req, res, next) => {
  try {
    const { id } = req.params;
    const {
      title,
      slug,
      content,
      status,
      menuLocation,
      metaTitle,
      metaDescription
    } = req.body;

    // Find page
    const page = await Page.findByPk(id);
    if (!page) {
      return res.status(404).json({
        error: 'Not Found',
        message: 'Page not found'
      });
    }

    // Validate title if provided
    if (title !== undefined && !isRequired(title)) {
      return res.status(400).json({
        error: 'Validation Error',
        message: 'Title cannot be empty'
      });
    }

    // Check slug uniqueness only if slug is being changed
    if (slug && slug !== page.slug) {
      const { Op } = require('sequelize');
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

    // Update page - only update fields that are provided and changed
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
    if (metaTitle !== undefined && metaTitle !== page.metaTitle) {
      updateData.metaTitle = metaTitle;
      fieldsToUpdate.push('metaTitle');
    }
    if (metaDescription !== undefined && metaDescription !== page.metaDescription) {
      updateData.metaDescription = metaDescription;
      fieldsToUpdate.push('metaDescription');
    }

    // Only update if there are changes
    if (fieldsToUpdate.length > 0) {
      await page.update(updateData, { fields: fieldsToUpdate });
    }

    res.json({
      success: true,
      page
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Delete a page
 */
const deletePage = async (req, res, next) => {
  try {
    const { id } = req.params;

    // Find page
    const page = await Page.findByPk(id);
    if (!page) {
      return res.status(404).json({
        error: 'Not Found',
        message: 'Page not found'
      });
    }

    // Delete page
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
