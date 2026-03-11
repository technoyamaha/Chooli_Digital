const { DataTypes } = require("sequelize");

module.exports = (sequelize) => {
 const SubServicePageSection = sequelize.define("SubServicePageSection",
    {
      page_slug: {
        type: DataTypes.STRING,
        allowNull: false,
      },

      section_key: {
        type: DataTypes.STRING,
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
      tableName: "sub_service_page_sections",
      timestamps: true,
      createdAt: "created_at",
      updatedAt: "updated_at",
    }
  );

  SubServicePageSection.associate = (models) => {
    SubServicePageSection.hasMany(models.SubServicePageSectionField, {
      foreignKey: "section_id",
      as: "fields",
      onDelete: "CASCADE",
    });
  };

  return SubServicePageSection;
};