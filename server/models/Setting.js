const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const Setting = sequelize.define('Setting', {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    siteTitle: {
      type: DataTypes.STRING(255),
      defaultValue: 'ReactPress',
      field: 'site_title'
    },
    siteDescription: {
      type: DataTypes.TEXT,
      allowNull: true,
      field: 'site_description'
    },
    activeTheme: {
      type: DataTypes.STRING(100),
      defaultValue: 'default',
      field: 'active_theme'
    }
  }, {
    tableName: 'settings',
    timestamps: true,
    underscored: true
  });

  return Setting;
};
