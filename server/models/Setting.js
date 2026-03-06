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
        defaultValue: "ReactPress",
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
      footerDescription: {
        type: DataTypes.STRING(255),
        allowNull: true,
        field: "footer_description",
      },
      contactDescription: {
        type: DataTypes.TEXT,
        allowNull: true,
        field: "contact_description",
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
    },
    {
      tableName: "settings",
      timestamps: true,
      underscored: true,
    },
  );

  return Setting;
};
