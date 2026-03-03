const { DataTypes } = require("sequelize");

module.exports = (sequelize) => {
  const HomepageSection = sequelize.define(
    "HomepageSection",
     {
      section_key: {
        type: DataTypes.STRING,
        unique: true,
        allowNull: false,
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
      tableName: "homepage_sections",
      timestamps: true,
      createdAt: "created_at",
      updatedAt: "updated_at",
    }
  );

  HomepageSection.associate = (models) => {
    HomepageSection.hasMany(models.HomepageSectionField, {
      foreignKey: "section_id",
      as: "fields",
      onDelete: "CASCADE",
    });
  };

  return HomepageSection;
};


