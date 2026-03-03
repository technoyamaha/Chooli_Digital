const { Category } = require('../models');
const slugify = require('../utils/slugify');

// Get all categories
const getAllCategories = async (req, res, next) => {
  try {
    const categories = await Category.findAll({
      order: [['name', 'ASC']]
    });

    res.status(200).json({
      success: true,
      categories
    });
  } catch (error) {
    next(error);
  }
};

// Create a new category
const createCategory = async (req, res, next) => {
  try {
    const { name, slug } = req.body;

    // Validate required name
    if (!name || name.trim() === '') {
      const error = new Error('Category name is required');
      error.statusCode = 400;
      throw error;
    }

    // Auto-generate slug if not provided
    const finalSlug = slug || slugify(name);

    // Create category
    const category = await Category.create({
      name: name.trim(),
      slug: finalSlug
    });

    res.status(201).json({
      success: true,
      category
    });
  } catch (error) {
    next(error);
  }
};

// Update a category
const updateCategory = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { name, slug } = req.body;

    // Find category
    const category = await Category.findByPk(id);
    if (!category) {
      const error = new Error('Category not found');
      error.statusCode = 404;
      throw error;
    }

    // Validate name if provided
    if (name !== undefined && name.trim() === '') {
      const error = new Error('Category name cannot be empty');
      error.statusCode = 400;
      throw error;
    }

    // Update fields
    if (name !== undefined) {
      category.name = name.trim();
    }
    if (slug !== undefined) {
      category.slug = slug;
    }

    await category.save();

    res.status(200).json({
      success: true,
      category
    });
  } catch (error) {
    next(error);
  }
};

// Delete a category
const deleteCategory = async (req, res, next) => {
  try {
    const { id } = req.params;

    // Find category
    const category = await Category.findByPk(id);
    if (!category) {
      const error = new Error('Category not found');
      error.statusCode = 404;
      throw error;
    }

    await category.destroy();

    res.status(200).json({
      success: true,
      message: 'Category deleted successfully'
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getAllCategories,
  createCategory,
  updateCategory,
  deleteCategory
};
