/**
 * Unit Tests for Page Management
 * Feature: reactpress
 * Task: 8. Implement page management
 * 
 * These tests validate page CRUD operations, slug generation,
 * validation, and authorization.
 */

const request = require('supertest');
const app = require('../app');
const { sequelize, User, Page } = require('../models');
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
    await Page.destroy({ where: {}, force: true });
    await User.destroy({ where: {}, force: true });
  } catch (error) {
    // Ignore cleanup errors
  }
});

describe('Page Management - Unit Tests', () => {
  /**
   * Test: Creating page with auto-generated slug
   * Validates: Requirements 8.1, 8.2
   */
  test('should create page with auto-generated slug', async () => {
    const { token } = await createUserAndToken('Editor');

    const response = await request(app)
      .post('/api/pages')
      .set('Authorization', `Bearer ${token}`)
      .send({
        title: 'About Us',
        content: 'This is our about page',
        status: 'published'
      });

    expect(response.status).toBe(201);
    expect(response.body.success).toBe(true);
    expect(response.body.page.slug).toBe('about-us');
    expect(response.body.page.title).toBe('About Us');
    expect(response.body.page.status).toBe('published');
  });

  test('should create page with custom slug', async () => {
    const { token } = await createUserAndToken('Editor');

    const response = await request(app)
      .post('/api/pages')
      .set('Authorization', `Bearer ${token}`)
      .send({
        title: 'Contact Us',
        slug: 'get-in-touch',
        content: 'Contact information',
        status: 'draft'
      });

    expect(response.status).toBe(201);
    expect(response.body.success).toBe(true);
    expect(response.body.page.slug).toBe('get-in-touch');
    expect(response.body.page.title).toBe('Contact Us');
  });

  /**
   * Test: Required field validation
   * Validates: Requirements 8.1
   */
  test('should reject page creation without title', async () => {
    const { token } = await createUserAndToken('Editor');

    const response = await request(app)
      .post('/api/pages')
      .set('Authorization', `Bearer ${token}`)
      .send({
        content: 'Content without title'
      });

    expect(response.status).toBe(400);
    expect(response.body.error).toBe('Validation failed');
    expect(response.body.message).toBe('Title is required');
  });

  test('should reject page creation with empty title', async () => {
    const { token } = await createUserAndToken('Editor');

    const response = await request(app)
      .post('/api/pages')
      .set('Authorization', `Bearer ${token}`)
      .send({
        title: '',
        content: 'Content with empty title'
      });

    expect(response.status).toBe(400);
    expect(response.body.error).toBe('Validation failed');
    expect(response.body.message).toBe('Title is required');
  });

  /**
   * Test: Unique slug constraint
   * Validates: Requirements 8.4
   */
  test('should reject page with duplicate slug', async () => {
    const { token } = await createUserAndToken('Editor');

    // Create first page
    const firstResponse = await request(app)
      .post('/api/pages')
      .set('Authorization', `Bearer ${token}`)
      .send({
        title: 'Privacy Policy',
        slug: 'privacy',
        content: 'Privacy policy content'
      });

    expect(firstResponse.status).toBe(201);

    // Try to create second page with same slug
    const secondResponse = await request(app)
      .post('/api/pages')
      .set('Authorization', `Bearer ${token}`)
      .send({
        title: 'Privacy Policy Updated',
        slug: 'privacy',
        content: 'Different content'
      });

    expect(secondResponse.status).toBe(400);
    expect(secondResponse.body.error).toBe('Validation failed');
    expect(secondResponse.body.message).toBe('A page with this slug already exists');
  });

  /**
   * Test: Get page by slug
   * Validates: Requirements 8.1
   */
  test('should retrieve page by slug', async () => {
    const { token } = await createUserAndToken('Editor');

    // Create page
    const createResponse = await request(app)
      .post('/api/pages')
      .set('Authorization', `Bearer ${token}`)
      .send({
        title: 'Terms of Service',
        content: 'Terms and conditions',
        status: 'published'
      });

    expect(createResponse.status).toBe(201);
    const slug = createResponse.body.page.slug;

    // Retrieve page
    const getResponse = await request(app)
      .get(`/api/pages/slug/${slug}`);

    expect(getResponse.status).toBe(200);
    expect(getResponse.body.success).toBe(true);
    expect(getResponse.body.page.title).toBe('Terms of Service');
    expect(getResponse.body.page.slug).toBe(slug);
  });

  test('should return 404 for non-existent page slug', async () => {
    const response = await request(app)
      .get('/api/pages/slug/non-existent-page');

    expect(response.status).toBe(404);
    expect(response.body.error).toBe('Not Found');
    expect(response.body.message).toBe('Page not found');
  });

  /**
   * Test: Update page
   * Validates: Requirements 8.5
   */
  test('should update page successfully', async () => {
    const { token } = await createUserAndToken('Editor');

    // Create page
    const createResponse = await request(app)
      .post('/api/pages')
      .set('Authorization', `Bearer ${token}`)
      .send({
        title: 'FAQ',
        content: 'Frequently asked questions',
        status: 'draft'
      });

    expect(createResponse.status).toBe(201);
    const pageId = createResponse.body.page.id;

    // Update page
    const updateResponse = await request(app)
      .put(`/api/pages/${pageId}`)
      .set('Authorization', `Bearer ${token}`)
      .send({
        title: 'FAQ - Updated',
        content: 'Updated FAQ content',
        status: 'published'
      });

    expect(updateResponse.status).toBe(200);
    expect(updateResponse.body.success).toBe(true);
    expect(updateResponse.body.page.title).toBe('FAQ - Updated');
    expect(updateResponse.body.page.status).toBe('published');
  });

  test('should return 404 when updating non-existent page', async () => {
    const { token } = await createUserAndToken('Editor');

    const response = await request(app)
      .put('/api/pages/99999')
      .set('Authorization', `Bearer ${token}`)
      .send({
        title: 'Updated Title'
      });

    expect(response.status).toBe(404);
    expect(response.body.error).toBe('Not Found');
    expect(response.body.message).toBe('Page not found');
  });

  test('should reject update with empty title', async () => {
    const { token } = await createUserAndToken('Editor');

    // Create page
    const createResponse = await request(app)
      .post('/api/pages')
      .set('Authorization', `Bearer ${token}`)
      .send({
        title: 'Original Title',
        content: 'Content'
      });

    expect(createResponse.status).toBe(201);
    const pageId = createResponse.body.page.id;

    // Try to update with empty title
    const updateResponse = await request(app)
      .put(`/api/pages/${pageId}`)
      .set('Authorization', `Bearer ${token}`)
      .send({
        title: ''
      });

    expect(updateResponse.status).toBe(400);
    expect(updateResponse.body.error).toBe('Validation failed');
    expect(updateResponse.body.message).toBe('Title cannot be empty');
  });

  /**
   * Test: Delete page
   * Validates: Requirements 8.6
   */
  test('should delete page successfully', async () => {
    const { token } = await createUserAndToken('Editor');

    // Create page
    const createResponse = await request(app)
      .post('/api/pages')
      .set('Authorization', `Bearer ${token}`)
      .send({
        title: 'Page to Delete',
        content: 'This will be deleted'
      });

    expect(createResponse.status).toBe(201);
    const pageId = createResponse.body.page.id;
    const slug = createResponse.body.page.slug;

    // Delete page
    const deleteResponse = await request(app)
      .delete(`/api/pages/${pageId}`)
      .set('Authorization', `Bearer ${token}`);

    expect(deleteResponse.status).toBe(200);
    expect(deleteResponse.body.success).toBe(true);
    expect(deleteResponse.body.message).toBe('Page deleted successfully');

    // Verify page is deleted
    const getResponse = await request(app)
      .get(`/api/pages/slug/${slug}`);

    expect(getResponse.status).toBe(404);
  });

  test('should return 404 when deleting non-existent page', async () => {
    const { token } = await createUserAndToken('Editor');

    const response = await request(app)
      .delete('/api/pages/99999')
      .set('Authorization', `Bearer ${token}`);

    expect(response.status).toBe(404);
    expect(response.body.error).toBe('Not Found');
    expect(response.body.message).toBe('Page not found');
  });

  /**
   * Test: Authorization - Editor and Admin only
   * Validates: Requirements 8.1-8.8
   */
  test('should allow Editor to create page', async () => {
    const { token } = await createUserAndToken('Editor');

    const response = await request(app)
      .post('/api/pages')
      .set('Authorization', `Bearer ${token}`)
      .send({
        title: 'Editor Page',
        content: 'Created by editor'
      });

    expect(response.status).toBe(201);
    expect(response.body.success).toBe(true);
  });

  test('should allow Admin to create page', async () => {
    const { token } = await createUserAndToken('Admin');

    const response = await request(app)
      .post('/api/pages')
      .set('Authorization', `Bearer ${token}`)
      .send({
        title: 'Admin Page',
        content: 'Created by admin'
      });

    expect(response.status).toBe(201);
    expect(response.body.success).toBe(true);
  });

  test('should deny Author from creating page', async () => {
    const { token } = await createUserAndToken('Author');

    const response = await request(app)
      .post('/api/pages')
      .set('Authorization', `Bearer ${token}`)
      .send({
        title: 'Author Page',
        content: 'Should not be created'
      });

    expect(response.status).toBe(403);
  });

  test('should deny User from creating page', async () => {
    const { token } = await createUserAndToken('User');

    const response = await request(app)
      .post('/api/pages')
      .set('Authorization', `Bearer ${token}`)
      .send({
        title: 'User Page',
        content: 'Should not be created'
      });

    expect(response.status).toBe(403);
  });

  test('should deny unauthenticated user from creating page', async () => {
    const response = await request(app)
      .post('/api/pages')
      .send({
        title: 'Unauthenticated Page',
        content: 'Should not be created'
      });

    expect(response.status).toBe(401);
  });

  /**
   * Test: Get all pages with pagination
   * Validates: Requirements 8.1
   */
  test('should get all pages with pagination', async () => {
    const { token } = await createUserAndToken('Editor');

    // Create multiple pages
    for (let i = 1; i <= 5; i++) {
      await request(app)
        .post('/api/pages')
        .set('Authorization', `Bearer ${token}`)
        .send({
          title: `Page ${i}`,
          content: `Content ${i}`,
          status: 'published'
        });
    }

    // Get pages
    const response = await request(app)
      .get('/api/pages?page=1&limit=3');

    expect(response.status).toBe(200);
    expect(response.body.success).toBe(true);
    expect(response.body.pages).toHaveLength(3);
    expect(response.body.currentPage).toBe(1);
    expect(response.body.totalPages).toBe(2);
  });

  test('should filter pages by status', async () => {
    const { token } = await createUserAndToken('Editor');

    // Create pages with different statuses
    await request(app)
      .post('/api/pages')
      .set('Authorization', `Bearer ${token}`)
      .send({
        title: 'Published Page',
        content: 'Content',
        status: 'published'
      });

    await request(app)
      .post('/api/pages')
      .set('Authorization', `Bearer ${token}`)
      .send({
        title: 'Draft Page',
        content: 'Content',
        status: 'draft'
      });

    // Get only published pages
    const response = await request(app)
      .get('/api/pages?status=published');

    expect(response.status).toBe(200);
    expect(response.body.success).toBe(true);
    expect(response.body.pages).toHaveLength(1);
    expect(response.body.pages[0].status).toBe('published');
  });

  /**
   * Test: SEO metadata
   * Validates: Requirements 8.1
   */
  test('should store custom SEO metadata', async () => {
    const { token } = await createUserAndToken('Editor');

    const response = await request(app)
      .post('/api/pages')
      .set('Authorization', `Bearer ${token}`)
      .send({
        title: 'SEO Page',
        content: 'Content',
        metaTitle: 'Custom SEO Title',
        metaDescription: 'Custom SEO description for search engines',
        ogTitle: 'Custom social title',
        ogDescription: 'Custom social description',
        ogImage: 'https://example.com/social.jpg',
        primaryKeyword: 'SEO for dentists',
        secondaryKeywords: 'dental SEO services, local SEO for dentists'
      });

    expect(response.status).toBe(201);
    expect(response.body.page.metaTitle).toBe('Custom SEO Title');
    expect(response.body.page.metaDescription).toBe('Custom SEO description for search engines');
    expect(response.body.page.ogTitle).toBe('Custom social title');
    expect(response.body.page.ogDescription).toBe('Custom social description');
    expect(response.body.page.ogImage).toBe('https://example.com/social.jpg');
    expect(response.body.page.primaryKeyword).toBe('SEO for dentists');
    expect(response.body.page.secondaryKeywords).toBe('dental SEO services, local SEO for dentists');
  });
});
