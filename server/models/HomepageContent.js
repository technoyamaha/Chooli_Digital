const { DataTypes } = require("sequelize");

module.exports = (sequelize) => {
  const HomepageContent = sequelize.define(
    "HomepageContent",
    {
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },
      content: {
        type: DataTypes.JSON,
        allowNull: false,
      },
    },
    {
      tableName: "homepage_content",
      timestamps: true,
      underscored: true,
    }
  );

  return HomepageContent;
};
