const { Tag } = require('../models');
const slugify = require('../utils/slugify');

// Get all tags
const getAllTags = async (req, res, next) => {
  try {
    const tags = await Tag.findAll({
      order: [['name', 'ASC']]
    });

    res.status(200).json({
      success: true,
      tags
    });
  } catch (error) {
    next(error);
  }
};

// Create a new tag
const createTag = async (req, res, next) => {
  try {
    const { name, slug } = req.body;

    // Validate required name
    if (!name || name.trim() === '') {
      const error = new Error('Tag name is required');
      error.statusCode = 400;
      throw error;
    }

    // Auto-generate slug if not provided
    const finalSlug = slug || slugify(name);

    // Create tag
    const tag = await Tag.create({
      name: name.trim(),
      slug: finalSlug
    });

    res.status(201).json({
      success: true,
      tag
    });
  } catch (error) {
    next(error);
  }
};

// Update a tag
const updateTag = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { name, slug } = req.body;

    // Find tag
    const tag = await Tag.findByPk(id);
    if (!tag) {
      const error = new Error('Tag not found');
      error.statusCode = 404;
      throw error;
    }

    // Validate name if provided
    if (name !== undefined && name.trim() === '') {
      const error = new Error('Tag name cannot be empty');
      error.statusCode = 400;
      throw error;
    }

    // Update fields
    if (name !== undefined) {
      tag.name = name.trim();
    }
    if (slug !== undefined) {
      tag.slug = slug;
    }

    await tag.save();

    res.status(200).json({
      success: true,
      tag
    });
  } catch (error) {
    next(error);
  }
};

// Delete a tag
const deleteTag = async (req, res, next) => {
  try {
    const { id } = req.params;

    // Find tag
    const tag = await Tag.findByPk(id);
    if (!tag) {
      const error = new Error('Tag not found');
      error.statusCode = 404;
      throw error;
    }

    await tag.destroy();

    res.status(200).json({
      success: true,
      message: 'Tag deleted successfully'
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getAllTags,
  createTag,
  updateTag,
  deleteTag
};
