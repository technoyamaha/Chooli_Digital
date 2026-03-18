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
/**
 * Create a new comment (guests and authenticated users)
 */
const createComment = async (req, res, next) => {
  try {
    const { postId, content, guestName, guestEmail } = req.body;

    if (!isRequired(content)) {
      return res.status(400).json({ error: 'Validation Error', message: 'Comment content is required' });
    }

    if (!postId) {
      return res.status(400).json({ error: 'Validation Error', message: 'Post ID is required' });
    }

    // Guest must provide name
    if (!req.user && !isRequired(guestName)) {
      return res.status(400).json({ error: 'Validation Error', message: 'Name is required' });
    }

    const post = await Post.findByPk(postId);
    if (!post) {
      return res.status(404).json({ error: 'Not Found', message: 'Post not found' });
    }

    const comment = await Comment.create({
      postId,
      userId: req.user ? req.user.id : null,
      guestName: req.user ? null : guestName,
      guestEmail: req.user ? null : (guestEmail || null),
      content,
      status: 'pending'
    });

    const createdComment = await Comment.findByPk(comment.id, {
      include: [{ model: User, as: 'author', attributes: ['id', 'name', 'email'] }]
    });

    res.status(201).json({ success: true, comment: createdComment });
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
