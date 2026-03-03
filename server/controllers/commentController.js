const { Comment, Post, User } = require('../models');
const { isRequired } = require('../utils/validators');

/**
 * Get all comments with optional status filtering (Editor+ only)
 */
const getAllComments = async (req, res, next) => {
  try {
    const { status } = req.query;

    // Build where clause
    const where = {};
    if (status && status !== 'all') {
      where.status = status;
    }

    // Query comments with user and post info
    const comments = await Comment.findAll({
      where,
      include: [
        {
          model: User,
          as: 'author',
          attributes: ['id', 'name', 'email']
        },
        {
          model: Post,
          as: 'post',
          attributes: ['id', 'title', 'slug']
        }
      ],
      order: [['createdAt', 'DESC']]
    });

    res.json({
      success: true,
      comments
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Get comments by post with optional status filtering
 */
const getCommentsByPost = async (req, res, next) => {
  try {
    const { postId } = req.params;
    const { status } = req.query;

    // Build where clause
    const where = { postId };
    if (status) {
      where.status = status;
    }

    // Query comments with user info
    const comments = await Comment.findAll({
      where,
      include: [
        {
          model: User,
          as: 'author',
          attributes: ['id', 'name', 'email']
        }
      ],
      order: [['createdAt', 'DESC']]
    });

    res.json({
      success: true,
      comments
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Create a new comment (authenticated users only)
 */
const createComment = async (req, res, next) => {
  try {
    const { postId, content } = req.body;

    // Validate required content
    if (!isRequired(content)) {
      return res.status(400).json({
        error: 'Validation Error',
        message: 'Comment content is required'
      });
    }

    // Validate postId is provided
    if (!postId) {
      return res.status(400).json({
        error: 'Validation Error',
        message: 'Post ID is required'
      });
    }

    // Verify post exists
    const post = await Post.findByPk(postId);
    if (!post) {
      return res.status(404).json({
        error: 'Not Found',
        message: 'Post not found'
      });
    }

    // Create comment with pending status
    const comment = await Comment.create({
      postId,
      userId: req.user.id,
      content,
      status: 'pending'
    });

    // Fetch comment with user info
    const createdComment = await Comment.findByPk(comment.id, {
      include: [
        {
          model: User,
          as: 'author',
          attributes: ['id', 'name', 'email']
        }
      ]
    });

    res.status(201).json({
      success: true,
      comment: createdComment
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Update comment status (Editor+ only)
 */
const updateCommentStatus = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    // Validate status
    if (!status || !['pending', 'approved', 'rejected'].includes(status)) {
      return res.status(400).json({
        error: 'Validation Error',
        message: 'Status must be one of: pending, approved, rejected'
      });
    }

    // Find comment
    const comment = await Comment.findByPk(id);
    if (!comment) {
      return res.status(404).json({
        error: 'Not Found',
        message: 'Comment not found'
      });
    }

    // Update status
    await comment.update({ status });

    // Fetch updated comment with user info
    const updatedComment = await Comment.findByPk(comment.id, {
      include: [
        {
          model: User,
          as: 'author',
          attributes: ['id', 'name', 'email']
        }
      ]
    });

    res.json({
      success: true,
      comment: updatedComment
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Delete a comment (Editor+ only)
 */
const deleteComment = async (req, res, next) => {
  try {
    const { id } = req.params;

    // Find comment
    const comment = await Comment.findByPk(id);
    if (!comment) {
      return res.status(404).json({
        error: 'Not Found',
        message: 'Comment not found'
      });
    }

    // Delete comment
    await comment.destroy();

    res.json({
      success: true,
      message: 'Comment deleted successfully'
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getAllComments,
  getCommentsByPost,
  createComment,
  updateCommentStatus,
  deleteComment
};
