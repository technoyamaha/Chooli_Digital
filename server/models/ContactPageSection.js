const { DataTypes } = require("sequelize");

module.exports = (sequelize) => {
  const ContactPageSection = sequelize.define(
    "ContactPageSection",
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
      tableName: "contact_page_sections",
      timestamps: true,
      createdAt: "created_at",
      updatedAt: "updated_at",
    }
  );

  ContactPageSection.associate = (models) => {
    ContactPageSection.hasMany(models.ContactPageSectionField, {
      foreignKey: "section_id",
      as: "fields",
      onDelete: "CASCADE",
    });
  };

  return ContactPageSection;
};