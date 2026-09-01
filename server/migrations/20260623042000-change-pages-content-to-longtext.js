'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.changeColumn('pages', 'content', {
      type: Sequelize.TEXT('long'),
      allowNull: true,
    });
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.changeColumn('pages', 'content', {
      type: Sequelize.TEXT,
      allowNull: true,
    });
  },
};
// ALTER TABLE `pages`
// MODIFY COLUMN `content` LONGTEXT NULL;