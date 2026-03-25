const { DataTypes } = require("sequelize");

module.exports = (sequelize) => {
  const GivingBackPageSection = sequelize.define(
    "GivingBackPageSection",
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
      tableName: "giving_back_page_sections",
      timestamps: true,
      createdAt: "created_at",
      updatedAt: "updated_at",
    }
  );

  GivingBackPageSection.associate = (models) => {
    GivingBackPageSection.hasMany(models.GivingBackPageSectionField, {
      foreignKey: "section_id",
      as: "fields",
      onDelete: "CASCADE",
    });
  };

  return GivingBackPageSection;
};