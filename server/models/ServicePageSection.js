const { DataTypes } = require("sequelize");

module.exports = (sequelize) => {
  const ServicePageSection = sequelize.define(
    "ServicePageSection",
    {
      page_slug: {
        type: DataTypes.STRING,
        allowNull: false,
      },

      section_key: {
        type: DataTypes.STRING,
        allowNull: false,
      },

      title: DataTypes.STRING,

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
      tableName: "service_page_sections",
      timestamps: true,
      createdAt: "created_at",
      updatedAt: "updated_at",
    }
  );

  ServicePageSection.associate = (models) => {
    ServicePageSection.hasMany(models.ServicePageSectionField, {
      foreignKey: "section_id",
      as: "fields",
      onDelete: "CASCADE",
    });
  };

  return ServicePageSection;
};