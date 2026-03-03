'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.bulkInsert('pages', [
      {
        title: 'About Us',
        slug: 'about',
        content: '<p>Welcome to our website! We are passionate about sharing knowledge and creating great content.</p><p>This is a sample About page that you can customize to tell your story.</p>',
        status: 'published',
        meta_title: 'About Us',
        meta_description: 'Learn more about us and what we do',
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        title: 'Contact',
        slug: 'contact',
        content: '<p>Get in touch with us!</p><p>Email: contact@reactpress.com</p>',
        status: 'published',
        meta_title: 'Contact Us',
        meta_description: 'Get in touch with our team',
        created_at: new Date(),
        updated_at: new Date()
      }
    ], {});
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.bulkDelete('pages', null, {});
  }
};
