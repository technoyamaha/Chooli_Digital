const { DataTypes } = require("sequelize");

module.exports = (sequelize) => {
  const ContactPageSectionField = sequelize.define(
    "ContactPageSectionField",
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
      tableName: "contact_page_section_fields",
      timestamps: true,
      createdAt: "created_at",
      updatedAt: "updated_at",
    }
  );

  ContactPageSectionField.associate = (models) => {
    ContactPageSectionField.belongsTo(models.ContactPageSection, {
      foreignKey: "section_id",
    });
  };

  return ContactPageSectionField;
};