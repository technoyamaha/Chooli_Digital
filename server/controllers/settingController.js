const { Setting } = require("../models");
const { isRequired } = require("../utils/validators");

const getSettings = async (req, res, next) => {
  try {
    let settings = await Setting.findOne();

    if (!settings) {
      settings = await Setting.create({
        siteTitle: "Chooli Digital",
        siteDescription: "A modern CMS built with React and Node.js",
        activeTheme: "default",
            
      });
    }

    res.json({
      success: true,
      settings: {
        siteTitle: settings.siteTitle,
        siteDescription: settings.siteDescription,
        siteButtonText: settings.siteButtonText,
        siteButtonUrl: settings.siteButtonUrl,
        activeTheme: settings.activeTheme,
        footerDescription: settings.footerDescription,
        contactDescription: settings.contactDescription,
        bannerImage: settings.bannerImage,
        logoImage: settings.logoImage,
        footerLogo: settings.footerLogo,
        innerPagesBanner: settings.innerPagesBanner,
        mobileInnerBanner: settings.mobileInnerBanner,   
        contactPhone: settings.contactPhone,
        contactEmail: settings.contactEmail,
        whatsappTooltip: settings.whatsappTooltip,
        phoneTooltip: settings.phoneTooltip,
        emailTooltip: settings.emailTooltip,
        headerScripts: settings.headerScripts
          ? JSON.parse(settings.headerScripts)
          : [],
        preFooterCtaText: settings.preFooterCtaText,
        preFooterCtaButtonText: settings.preFooterCtaButtonText,
        preFooterCtaButtonUrl: settings.preFooterCtaButtonUrl,
      },
    });
  } catch (error) {
    next(error);
  }
};

// sourav
const updateSettings = async (req, res, next) => {
  try {
    const {
      siteTitle,
      siteDescription,
      siteButtonText,
      siteButtonUrl,
      activeTheme,
      footerDescription,
      contactPhone,
      contactEmail,
      whatsappTooltip,
      phoneTooltip,
      emailTooltip,
      contactDescription,
      bannerImage,
      logoImage,
      innerPagesBanner,
      footerLogo,
      headerScripts,
      preFooterCtaText,
      preFooterCtaButtonText,
      preFooterCtaButtonUrl,
      mobileInnerBanner,
    } = req.body;

    // Get existing settings or create if not exists
    let settings = await Setting.findOne();

    if (!settings) {
      settings = await Setting.create({
        siteTitle: "Chooli Digital",
        siteDescription: "",
        activeTheme: "default",
      });
    }

    // Prepare update data
    const updateData = {};
    if (siteTitle !== undefined) updateData.siteTitle = siteTitle;
    if (siteDescription !== undefined)
      updateData.siteDescription = siteDescription;
    if (activeTheme !== undefined) updateData.activeTheme = activeTheme;
    if (footerDescription !== undefined)
      updateData.footerDescription = footerDescription;
    if (contactPhone !== undefined) updateData.contactPhone = contactPhone;
    if (contactEmail !== undefined) updateData.contactEmail = contactEmail;
    if (whatsappTooltip !== undefined) updateData.whatsappTooltip = whatsappTooltip;
    if (phoneTooltip !== undefined) updateData.phoneTooltip = phoneTooltip;
    if (emailTooltip !== undefined) updateData.emailTooltip = emailTooltip;
    if (bannerImage !== undefined) updateData.bannerImage = bannerImage;
    if (logoImage !== undefined) updateData.logoImage = logoImage;
    if (footerLogo !== undefined) updateData.footerLogo = footerLogo;
    if (headerScripts !== undefined) {
      updateData.headerScripts = JSON.stringify(
        Array.isArray(headerScripts) ? headerScripts : [],
      );
    }
    if (innerPagesBanner !== undefined)
      updateData.innerPagesBanner = innerPagesBanner;
    if (contactDescription !== undefined)
      updateData.contactDescription = contactDescription;
    if (siteButtonText !== undefined)
      updateData.siteButtonText = siteButtonText;
    if (siteButtonUrl !== undefined) updateData.siteButtonUrl = siteButtonUrl;
    if (preFooterCtaText !== undefined)
      updateData.preFooterCtaText = preFooterCtaText;
    if (preFooterCtaButtonText !== undefined)
      updateData.preFooterCtaButtonText = preFooterCtaButtonText;
    if (preFooterCtaButtonUrl !== undefined)
      updateData.preFooterCtaButtonUrl = preFooterCtaButtonUrl;
    if (mobileInnerBanner !== undefined)
      updateData.mobileInnerBanner = mobileInnerBanner;

    // Update settings
    await settings.update(updateData);

    res.json({
      success: true,
      settings: {
        siteTitle: settings.siteTitle,
        siteDescription: settings.siteDescription,
        activeTheme: settings.activeTheme,
        bannerImage: settings.bannerImage,
        logoImage: settings.logoImage,
        footerLogo: settings.footerLogo,
        innerPagesBanner: settings.innerPagesBanner,
        mobileInnerBanner: settings.mobileInnerBanner,
        contactPhone: settings.contactPhone,
        whatsappTooltip: settings.whatsappTooltip,
        phoneTooltip: settings.phoneTooltip,
        emailTooltip: settings.emailTooltip,
        headerScripts: settings.headerScripts
          ? JSON.parse(settings.headerScripts)
          : [],
        contactEmail: settings.contactEmail,
        preFooterCtaText: settings.preFooterCtaText,
        preFooterCtaButtonText: settings.preFooterCtaButtonText,
        preFooterCtaButtonUrl: settings.preFooterCtaButtonUrl,
      },
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getSettings,
  updateSettings,
};
