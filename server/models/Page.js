const { DataTypes } = require("sequelize");

module.exports = (sequelize) => {
  const Page = sequelize.define(
    "Page",
    {
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },
      title: {
        type: DataTypes.STRING(255),
        allowNull: false,
      },
      slug: {
        type: DataTypes.STRING(255),
        allowNull: false,
        unique: true,
      },
      content: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      status: {
        type: DataTypes.ENUM("draft", "published"),
        defaultValue: "draft",
        allowNull: false,
      },
      menuLocation: {
        type: DataTypes.ENUM("none", "header", "footer"),
        defaultValue: "none",
        allowNull: false,
        field: "menu_location",
      },
      metaTitle: {
        type: DataTypes.STRING(255),
        allowNull: true,
        field: "meta_title",
      },
      metaDescription: {
        type: DataTypes.TEXT,
        allowNull: true,
        field: "meta_description",
      },
      template: {
        type: DataTypes.ENUM("normal", "service"),
        allowNull: false,
        defaultValue: "normal",
        field: "template",
      },
      pageType: {
        type: DataTypes.ENUM("none", "parent", "child"),
        allowNull: false,
        defaultValue: "none",
        field: "page_type",
      },
      parentId: {
        type: DataTypes.INTEGER,
        allowNull: true,
        field: "parent_id",
      },
      priority: {
        type: DataTypes.INTEGER,
        allowNull: false,
        defaultValue: 0,
      },
    },
    {
      tableName: "pages",
      timestamps: true,
      underscored: true,
    },
  );

  return Page;
};
