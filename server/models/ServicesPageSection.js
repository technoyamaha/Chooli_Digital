const { DataTypes } = require("sequelize");

module.exports = (sequelize) => {
 const MainServicePageSection = sequelize.define("MainServicePageSection",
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
      tableName: "main_service_page_sections",
      timestamps: true,
      createdAt: "created_at",
      updatedAt: "updated_at",
    }
  );

  MainServicePageSection.associate = (models) => {
    MainServicePageSection.hasMany(models.MainServicePageSectionField, {
      foreignKey: "section_id",
      as: "fields",
      onDelete: "CASCADE",
    });
  };

  return MainServicePageSection;
};