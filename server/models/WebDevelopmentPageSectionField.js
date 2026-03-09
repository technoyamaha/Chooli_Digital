const { DataTypes } = require("sequelize");

module.exports = (sequelize) => {
  const WebDevelopmentPageSectionField = sequelize.define(
    "WebDevelopmentPageSectionField",
    {
      section_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      field_key: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      field_value: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      field_type: {
        type: DataTypes.STRING,
        defaultValue: "text",
      },
    },
    {
      tableName: "web_development_page_section_fields",
      timestamps: true,
      createdAt: "created_at",
      updatedAt: "updated_at",
    }
  );

  WebDevelopmentPageSectionField.associate = (models) => {
    WebDevelopmentPageSectionField.belongsTo(models.WebDevelopmentPageSection, {
      foreignKey: "section_id",
    });
  };

  return WebDevelopmentPageSectionField;
};