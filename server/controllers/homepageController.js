const { HomepageContent } = require("../models");

const getHomepage = async (req, res, next) => {
  try {
    const content = await HomepageContent.findOne();
    res.json({
      success: true,
      data: content || {},
    });
  } catch (error) {
    next(error);
  }
};

const saveHomepage = async (req, res, next) => {
  try {
    const { content } = req.body;

    let record = await HomepageContent.findOne();

    if (record) {
      record.content = content;
      await record.save();
    } else {
      record = await HomepageContent.create({ content });
    }

    res.json({
      success: true,
      message: "Homepage content saved",
    });
  } catch (error) {
    next(error);
  }
};


module.exports = {
    getHomepage,  saveHomepage
};
