'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    const table = await queryInterface.describeTable('pages');

    if (!table.og_title) {
      await queryInterface.addColumn('pages', 'og_title', {
        type: Sequelize.STRING(255),
        allowNull: true
      });
    }
    if (!table.og_description) {
      await queryInterface.addColumn('pages', 'og_description', {
        type: Sequelize.TEXT,
        allowNull: true
      });
    }
    if (!table.og_image) {
      await queryInterface.addColumn('pages', 'og_image', {
        type: Sequelize.TEXT,
        allowNull: true
      });
    }
    if (!table.primary_keyword) {
      await queryInterface.addColumn('pages', 'primary_keyword', {
        type: Sequelize.STRING(255),
        allowNull: true
      });
    }
    if (!table.secondary_keywords) {
      await queryInterface.addColumn('pages', 'secondary_keywords', {
        type: Sequelize.TEXT,
        allowNull: true
      });
    }
  },

  down: async (queryInterface) => {
    try { await queryInterface.removeColumn('pages', 'secondary_keywords'); } catch (e) {}
    try { await queryInterface.removeColumn('pages', 'primary_keyword'); } catch (e) {}
    try { await queryInterface.removeColumn('pages', 'og_image'); } catch (e) {}
    try { await queryInterface.removeColumn('pages', 'og_description'); } catch (e) {}
    try { await queryInterface.removeColumn('pages', 'og_title'); } catch (e) {}
  }
};



// ALTER TABLE `pages`
//     ADD COLUMN `og_title` VARCHAR(255) NULL,
//     ADD COLUMN `og_description` TEXT NULL,
//     ADD COLUMN `og_image` TEXT NULL,
//     ADD COLUMN `primary_keyword` VARCHAR(255) NULL,
//     ADD COLUMN `secondary_keywords` TEXT NULL;