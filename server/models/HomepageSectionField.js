const { DataTypes } = require("sequelize");

module.exports = (sequelize) => {
    const HomepageSectionField = sequelize.define(
    "HomepageSectionField",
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
      tableName: "homepage_section_fields",
      timestamps: true,
      createdAt: "created_at",
      updatedAt: "updated_at",
    }
  );

  HomepageSectionField.associate = (models) => {
    HomepageSectionField.belongsTo(models.HomepageSection, {
      foreignKey: "section_id",
    });
  };

  return HomepageSectionField;
};


