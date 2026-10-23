'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.addColumn('settings', 'whatsapp_tooltip', {
      type: Sequelize.STRING(255),
      allowNull: true,
    });
    await queryInterface.addColumn('settings', 'phone_tooltip', {
      type: Sequelize.STRING(255),
      allowNull: true,
    });
    await queryInterface.addColumn('settings', 'email_tooltip', {
      type: Sequelize.STRING(255),
      allowNull: true,
    });
  },

  down: async (queryInterface) => {
    await queryInterface.removeColumn('settings', 'whatsapp_tooltip');
    await queryInterface.removeColumn('settings', 'phone_tooltip');
    await queryInterface.removeColumn('settings', 'email_tooltip');
  },
};
