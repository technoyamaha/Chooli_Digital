const { DataTypes } = require('sequelize');

module.exports = (sequelize) => sequelize.define('DynamicForm', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  name: { type: DataTypes.STRING(150), allowNull: false },
  active: { type: DataTypes.BOOLEAN, allowNull: false, defaultValue: false },
  config: { type: DataTypes.JSON, allowNull: false },
}, { tableName: 'dynamic_forms', timestamps: true, underscored: true });
