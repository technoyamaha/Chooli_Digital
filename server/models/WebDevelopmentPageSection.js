const { DataTypes } = require("sequelize");

module.exports = (sequelize) => {
  const WebDevelopmentPageSection = sequelize.define(
    "WebDevelopmentPageSection",
    {
      section_key: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true,
      },
      title: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      is_active: {
        type: DataTypes.BOOLEAN,
        defaultValue: true,
      },
      sort_order: {
        type: DataTypes.INTEGER,
        defaultValue: 0,
      },
    },
    {
      tableName: "web_development_page_sections",
      timestamps: true,
      createdAt: "created_at",
      updatedAt: "updated_at",
    }
  );

  WebDevelopmentPageSection.associate = (models) => {
    WebDevelopmentPageSection.hasMany(models.WebDevelopmentPageSectionField, {
      foreignKey: "section_id",
      as: "fields",
      onDelete: "CASCADE",
    });
  };

  return WebDevelopmentPageSection;
};