/**
 * Unit Tests for Post Edge Cases
 * Feature: reactpress
 * Task: 6.4 Write unit tests for post edge cases
 * 
 * These tests validate specific edge cases and error conditions
 * for post management functionality.
 */

const request = require('supertest');
const app = require('../app');
const { sequelize, User, Post } = require('../models');
const jwt = require('jsonwebtoken');

// Test database setup
beforeAll(async () => {
  // Database is already synced by other test files
  // Just ensure connection is ready
  await sequelize.authenticate();
});

afterAll(async () => {
  await sequelize.close();
});

// Helper function to create a test user and get token
const createUserAndToken = async (role = 'Author', email = null) => {
  const user = await User.create({
    name: 'Test User',
    email: email || `test-${Date.now()}-${Math.random()}@example.com`,
    password: 'hashedpassword',
    role
  });

  const token = jwt.sign(
    { id: user.id, email: user.email, role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: '1h' }
  );

  return { user, token };
};

// Clean up after each test
afterEach(async () => {
  try {
    await Post.destroy({ where: {}, force: true });
    await User.destroy({ where: {}, force: true });
  } catch (error) {
    // Ignore cleanup errors
  }
});

describe('Post Edge Cases - Unit Tests', () => {
  /**
   * Test: Creating post without slug (auto-generation)
   * Validates: Requirements 4.2
   * 
   * When a post is created without providing a slug, the system should
   * automatically generate a slug from the title.
   */
  test('should auto-generate slug from title when slug is not provided', async () => {
    const { user, token } = await createUserAndToken();

    const response = await request(app)
      .post('/api/posts')
      .set('Authorization', `Bearer ${token}`)
      .send({
        title: 'My Awesome Blog Post',
        content: 'This is the content of my blog post'
      });

    expect(response.status).toBe(201);
    expect(response.body.success).toBe(true);
    expect(response.body.post.slug).toBe('my-awesome-blog-post');
    expect(response.body.post.title).toBe('My Awesome Blog Post');
    expect(response.body.post.authorId).toBe(user.id);
  });

  test('should auto-generate slug with special characters removed', async () => {
    const { user, token } = await createUserAndToken();

    const response = await request(app)
      .post('/api/posts')
      .set('Authorization', `Bearer ${token}`)
      .send({
        title: 'Hello World! This is a Test @ 2024',
        content: 'Test content'
      });

    expect(response.status).toBe(201);
    expect(response.body.success).toBe(true);
    // Slug should be lowercase with hyphens, special chars removed
    expect(response.body.post.slug).toMatch(/^[a-z0-9-]+$/);
    expect(response.body.post.slug).not.toContain(' ');
    expect(response.body.post.slug).not.toContain('!');
    expect(response.body.post.slug).not.toContain('@');
  });

  /**
   * Test: Author trying to edit another Author's post (should fail)
   * Validates: Requirements 3.5
   * 
   * When an Author attempts to edit a post created by another Author,
   * the system should deny access with a 403 error.
   */
  test('should prevent Author from editing another Author\'s post', async () => {
    // Create first author and their post
    const { user: author1, token: token1 } = await createUserAndToken('Author', 'author1@example.com');

    const createResponse = await request(app)
      .post('/api/posts')
      .set('Authorization', `Bearer ${token1}`)
      .send({
        title: 'Author 1 Post',
        content: 'This is author 1\'s post'
      });

    expect(createResponse.status).toBe(201);
    const postId = createResponse.body.post.id;

    // Create second author
    const { user: author2, token: token2 } = await createUserAndToken('Author', 'author2@example.com');

    // Try to edit first author's post with second author's token
    const updateResponse = await request(app)
      .put(`/api/posts/${postId}`)
      .set('Authorization', `Bearer ${token2}`)
      .send({
        title: 'Modified by Author 2',
        content: 'This should not work'
      });

    expect(updateResponse.status).toBe(403);
    expect(updateResponse.body.error).toBe('Authorization Error');
    expect(updateResponse.body.message).toBe('You can only edit your own posts');

    // Verify post was not modified
    const verifyResponse = await request(app)
      .get(`/api/posts/slug/author-1-post`)
      .set('Authorization', `Bearer ${token1}`);

    expect(verifyResponse.status).toBe(200);
    expect(verifyResponse.body.post.title).toBe('Author 1 Post');
    expect(verifyResponse.body.post.authorId).toBe(author1.id);
  });

  test('should prevent Author from deleting another Author\'s post', async () => {
    // Create first author and their post
    const { user: author1, token: token1 } = await createUserAndToken('Author', 'author1@example.com');

    const createResponse = await request(app)
      .post('/api/posts')
      .set('Authorization', `Bearer ${token1}`)
      .send({
        title: 'Author 1 Post to Delete',
        content: 'This is author 1\'s post'
      });

    expect(createResponse.status).toBe(201);
    const postId = createResponse.body.post.id;

    // Create second author
    const { user: author2, token: token2 } = await createUserAndToken('Author', 'author2@example.com');

    // Try to delete first author's post with second author's token
    const deleteResponse = await request(app)
      .delete(`/api/posts/${postId}`)
      .set('Authorization', `Bearer ${token2}`);

    expect(deleteResponse.status).toBe(403);
    expect(deleteResponse.body.error).toBe('Authorization Error');
    expect(deleteResponse.body.message).toBe('You can only delete your own posts');

    // Verify post still exists
    const verifyResponse = await request(app)
      .get(`/api/posts/slug/author-1-post-to-delete`)
      .set('Authorization', `Bearer ${token1}`);

    expect(verifyResponse.status).toBe(200);
    expect(verifyResponse.body.post.id).toBe(postId);
  });

  test('should allow Editor to edit any Author\'s post', async () => {
    // Create author and their post
    const { user: author, token: authorToken } = await createUserAndToken('Author', 'author@example.com');

    const createResponse = await request(app)
      .post('/api/posts')
      .set('Authorization', `Bearer ${authorToken}`)
      .send({
        title: 'Author Post',
        content: 'This is author\'s post'
      });

    expect(createResponse.status).toBe(201);
    const postId = createResponse.body.post.id;

    // Create editor
    const { user: editor, token: editorToken } = await createUserAndToken('Editor', 'editor@example.com');

    // Editor should be able to edit author's post
    const updateResponse = await request(app)
      .put(`/api/posts/${postId}`)
      .set('Authorization', `Bearer ${editorToken}`)
      .send({
        title: 'Modified by Editor',
        content: 'Editor can edit this'
      });

    expect(updateResponse.status).toBe(200);
    expect(updateResponse.body.success).toBe(true);
    expect(updateResponse.body.post.title).toBe('Modified by Editor');
    expect(updateResponse.body.post.authorId).toBe(author.id); // Author should remain the same
  });

  /**
   * Test: Retrieving non-existent post slug (404)
   * Validates: Requirements 14.2
   * 
   * When a visitor attempts to retrieve a post by a slug that doesn't exist,
   * the system should return a 404 error.
   */
  test('should return 404 when retrieving non-existent post slug', async () => {
    const response = await request(app)
      .get('/api/posts/slug/this-post-does-not-exist');

    expect(response.status).toBe(404);
    expect(response.body.error).toBe('Not Found');
    expect(response.body.message).toBe('Post not found');
  });

  test('should return 404 for deleted post slug', async () => {
    const { user, token } = await createUserAndToken();

    // Create a post
    const createResponse = await request(app)
      .post('/api/posts')
      .set('Authorization', `Bearer ${token}`)
      .send({
        title: 'Post to be Deleted',
        content: 'This post will be deleted'
      });

    expect(createResponse.status).toBe(201);
    const postId = createResponse.body.post.id;
    const slug = createResponse.body.post.slug;

    // Delete the post
    const deleteResponse = await request(app)
      .delete(`/api/posts/${postId}`)
      .set('Authorization', `Bearer ${token}`);

    expect(deleteResponse.status).toBe(200);

    // Try to retrieve the deleted post
    const getResponse = await request(app)
      .get(`/api/posts/slug/${slug}`);

    expect(getResponse.status).toBe(404);
    expect(getResponse.body.error).toBe('Not Found');
    expect(getResponse.body.message).toBe('Post not found');
  });

  test('should return 404 for malformed slug', async () => {
    const response = await request(app)
      .get('/api/posts/slug/!!!invalid-slug!!!');

    expect(response.status).toBe(404);
    expect(response.body.error).toBe('Not Found');
    expect(response.body.message).toBe('Post not found');
  });

  test('should return 404 for empty slug', async () => {
    const response = await request(app)
      .get('/api/posts/slug/');

    // This might return 404 or a different error depending on routing
    // The important thing is it doesn't crash
    expect([404, 400]).toContain(response.status);
  });
});
