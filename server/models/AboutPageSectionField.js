const { DataTypes } = require("sequelize");

module.exports = (sequelize) => {
  const AboutPageSectionField = sequelize.define(
    "AboutPageSectionField",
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
      tableName: "about_page_section_fields",
      timestamps: true,
      createdAt: "created_at",
      updatedAt: "updated_at",
    }
  );

  AboutPageSectionField.associate = (models) => {
    AboutPageSectionField.belongsTo(models.AboutPageSection, {
      foreignKey: "section_id",
    });
  };

  return AboutPageSectionField;
};