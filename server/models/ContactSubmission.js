const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const ContactSubmission = sequelize.define(
    'ContactSubmission',
    {
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },
      name: {
        type: DataTypes.STRING(255),
        allowNull: false,
      },
      email: {
        type: DataTypes.STRING(255),
        allowNull: false,
      },
      message: {
        type: DataTypes.TEXT,
        allowNull: false,
      },
      status: {
        type: DataTypes.ENUM('new', 'read', 'replied'),
        defaultValue: 'new',
      },
      createdAt: {
        type: DataTypes.DATE,
        allowNull: false,
        field: 'created_at',
      },
      updatedAt: {
        type: DataTypes.DATE,
        allowNull: false,
        field: 'updated_at',
      },
    },
    {
      tableName: 'contact_submissions',
      timestamps: true,
      underscored: true,
    }
  );

  return ContactSubmission;
};
