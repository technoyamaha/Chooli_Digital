'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    try {
      const pageTable = await queryInterface.describeTable('pages');
      if (!pageTable.noindex) {
        await queryInterface.addColumn('pages', 'noindex', {
          type: Sequelize.BOOLEAN,
          defaultValue: false,
          allowNull: false
        });
      }
    } catch (e) {}

    try {
      const postTable = await queryInterface.describeTable('posts');
      if (!postTable.noindex) {
        await queryInterface.addColumn('posts', 'noindex', {
          type: Sequelize.BOOLEAN,
          defaultValue: false,
          allowNull: false
        });
      }
    } catch (e) {}
  },

  down: async (queryInterface, Sequelize) => {
    try { await queryInterface.removeColumn('pages', 'noindex'); } catch (e) {}
    try { await queryInterface.removeColumn('posts', 'noindex'); } catch (e) {}
  }
};

