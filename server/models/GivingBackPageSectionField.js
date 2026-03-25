const { DataTypes } = require("sequelize");

module.exports = (sequelize) => {
  const GivingBackPageSectionField = sequelize.define(
    "GivingBackPageSectionField",
    {
      section_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },

      field_key: {
        type: DataTypes.STRING,
      },

      field_value: {
        type: DataTypes.TEXT,
      },

      field_type: {
        type: DataTypes.STRING,
        defaultValue: "text",
      },
    },
    {
      tableName: "giving_back_page_section_fields",
      timestamps: true,
      createdAt: "created_at",
      updatedAt: "updated_at",
    }
  );

  GivingBackPageSectionField.associate = (models) => {
    GivingBackPageSectionField.belongsTo(models.GivingBackPageSection, {
      foreignKey: "section_id",
    });
  };

  return GivingBackPageSectionField;
};