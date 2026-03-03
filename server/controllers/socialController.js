const { SocialLink } = require('../models');

/**
 * Get all social links
 */
const getSocialLinks = async (req, res, next) => {
  try {
    const links = await SocialLink.findAll({ order: [['id', 'ASC']] });

    res.json({
      success: true,
      links
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Update ONE social link
 */
const updateSocialLink = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { url, icon } = req.body;

    const link = await SocialLink.findByPk(id);

    if (!link) {
      return res.status(404).json({ message: "Link not found" });
    }

    await link.update({
      url: url ?? link.url,
      icon: icon ?? link.icon,
    });

    res.json({
      success: true,
      link
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getSocialLinks,
  updateSocialLink
};
