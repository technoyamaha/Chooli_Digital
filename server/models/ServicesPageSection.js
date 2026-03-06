const { DataTypes } = require("sequelize");

module.exports = (sequelize) => {
  const ServicesPageSection = sequelize.define(
    "ServicesPageSection",
    {
      section_key: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true,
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
      tableName: "services_page_sections",
      timestamps: true,
      createdAt: "created_at",
      updatedAt: "updated_at",
    }
  );

  ServicesPageSection.associate = (models) => {
    ServicesPageSection.hasMany(models.ServicesPageSectionField, {
      foreignKey: "section_id",
      as: "fields",
      onDelete: "CASCADE",
    });
  };

  return ServicesPageSection;
};