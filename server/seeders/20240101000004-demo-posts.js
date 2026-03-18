'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.bulkInsert('posts', [
      {
        title: 'Getting Started with Chooli Digital',
        slug: 'getting-started-with-Chooli Digital',
        content: '<p>Welcome to Chooli Digital! This is a sample blog post to help you get started with your new CMS.</p><p>Chooli Digital is a modern content management system built with React, Node.js, and MySQL. It provides all the features you need to create and manage a professional blog or website.</p>',
        excerpt: 'Welcome to Chooli Digital! This is a sample blog post to help you get started with your new CMS.',
        featured_image: null,
        status: 'published',
        meta_title: 'Getting Started with Chooli Digital',
        meta_description: 'Learn how to get started with Chooli Digital CMS',
        author_id: 1,
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        title: 'Building Modern Web Applications',
        slug: 'building-modern-web-applications',
        content: '<p>Modern web applications require a solid foundation. In this post, we explore the best practices for building scalable and maintainable web applications.</p>',
        excerpt: 'Explore best practices for building scalable web applications.',
        featured_image: null,
        status: 'published',
        meta_title: 'Building Modern Web Applications',
        meta_description: 'Best practices for modern web development',
        author_id: 3,
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        title: 'Draft Post Example',
        slug: 'draft-post-example',
        content: '<p>This is a draft post that is not yet published.</p>',
        excerpt: 'This is a draft post.',
        featured_image: null,
        status: 'draft',
        meta_title: null,
        meta_description: null,
        author_id: 3,
        created_at: new Date(),
        updated_at: new Date()
      }
    ], {});

    // Add post-category associations
    await queryInterface.bulkInsert('post_categories', [
      { post_id: 1, category_id: 1 }, // Getting Started -> Technology
      { post_id: 2, category_id: 1 }  // Building Modern -> Technology
    ], {});

    // Add post-tag associations
    await queryInterface.bulkInsert('post_tags', [
      { post_id: 1, tag_id: 1 }, // Getting Started -> JavaScript
      { post_id: 1, tag_id: 2 }, // Getting Started -> React
      { post_id: 1, tag_id: 4 }, // Getting Started -> Tutorial
      { post_id: 2, tag_id: 1 }, // Building Modern -> JavaScript
      { post_id: 2, tag_id: 3 }  // Building Modern -> Node.js
    ], {});
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.bulkDelete('post_tags', null, {});
    await queryInterface.bulkDelete('post_categories', null, {});
    await queryInterface.bulkDelete('posts', null, {});
  }
};
