'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.bulkInsert('categories', [
      {
        name: 'Technology',
        slug: 'technology',
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        name: 'Lifestyle',
        slug: 'lifestyle',
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        name: 'Travel',
        slug: 'travel',
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        name: 'Food',
        slug: 'food',
        created_at: new Date(),
        updated_at: new Date()
      }
    ], {});
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.bulkDelete('categories', null, {});
  }
};
