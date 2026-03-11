const { DataTypes } = require("sequelize");

module.exports = (sequelize) => {
  const MainServicePageSectionField = sequelize.define("MainServicePageSectionField",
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
      tableName: "main_service_page_section_fields",
      timestamps: true,
      createdAt: "created_at",
      updatedAt: "updated_at",
    }
  );

  MainServicePageSectionField.associate = (models) => {
    MainServicePageSectionField.belongsTo(models.MainServicePageSection, {
      foreignKey: "section_id",
    });
  };

  return MainServicePageSectionField;
};