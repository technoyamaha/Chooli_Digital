const { DataTypes } = require("sequelize");

module.exports = (sequelize) => {
 const SubServicePageSectionField = sequelize.define("SubServicePageSectionField",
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
      tableName: "sub_service_page_section_fields",
      timestamps: true,
      createdAt: "created_at",
      updatedAt: "updated_at",
    }
  );

  SubServicePageSectionField.associate = (models) => {
    SubServicePageSectionField.belongsTo(models.SubServicePageSection, {
      foreignKey: "section_id",
    });
  };

  return SubServicePageSectionField;
};