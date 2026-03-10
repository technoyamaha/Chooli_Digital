const { DataTypes } = require("sequelize");

module.exports = (sequelize) => {
  const ServicePageSectionField = sequelize.define(
    "ServicePageSectionField",
    {
      section_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },

      field_key: DataTypes.STRING,

      field_value: DataTypes.TEXT,

      field_type: {
        type: DataTypes.STRING,
        defaultValue: "text",
      },
    },
    {
      tableName: "service_page_section_fields",
      timestamps: true,
      createdAt: "created_at",
      updatedAt: "updated_at",
    }
  );

  ServicePageSectionField.associate = (models) => {
    ServicePageSectionField.belongsTo(models.ServicePageSection, {
      foreignKey: "section_id",
    });
  };

  return ServicePageSectionField;
};