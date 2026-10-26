const { DataTypes } = require('sequelize');

module.exports = (sequelize) => sequelize.define('DynamicForm', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  name: { type: DataTypes.STRING(150), allowNull: false },
  active: { type: DataTypes.BOOLEAN, allowNull: false, defaultValue: false },
  config: {
    type: DataTypes.JSON,
    allowNull: false,
    get() {
      let value = this.getDataValue('config');
      // Some MySQL/MariaDB setups return JSON columns as strings.
      for (let depth = 0; typeof value === 'string' && depth < 3; depth++) {
        try { value = JSON.parse(value); } catch { return null; }
      }
      return value && typeof value === 'object' && !Array.isArray(value) ? value : null;
    },
  },
}, { tableName: 'dynamic_forms', timestamps: true, underscored: true });
