const { DataTypes } = require("sequelize");

module.exports = (sequelize) => {
  const Post = sequelize.define(
    "Post",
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
      excerpt: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      featuredImage: {
        type: DataTypes.STRING(500),
        allowNull: true,
        field: "featured_image",
      },
      status: {
        type: DataTypes.ENUM("draft", "published"),
        defaultValue: "draft",
        allowNull: false,
      },
      noindex: {
        type: DataTypes.BOOLEAN,
        defaultValue: false,
        allowNull: false,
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
      keywords: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      authorId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        field: "author_id",
        references: {
          model: "users",
          key: "id",
        },
      },
      // faqTitle: {
      //   type: DataTypes.TEXT,
      //   allowNull: true,
      //   field: "faq_title",
      // },
      faq: {
        type: DataTypes.JSON,
        allowNull: true,
      },
    },
    {
      tableName: "posts",
      timestamps: true,
      underscored: true,
    },
  );

  return Post;
};
