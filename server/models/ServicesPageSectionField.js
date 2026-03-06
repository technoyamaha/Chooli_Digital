const { DataTypes } = require("sequelize");

module.exports = (sequelize) => {
  const ServicesPageSectionField = sequelize.define(
    "ServicesPageSectionField",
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
      tableName: "services_page_section_fields",
      timestamps: true,
      createdAt: "created_at",
      updatedAt: "updated_at",
    }
  );

  ServicesPageSectionField.associate = (models) => {
    ServicesPageSectionField.belongsTo(models.ServicesPageSection, {
      foreignKey: "section_id",
    });
  };

  return ServicesPageSectionField;
};