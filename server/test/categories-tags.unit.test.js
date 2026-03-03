/**
 * Unit Tests for Category and Tag Management
 * Feature: reactpress
 * Task: 7. Implement category and tag management
 * 
 * These tests validate CRUD operations for categories and tags,
 * including slug auto-generation, validation, and authorization.
 */

const request = require('supertest');
const app = require('../app');
const { sequelize, User, Category, Tag } = require('../models');
const jwt = require('jsonwebtoken');

// Test database setup
beforeAll(async () => {
  await sequelize.authenticate();
});

afterAll(async () => {
  await sequelize.close();
});

// Helper function to create a test user and get token
const createUserAndToken = async (role = 'Editor', email = null) => {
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
    await Category.destroy({ where: {}, force: true });
    await Tag.destroy({ where: {}, force: true });
    await User.destroy({ where: {}, force: true });
  } catch (error) {
    // Ignore cleanup errors
  }
});

describe('Category Management - Unit Tests', () => {
  /**
   * Test: Get all categories
   * Validates: Requirements 6.1
   */
  test('should get all categories', async () => {
    // Create some categories
    await Category.create({ name: 'Technology', slug: 'technology' });
    await Category.create({ name: 'Travel', slug: 'travel' });
    await Category.create({ name: 'Food', slug: 'food' });

    const response = await request(app)
      .get('/api/categories');

    expect(response.status).toBe(200);
    expect(response.body.success).toBe(true);
    expect(response.body.categories).toHaveLength(3);
    expect(response.body.categories[0].name).toBeDefined();
    expect(response.body.categories[0].slug).toBeDefined();
  });

  test('should return empty array when no categories exist', async () => {
    const response = await request(app)
      .get('/api/categories');

    expect(response.status).toBe(200);
    expect(response.body.success).toBe(true);
    expect(response.body.categories).toHaveLength(0);
  });

  /**
   * Test: Create category with auto-generated slug
   * Validates: Requirements 6.1, 6.2
   */
  test('should create category with auto-generated slug', async () => {
    const { token } = await createUserAndToken('Editor');

    const response = await request(app)
      .post('/api/categories')
      .set('Authorization', `Bearer ${token}`)
      .send({
        name: 'Web Development'
      });

    expect(response.status).toBe(201);
    expect(response.body.success).toBe(true);
    expect(response.body.category.name).toBe('Web Development');
    expect(response.body.category.slug).toBe('web-development');
  });

  test('should create category with custom slug', async () => {
    const { token } = await createUserAndToken('Editor');

    const response = await request(app)
      .post('/api/categories')
      .set('Authorization', `Bearer ${token}`)
      .send({
        name: 'JavaScript',
        slug: 'js'
      });

    expect(response.status).toBe(201);
    expect(response.body.success).toBe(true);
    expect(response.body.category.name).toBe('JavaScript');
    expect(response.body.category.slug).toBe('js');
  });

  /**
   * Test: Category name validation
   * Validates: Requirements 6.3
   */
  test('should reject category creation with empty name', async () => {
    const { token } = await createUserAndToken('Editor');

    const response = await request(app)
      .post('/api/categories')
      .set('Authorization', `Bearer ${token}`)
      .send({
        name: ''
      });

    expect(response.status).toBe(400);
    expect(response.body.error).toBeDefined();
    expect(response.body.message).toContain('name is required');
  });

  test('should reject category creation with whitespace-only name', async () => {
    const { token } = await createUserAndToken('Editor');

    const response = await request(app)
      .post('/api/categories')
      .set('Authorization', `Bearer ${token}`)
      .send({
        name: '   '
      });

    expect(response.status).toBe(400);
    expect(response.body.error).toBeDefined();
  });

  /**
   * Test: Category slug uniqueness
   * Validates: Requirements 6.4
   */
  test('should reject duplicate category slug', async () => {
    const { token } = await createUserAndToken('Editor');

    // Create first category
    await request(app)
      .post('/api/categories')
      .set('Authorization', `Bearer ${token}`)
      .send({
        name: 'Technology',
        slug: 'tech'
      });

    // Try to create second category with same slug
    const response = await request(app)
      .post('/api/categories')
      .set('Authorization', `Bearer ${token}`)
      .send({
        name: 'Tech News',
        slug: 'tech'
      });

    expect(response.status).toBe(400);
    expect(response.body.error).toBe('Validation failed');
  });

  /**
   * Test: Update category
   * Validates: Requirements 6.5
   */
  test('should update category name', async () => {
    const { token } = await createUserAndToken('Editor');

    // Create category
    const createResponse = await request(app)
      .post('/api/categories')
      .set('Authorization', `Bearer ${token}`)
      .send({
        name: 'Old Name'
      });

    const categoryId = createResponse.body.category.id;

    // Update category
    const updateResponse = await request(app)
      .put(`/api/categories/${categoryId}`)
      .set('Authorization', `Bearer ${token}`)
      .send({
        name: 'New Name'
      });

    expect(updateResponse.status).toBe(200);
    expect(updateResponse.body.success).toBe(true);
    expect(updateResponse.body.category.name).toBe('New Name');
  });

  test('should update category slug', async () => {
    const { token } = await createUserAndToken('Editor');

    // Create category
    const createResponse = await request(app)
      .post('/api/categories')
      .set('Authorization', `Bearer ${token}`)
      .send({
        name: 'Technology'
      });

    const categoryId = createResponse.body.category.id;

    // Update slug
    const updateResponse = await request(app)
      .put(`/api/categories/${categoryId}`)
      .set('Authorization', `Bearer ${token}`)
      .send({
        slug: 'tech'
      });

    expect(updateResponse.status).toBe(200);
    expect(updateResponse.body.success).toBe(true);
    expect(updateResponse.body.category.slug).toBe('tech');
  });

  test('should return 404 when updating non-existent category', async () => {
    const { token } = await createUserAndToken('Editor');

    const response = await request(app)
      .put('/api/categories/99999')
      .set('Authorization', `Bearer ${token}`)
      .send({
        name: 'Updated Name'
      });

    expect(response.status).toBe(404);
    expect(response.body.error).toBeDefined();
  });

  /**
   * Test: Delete category
   * Validates: Requirements 6.6
   */
  test('should delete category', async () => {
    const { token } = await createUserAndToken('Editor');

    // Create category
    const createResponse = await request(app)
      .post('/api/categories')
      .set('Authorization', `Bearer ${token}`)
      .send({
        name: 'To Be Deleted'
      });

    const categoryId = createResponse.body.category.id;

    // Delete category
    const deleteResponse = await request(app)
      .delete(`/api/categories/${categoryId}`)
      .set('Authorization', `Bearer ${token}`);

    expect(deleteResponse.status).toBe(200);
    expect(deleteResponse.body.success).toBe(true);
    expect(deleteResponse.body.message).toContain('deleted');

    // Verify category is deleted
    const categories = await Category.findAll();
    expect(categories).toHaveLength(0);
  });

  test('should return 404 when deleting non-existent category', async () => {
    const { token } = await createUserAndToken('Editor');

    const response = await request(app)
      .delete('/api/categories/99999')
      .set('Authorization', `Bearer ${token}`);

    expect(response.status).toBe(404);
    expect(response.body.error).toBeDefined();
  });

  /**
   * Test: Authorization for category management
   * Validates: Requirements 3.3
   */
  test('should allow Editor to create category', async () => {
    const { token } = await createUserAndToken('Editor');

    const response = await request(app)
      .post('/api/categories')
      .set('Authorization', `Bearer ${token}`)
      .send({
        name: 'Editor Category'
      });

    expect(response.status).toBe(201);
    expect(response.body.success).toBe(true);
  });

  test('should allow Admin to create category', async () => {
    const { token } = await createUserAndToken('Admin');

    const response = await request(app)
      .post('/api/categories')
      .set('Authorization', `Bearer ${token}`)
      .send({
        name: 'Admin Category'
      });

    expect(response.status).toBe(201);
    expect(response.body.success).toBe(true);
  });

  test('should deny Author from creating category', async () => {
    const { token } = await createUserAndToken('Author');

    const response = await request(app)
      .post('/api/categories')
      .set('Authorization', `Bearer ${token}`)
      .send({
        name: 'Author Category'
      });

    expect(response.status).toBe(403);
    expect(response.body.error).toBeDefined();
  });

  test('should deny unauthenticated user from creating category', async () => {
    const response = await request(app)
      .post('/api/categories')
      .send({
        name: 'Unauthorized Category'
      });

    expect(response.status).toBe(401);
  });
});

