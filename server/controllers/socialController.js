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
    const { url, icon , name } = req.body;

    const link = await SocialLink.findByPk(id);

    if (!link) {
      return res.status(404).json({ message: "Link not found" });
    }

    if(!name || !url){
     alert("Name and URL required");
     return;
    }
    
    await link.update({
      name: name ?? link.name,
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

/**
 * Create new social link
 */
const createSocialLink = async (req, res, next) => {
  try {
    const { name, icon, url } = req.body;

    const link = await SocialLink.create({
      name,
      icon,
      url
    });

    res.json({
      success: true,
      link
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Delete social link
 */
const deleteSocialLink = async (req, res, next) => {
  try {
    const { id } = req.params;

    await SocialLink.destroy({
      where: { id }
    });

    res.json({
      success: true
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getSocialLinks,
  updateSocialLink,
  deleteSocialLink,
  createSocialLink

};
