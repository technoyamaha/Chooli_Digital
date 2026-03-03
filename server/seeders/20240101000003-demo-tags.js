'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.bulkInsert('tags', [
      {
        name: 'JavaScript',
        slug: 'javascript',
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        name: 'React',
        slug: 'react',
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        name: 'Node.js',
        slug: 'nodejs',
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        name: 'Tutorial',
        slug: 'tutorial',
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        name: 'Tips',
        slug: 'tips',
        created_at: new Date(),
        updated_at: new Date()
      }
    ], {});
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.bulkDelete('tags', null, {});
  }
};
