const { DataTypes } = require("sequelize");

module.exports = (sequelize) => {
  const Setting = sequelize.define(
    "Setting",
    {
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },
      siteTitle: {
        type: DataTypes.STRING(255),
        defaultValue: "Chooli Digital",
        field: "site_title",
      },
      siteDescription: {
        type: DataTypes.TEXT,
        allowNull: true,
        field: "site_description",
      },
      siteButtonText: {
        type: DataTypes.STRING(255),
        allowNull: true,
        field: "site_button_text",
      },
      siteButtonUrl: {
        type: DataTypes.STRING(255),
        allowNull: true,
        field: "site_button_url",
      },
      activeTheme: {
        type: DataTypes.STRING(100),
        defaultValue: "default",
        field: "active_theme",
      },

      contactPhone: {
        type: DataTypes.STRING(50),
        allowNull: true,
        field: "contact_phone",
      },
      contactEmail: {
        type: DataTypes.STRING(150),
        allowNull: true,
        field: "contact_email",
      },
      whatsappTooltip: {
        type: DataTypes.STRING(255),
        allowNull: true,
        field: "whatsapp_tooltip",
      },
      phoneTooltip: {
        type: DataTypes.STRING(255),
        allowNull: true,
        field: "phone_tooltip",
      },
      emailTooltip: {
        type: DataTypes.STRING(255),
        allowNull: true,
        field: "email_tooltip",
      },
      bannerImage: {
        type: DataTypes.STRING,
        allowNull: true,
        field: "banner_image",
      },
      logoImage: {
        type: DataTypes.STRING,
        allowNull: true,
        field: "logo_image",
      },
      footerLogo: {
        type: DataTypes.STRING,
        allowNull: true,
        field: "footer_logo",
      },
      innerPagesBanner: {
        type: DataTypes.STRING,
        allowNull: true,
        field: "inner_pages_banner",
      },
      mobileInnerBanner: {
        type: DataTypes.STRING,
        allowNull: true,
        field: "mobile_inner_banner",
      },
      headerScripts: {
        type: DataTypes.TEXT("long"),
        allowNull: true,
        field: "header_scripts",
      },
      preFooterCtaText: {
        type: DataTypes.TEXT,
        allowNull: true,
        field: "pre_footer_cta_text",
      },
      preFooterCtaButtonText: {
        type: DataTypes.STRING(255),
        allowNull: true,
        field: "pre_footer_cta_button_text",
      },
      preFooterCtaButtonUrl: {
        type: DataTypes.STRING(255),
        allowNull: true,
        field: "pre_footer_cta_button_url",
      },
    },
    {
      tableName: "settings",
      timestamps: true,
      underscored: true,
    },
  );

  return Setting;
};
