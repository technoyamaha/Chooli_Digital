const { DataTypes } = require("sequelize");

module.exports = (sequelize) => {
  const AboutPageSection = sequelize.define(
    "AboutPageSection",
    {
      section_key: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true,
      },

      title: {
        type: DataTypes.STRING,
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
      tableName: "about_page_sections",
      timestamps: true,
      createdAt: "created_at",
      updatedAt: "updated_at",
    }
  );

  AboutPageSection.associate = (models) => {
    AboutPageSection.hasMany(models.AboutPageSectionField, {
      foreignKey: "section_id",
      as: "fields",
      onDelete: "CASCADE",
    });
  };

  return AboutPageSection;
};