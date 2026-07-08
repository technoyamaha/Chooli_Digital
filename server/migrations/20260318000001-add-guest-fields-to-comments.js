'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    const table = await queryInterface.describeTable('comments');

    if (!table.guest_name) {
      await queryInterface.addColumn('comments', 'guest_name', {
        type: Sequelize.STRING,
        allowNull: true,
        after: 'user_id'
      });
    }

    if (!table.guest_email) {
      await queryInterface.addColumn('comments', 'guest_email', {
        type: Sequelize.STRING,
        allowNull: true,
        after: 'guest_name'
      });
    }

    await queryInterface.changeColumn('comments', 'user_id', {
      type: Sequelize.INTEGER,
      allowNull: true,
      references: { model: 'users', key: 'id' }
    });
  },

  down: async (queryInterface, Sequelize) => {
    const table = await queryInterface.describeTable('comments');

    if (table.guest_name) {
      await queryInterface.removeColumn('comments', 'guest_name');
    }

    if (table.guest_email) {
      await queryInterface.removeColumn('comments', 'guest_email');
    }

    await queryInterface.changeColumn('comments', 'user_id', {
      type: Sequelize.INTEGER,
      allowNull: false,
      references: { model: 'users', key: 'id' }
    });
  }
};
