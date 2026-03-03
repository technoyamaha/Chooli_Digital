'use strict';
const bcrypt = require('bcrypt');

module.exports = {
  up: async (queryInterface, Sequelize) => {
    const hashedPassword = await bcrypt.hash('admin123', 10);
    
    await queryInterface.bulkInsert('users', [
      {
        name: 'Admin User',
        email: 'admin@reactpress.com',
        password: hashedPassword,
        role: 'Admin',
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        name: 'John Editor',
        email: 'editor@reactpress.com',
        password: hashedPassword,
        role: 'Editor',
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        name: 'Jane Author',
        email: 'author@reactpress.com',
        password: hashedPassword,
        role: 'Author',
        created_at: new Date(),
        updated_at: new Date()
      }
    ], {});
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.bulkDelete('users', null, {});
  }
};