describe('Tag Management - Unit Tests', () => {
  /**
   * Test: Get all tags
   * Validates: Requirements 7.1
   */
  test('should get all tags', async () => {
    // Create some tags
    await Tag.create({ name: 'JavaScript', slug: 'javascript' });
    await Tag.create({ name: 'React', slug: 'react' });
    await Tag.create({ name: 'Node.js', slug: 'nodejs' });

    const response = await request(app)
      .get('/api/tags');

    expect(response.status).toBe(200);
    expect(response.body.success).toBe(true);
    expect(response.body.tags).toHaveLength(3);
  });

  /**
   * Test: Create tag with auto-generated slug
   * Validates: Requirements 7.1, 7.2
   */
  test('should create tag with auto-generated slug', async () => {
    const { token } = await createUserAndToken('Editor');

    const response = await request(app)
      .post('/api/tags')
      .set('Authorization', `Bearer ${token}`)
      .send({
        name: 'Machine Learning'
      });

    expect(response.status).toBe(201);
    expect(response.body.success).toBe(true);
    expect(response.body.tag.name).toBe('Machine Learning');
    expect(response.body.tag.slug).toBe('machine-learning');
  });

  /**
   * Test: Tag name validation
   * Validates: Requirements 7.3
   */
  test('should reject tag creation with empty name', async () => {
    const { token } = await createUserAndToken('Editor');

    const response = await request(app)
      .post('/api/tags')
      .set('Authorization', `Bearer ${token}`)
      .send({
        name: ''
      });

    expect(response.status).toBe(400);
    expect(response.body.error).toBeDefined();
  });

  /**
   * Test: Tag slug uniqueness
   * Validates: Requirements 7.4
   */
  test('should reject duplicate tag slug', async () => {
    const { token } = await createUserAndToken('Editor');

    // Create first tag
    await request(app)
      .post('/api/tags')
      .set('Authorization', `Bearer ${token}`)
      .send({
        name: 'JavaScript',
        slug: 'js'
      });

    // Try to create second tag with same slug
    const response = await request(app)
      .post('/api/tags')
      .set('Authorization', `Bearer ${token}`)
      .send({
        name: 'JS',
        slug: 'js'
      });

    expect(response.status).toBe(400);
    expect(response.body.error).toBe('Validation failed');
  });

  /**
   * Test: Update tag
   * Validates: Requirements 7.5
   */
  test('should update tag', async () => {
    const { token } = await createUserAndToken('Editor');

    // Create tag
    const createResponse = await request(app)
      .post('/api/tags')
      .set('Authorization', `Bearer ${token}`)
      .send({
        name: 'Old Tag'
      });

    const tagId = createResponse.body.tag.id;

    // Update tag
    const updateResponse = await request(app)
      .put(`/api/tags/${tagId}`)
      .set('Authorization', `Bearer ${token}`)
      .send({
        name: 'New Tag'
      });

    expect(updateResponse.status).toBe(200);
    expect(updateResponse.body.success).toBe(true);
    expect(updateResponse.body.tag.name).toBe('New Tag');
  });

  /**
   * Test: Delete tag
   * Validates: Requirements 7.6
   */
  test('should delete tag', async () => {
    const { token } = await createUserAndToken('Editor');

    // Create tag
    const createResponse = await request(app)
      .post('/api/tags')
      .set('Authorization', `Bearer ${token}`)
      .send({
        name: 'To Be Deleted'
      });

    const tagId = createResponse.body.tag.id;

    // Delete tag
    const deleteResponse = await request(app)
      .delete(`/api/tags/${tagId}`)
      .set('Authorization', `Bearer ${token}`);

    expect(deleteResponse.status).toBe(200);
    expect(deleteResponse.body.success).toBe(true);

    // Verify tag is deleted
    const tags = await Tag.findAll();
    expect(tags).toHaveLength(0);
  });

  /**
   * Test: Authorization for tag management
   * Validates: Requirements 3.3
   */
  test('should allow Editor to manage tags', async () => {
    const { token } = await createUserAndToken('Editor');

    const response = await request(app)
      .post('/api/tags')
      .set('Authorization', `Bearer ${token}`)
      .send({
        name: 'Editor Tag'
      });

    expect(response.status).toBe(201);
    expect(response.body.success).toBe(true);
  });

  test('should deny Author from creating tag', async () => {
    const { token } = await createUserAndToken('Author');

    const response = await request(app)
      .post('/api/tags')
      .set('Authorization', `Bearer ${token}`)
      .send({
        name: 'Author Tag'
      });

    expect(response.status).toBe(403);
  });
});
