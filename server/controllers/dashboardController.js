const { Post, User, Comment } = require('../models');

/**
 * Get dashboard statistics (count posts, users, comments)
 */
const getDashboardStats = async (req, res, next) => {
  try {
    // Count all posts
    const totalPosts = await Post.count();

    // Count all users
    const totalUsers = await User.count();

    // Count all comments
    const totalComments = await Comment.count();

    res.json({
      success: true,
      stats: {
        totalPosts,
        totalUsers,
        totalComments
      }
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getDashboardStats
};
