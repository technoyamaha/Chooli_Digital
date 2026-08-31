'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.addColumn('pages', 'og_title', {
      type: Sequelize.STRING(255),
      allowNull: true
    });
    await queryInterface.addColumn('pages', 'og_description', {
      type: Sequelize.TEXT,
      allowNull: true
    });
    await queryInterface.addColumn('pages', 'og_image', {
      type: Sequelize.TEXT,
      allowNull: true
    });
    await queryInterface.addColumn('pages', 'primary_keyword', {
      type: Sequelize.STRING(255),
      allowNull: true
    });
    await queryInterface.addColumn('pages', 'secondary_keywords', {
      type: Sequelize.TEXT,
      allowNull: true
    });
  },

  down: async (queryInterface) => {
    await queryInterface.removeColumn('pages', 'secondary_keywords');
    await queryInterface.removeColumn('pages', 'primary_keyword');
    await queryInterface.removeColumn('pages', 'og_image');
    await queryInterface.removeColumn('pages', 'og_description');
    await queryInterface.removeColumn('pages', 'og_title');
  }
};


// ALTER TABLE `pages`
//     ADD COLUMN `og_title` VARCHAR(255) NULL,
//     ADD COLUMN `og_description` TEXT NULL,
//     ADD COLUMN `og_image` TEXT NULL,
//     ADD COLUMN `primary_keyword` VARCHAR(255) NULL,
//     ADD COLUMN `secondary_keywords` TEXT NULL;