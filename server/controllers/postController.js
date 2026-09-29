const { Post, Page, User, Category, Tag, Comment } = require("../models");
const { HomepageSection, HomepageSectionField } = require("../models");
const { Op } = require("sequelize");
const slugify = require("../utils/slugify");
const { isRequired } = require("../utils/validators");

/**
 * Get all posts with pagination and filtering
 */
const getAllPosts = async (req, res, next) => {
  try {
    const { page = 1, limit = 10, status, authorId, search } = req.query;
    const offset = (page - 1) * limit;

    // Build where clause
    const where = {};
    if (status) {
      where.status = status;
    }
    if (authorId) {
      where.authorId = authorId;
    }
    if (search?.trim()) {
      const searchTerm = `%${search.trim()}%`;
      where[Op.or] = [
        { title: { [Op.like]: searchTerm } },
        { slug: { [Op.like]: searchTerm } },
        { metaTitle: { [Op.like]: searchTerm } },
      ];
    }

    // Query posts with associations
    const { count, rows: posts } = await Post.findAndCountAll({
      where,
      limit: parseInt(limit),
      offset: parseInt(offset),
      include: [
        {
          model: User,
          as: "author",
          attributes: ["id", "name", "email"],
        },
        {
          model: Category,
          as: "categories",
          attributes: ["id", "name", "slug"],
          through: { attributes: [] },
        },
        {
          model: Tag,
          as: "tags",
          attributes: ["id", "name", "slug"],
          through: { attributes: [] },
        },
      ],
      order: [["createdAt", "DESC"]],
    });

    res.json({
      success: true,
      // posts,
      posts: posts.map((p) => ({
        ...p.toJSON(),
        keywords: p.keywords || "",
      })),
      totalPages: Math.ceil(count / limit),
      currentPage: parseInt(page),
      totalPosts: count,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Get post by slug
 */
const getPostBySlug = async (req, res, next) => {
  try {
    const { slug } = req.params;

    const post = await Post.findOne({
      where: { slug },
      include: [
        {
          model: User,
          as: "author",
          attributes: ["id", "name", "email"],
        },
        {
          model: Category,
          as: "categories",
          attributes: ["id", "name", "slug"],
          through: { attributes: [] },
        },
        {
          model: Tag,
          as: "tags",
          attributes: ["id", "name", "slug"],
          through: { attributes: [] },
        },
        {
          model: Comment,
          as: "comments",
          where: { status: "approved" },
          required: false,
          include: [
            {
              model: User,
              as: "author",
              attributes: ["id", "name"],
            },
          ],
        },
      ],
    });

    if (!post) {
      return res.status(404).json({
        error: "Not Found",
        message: "Post not found",
      });
    }

    // sourav
    const rawPost = post.toJSON();

    let parsedFaq = [];

    if (rawPost.faq) {
      try {
        parsedFaq = JSON.parse(rawPost.faq);

        if (typeof parsedFaq === "string") {
          parsedFaq = JSON.parse(parsedFaq);
        }
      } catch (err) {
        parsedFaq = [];
      }
    }

    delete rawPost.faq;

    res.json({
      success: true,
      // post
      post: {
        ...post.toJSON(),

        keywords: post.keywords || "",
        faq: parsedFaq,
      },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Get post by ID
 */
const getPostByIdOLD = async (req, res, next) => {
  try {
    const { id } = req.params;

    const post = await Post.findByPk(id, {
      include: [
        {
          model: User,
          as: "author",
          attributes: ["id", "name", "email"],
        },
        {
          model: Category,
          as: "categories",
          attributes: ["id", "name", "slug"],
          through: { attributes: [] },
        },
        {
          model: Tag,
          as: "tags",
          attributes: ["id", "name", "slug"],
          through: { attributes: [] },
        },
      ],
    });

    if (!post) {
      return res.status(404).json({
        error: "Not Found",
        message: "Post not found",
      });
    }

    // sourav
    const rawPost = post.toJSON();

    let parsedFaq = [];

    if (rawPost.faq) {
      try {
        parsedFaq = JSON.parse(rawPost.faq);

        if (typeof parsedFaq === "string") {
          parsedFaq = JSON.parse(parsedFaq);
        }
      } catch (err) {
        parsedFaq = [];
      }
    }

    res.json({
      success: true,
      // post
      // sourav
      post: {
        ...post.toJSON(),
        keywords: post.keywords || "",
        faq: parsedFaq,
      },
    });
  } catch (error) {
    next(error);
  }
};

const getPostById = async (req, res, next) => {
  try {
    const { id } = req.params;

    const post = await Post.findByPk(id, {
      include: [
        {
          model: User,
          as: "author",
          attributes: ["id", "name", "email"],
        },
        {
          model: Category,
          as: "categories",
          attributes: ["id", "name", "slug"],
          through: { attributes: [] },
        },
        {
          model: Tag,
          as: "tags",
          attributes: ["id", "name", "slug"],
          through: { attributes: [] },
        },
      ],
    });

    if (!post) {
      return res.status(404).json({
        error: "Not Found",
        message: "Post not found",
      });
    }

    const rawPost = post.toJSON();

    let parsedFaq = [];

    if (rawPost.faq) {
      try {
        parsedFaq = JSON.parse(rawPost.faq);

        if (typeof parsedFaq === "string") {
          parsedFaq = JSON.parse(parsedFaq);
        }
      } catch (err) {
        parsedFaq = [];
      }
    }

    delete rawPost.faq; // ⭐ VERY IMPORTANT

    res.json({
      success: true,
      post: {
        ...rawPost,
        keywords: rawPost.keywords || "",
        faq: parsedFaq,
      },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Create a new post
 */
const createPost = async (req, res, next) => {
  try {
    const {
      title,
      slug,
      content,
      excerpt,
      featuredImage,
      status = "draft",
      noindex = false,
      metaTitle,
      metaDescription,
      keywords,
      categoryIds,
      tagIds,

      faq,
    } = req.body;

    // Validate required fields
    if (!isRequired(title)) {
      return res.status(400).json({
        error: "Validation Error",
        message: "Title is required",
      });
    }

    // Generate slug if not provided
    const finalSlug = slug || slugify(title);

    // Validate slug is not empty
    if (!finalSlug || finalSlug.trim().length === 0) {
      return res.status(400).json({
        error: "Validation Error",
        message: "Title must contain valid characters for URL slug generation",
      });
    }

    // Check if slug already exists
    const existingPost = await Post.findOne({ where: { slug: finalSlug } });
    if (existingPost) {
      return res.status(400).json({
        error: "Validation Error",
        message: "A post with this slug already exists",
      });
    }

    const existingPage = await Page.findOne({ where: { slug: finalSlug } });
    if (existingPage) {
      return res.status(400).json({
        error: "Validation Error",
        message: "This slug is already used by a page",
      });
    }

    // Create post
    const post = await Post.create({
      title,
      slug: finalSlug,
      content,
      excerpt,
      featuredImage,
      status,
      noindex: Boolean(noindex),
      metaTitle,
      metaDescription,
      keywords: keywords || null,
      authorId: req.user.id,

      faq: faq ? JSON.stringify(faq) : null,
    });

    // Associate categories
    if (categoryIds && Array.isArray(categoryIds) && categoryIds.length > 0) {
      await post.setCategories(categoryIds);
    }

    // Associate tags
    if (tagIds && Array.isArray(tagIds) && tagIds.length > 0) {
      await post.setTags(tagIds);
    }

    // Fetch post with associations
    const createdPost = await Post.findByPk(post.id, {
      include: [
        {
          model: User,
          as: "author",
          attributes: ["id", "name", "email"],
        },
        {
          model: Category,
          as: "categories",
          attributes: ["id", "name", "slug"],
          through: { attributes: [] },
        },
        {
          model: Tag,
          as: "tags",
          attributes: ["id", "name", "slug"],
          through: { attributes: [] },
        },
      ],
    });

    res.status(201).json({
      success: true,
      post: createdPost,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Update a post
 */
const updatePost = async (req, res, next) => {
  try {
    const { id } = req.params;
    const {
      title,
      slug,
      content,
      excerpt,
      featuredImage,
      status,
      noindex,
      metaTitle,
      metaDescription,
      keywords,
      categoryIds,
      tagIds,

      faq,
    } = req.body;

    // Find post
    const post = await Post.findByPk(id);
    if (!post) {
      return res.status(404).json({
        error: "Not Found",
        message: "Post not found",
      });
    }

    // Check ownership (Authors can only edit their own posts)
    if (req.user.role === "Author" && post.authorId !== req.user.id) {
      return res.status(403).json({
        error: "Authorization Error",
        message: "You can only edit your own posts",
      });
    }

    // Validate title if provided
    if (title !== undefined && !isRequired(title)) {
      return res.status(400).json({
        error: "Validation Error",
        message: "Title cannot be empty",
      });
    }

    // Check slug uniqueness if changed
    if (slug && slug !== post.slug) {
      const existingPost = await Post.findOne({ where: { slug } });
      if (existingPost) {
        return res.status(400).json({
          error: "Validation Error",
          message: "A post with this slug already exists",
        });
      }

      const existingPage = await Page.findOne({ where: { slug } });
      if (existingPage) {
        return res.status(400).json({
          error: "Validation Error",
          message: "This slug is already used by a page",
        });
      }
    }

    // Update post
    await post.update({
      title: title !== undefined ? title : post.title,
      slug: slug !== undefined ? slug : post.slug,
      content: content !== undefined ? content : post.content,
      excerpt: excerpt !== undefined ? excerpt : post.excerpt,
      // sourav
      featuredImage:
        typeof featuredImage !== "undefined"
          ? featuredImage
          : post.featuredImage,
      // featuredImage: featuredImage !== undefined ? featuredImage : post.featuredImage,
      status: status !== undefined ? status : post.status,
      noindex: noindex !== undefined ? Boolean(noindex) : post.noindex,
      metaTitle: metaTitle !== undefined ? metaTitle : post.metaTitle,
      metaDescription:
        metaDescription !== undefined ? metaDescription : post.metaDescription,
      keywords: keywords !== undefined ? keywords : post.keywords,

      faq: Array.isArray(faq) ? JSON.stringify(faq) : post.faq,
    });

    // Update categories if provided
    if (categoryIds !== undefined && Array.isArray(categoryIds)) {
      await post.setCategories(categoryIds);
    }

    // Update tags if provided
    if (tagIds !== undefined && Array.isArray(tagIds)) {
      await post.setTags(tagIds);
    }

    // Fetch updated post with associations
    const updatedPost = await Post.findByPk(post.id, {
      include: [
        {
          model: User,
          as: "author",
          attributes: ["id", "name", "email"],
        },
        {
          model: Category,
          as: "categories",
          attributes: ["id", "name", "slug"],
          through: { attributes: [] },
        },
        {
          model: Tag,
          as: "tags",
          attributes: ["id", "name", "slug"],
          through: { attributes: [] },
        },
      ],
    });

    res.json({
      success: true,
      post: updatedPost,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Delete a post
 */
const deletePost = async (req, res, next) => {
  try {
    const { id } = req.params;

    // Find post
    const post = await Post.findByPk(id);
    if (!post) {
      return res.status(404).json({
        error: "Not Found",
        message: "Post not found",
      });
    }

    // Check ownership (Authors can only delete their own posts)
    if (req.user.role === "Author" && post.authorId !== req.user.id) {
      return res.status(403).json({
        error: "Authorization Error",
        message: "You can only delete your own posts",
      });
    }

    // Delete post (associations will be handled by cascade)
    await post.destroy();

    res.json({
      success: true,
      message: "Post deleted successfully",
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Get recent posts for homepage (10 most recent published posts)
 */
const getRecentPostsOLD = async (req, res, next) => {
  try {
    const posts = await Post.findAll({
      where: { status: "published" },
      limit: 10,
      include: [
        {
          model: User,
          as: "author",
          attributes: ["id", "name", "email"],
        },
        {
          model: Category,
          as: "categories",
          attributes: ["id", "name", "slug"],
          through: { attributes: [] },
        },
        {
          model: Tag,
          as: "tags",
          attributes: ["id", "name", "slug"],
          through: { attributes: [] },
        },
        {
          model: Comment,
          as: "comments",
          where: { status: "approved" },
          required: false,
          attributes: ["id"],
        },
      ],
      order: [["createdAt", "DESC"]],
    });

    res.json({
      success: true,
      posts,
    });
  } catch (error) {
    next(error);
  }
};

const getRecentPosts = async (req, res, next) => {
  try {
    const posts = await Post.findAll({
      where: { status: "published" },
      limit: 3,
      include: [
        {
          model: User,
          as: "author",
          attributes: ["id", "name", "email"],
        },
        {
          model: Category,
          as: "categories",
          attributes: ["id", "name", "slug"],
          through: { attributes: [] },
        },
        {
          model: Tag,
          as: "tags",
          attributes: ["id", "name", "slug"],
          through: { attributes: [] },
        },
        {
          model: Comment,
          as: "comments",
          where: { status: "approved" },
          required: false,
          attributes: ["id"],
        },
      ],
      order: [["createdAt", "DESC"]],
    });

    // Fetch Homepage Sections
    const homepageSections = await HomepageSection.findAll({
      include: [{ model: HomepageSectionField, as: "fields" }],
      order: [["sort_order", "ASC"]],
    });

    const homepage_content = [
      {
        type: "sections",
        data: homepageSections,
      },
    ];

    res.json({
      success: true,
      posts,
      homepage_content,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Get posts by category slug
 */
const getPostsByCategory = async (req, res, next) => {
  try {
    const { slug } = req.params;
    const { page = 1, limit = 10 } = req.query;
    const offset = (page - 1) * limit;

    // Find category by slug
    const category = await Category.findOne({ where: { slug } });
    if (!category) {
      return res.status(404).json({
        error: "Not Found",
        message: "Category not found",
      });
    }

    // Get posts for this category
    const { count, rows: posts } = await Post.findAndCountAll({
      where: { status: "published" },
      limit: parseInt(limit),
      offset: parseInt(offset),
      include: [
        {
          model: User,
          as: "author",
          attributes: ["id", "name", "email"],
        },
        {
          model: Category,
          as: "categories",
          attributes: ["id", "name", "slug"],
          through: { attributes: [] },
          where: { id: category.id },
        },
        {
          model: Tag,
          as: "tags",
          attributes: ["id", "name", "slug"],
          through: { attributes: [] },
        },
        {
          model: Comment,
          as: "comments",
          where: { status: "approved" },
          required: false,
          include: [
            {
              model: User,
              as: "author",
              attributes: ["id", "name"],
            },
          ],
        },
      ],
      order: [["createdAt", "DESC"]],
    });

    res.json({
      success: true,
      category: {
        id: category.id,
        name: category.name,
        slug: category.slug,
      },
      posts,
      totalPages: Math.ceil(count / limit),
      currentPage: parseInt(page),
      totalPosts: count,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getAllPosts,
  getPostBySlug,
  getPostById,
  createPost,
  updatePost,
  deletePost,
  getRecentPosts,
  getPostsByCategory,
};
