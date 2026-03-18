/**
 * Unit Tests for Settings and Dashboard
 * Feature: reactpress
 * Task: 13. Implement settings and dashboard
 * 
 * These tests validate settings management and dashboard statistics functionality.
 */

const request = require('supertest');
const app = require('../app');
const { sequelize, Setting, User, Post, Comment } = require('../models');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');

// Test database setup
beforeAll(async () => {
  await sequelize.authenticate();
});

afterAll(async () => {
  await sequelize.close();
});

// Helper function to create a test user and get token
const createUserAndToken = async (role = 'Admin', email = null) => {
  const hashedPassword = await bcrypt.hash('password123', 10);
  const user = await User.create({
    name: 'Test User',
    email: email || `test-${Date.now()}-${Math.random()}@example.com`,
    password: hashedPassword,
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
    await Setting.destroy({ where: {}, force: true });
    await User.destroy({ where: {}, force: true });
    await Comment.destroy({ where: {}, force: true });
    await Post.destroy({ where: {}, force: true });
  } catch (error) {
    // Ignore cleanup errors
  }
});

describe('Settings Management - Unit Tests', () => {
  /**
   * Test: Get settings returns site configuration
   * Validates: Requirements 30.1, 30.2
   */
  test('should return settings when they exist', async () => {
    // Create settings
    await Setting.create({
      siteTitle: 'My Blog',
      siteDescription: 'A great blog about tech',
      activeTheme: 'dark'
    });

    const response = await request(app)
      .get('/api/settings');

    expect(response.status).toBe(200);
    expect(response.body.success).toBe(true);
    expect(response.body.settings.siteTitle).toBe('My Blog');
    expect(response.body.settings.siteDescription).toBe('A great blog about tech');
    expect(response.body.settings.activeTheme).toBe('dark');
  });

  test('should create default settings if none exist', async () => {
    const response = await request(app)
      .get('/api/settings');

    expect(response.status).toBe(200);
    expect(response.body.success).toBe(true);
    expect(response.body.settings.siteTitle).toBe('Chooli Digital');
    expect(response.body.settings.siteDescription).toBeTruthy();
    expect(response.body.settings.activeTheme).toBe('default');

    // Verify settings were created in database
    const settings = await Setting.findOne();
    expect(settings).not.toBeNull();
    expect(settings.siteTitle).toBe('Chooli Digital');
  });

  test('should allow public access to get settings', async () => {
    await Setting.create({
      siteTitle: 'Public Blog',
      siteDescription: 'Open to all',
      activeTheme: 'light'
    });

    // No authentication token
    const response = await request(app)
      .get('/api/settings');

    expect(response.status).toBe(200);
    expect(response.body.success).toBe(true);
  });

  /**
   * Test: Admin can update settings
   * Validates: Requirements 30.5
   */
  test('should allow Admin to update settings', async () => {
    const { user: admin, token } = await createUserAndToken('Admin', 'admin@example.com');

    // Create initial settings
    await Setting.create({
      siteTitle: 'Old Title',
      siteDescription: 'Old Description',
      activeTheme: 'default'
    });

    const response = await request(app)
      .put('/api/settings')
      .set('Authorization', `Bearer ${token}`)
      .send({
        siteTitle: 'New Title',
        siteDescription: 'New Description',
        activeTheme: 'dark'
      });

    expect(response.status).toBe(200);
    expect(response.body.success).toBe(true);
    expect(response.body.settings.siteTitle).toBe('New Title');
    expect(response.body.settings.siteDescription).toBe('New Description');
    expect(response.body.settings.activeTheme).toBe('dark');

    // Verify settings were updated in database
    const settings = await Setting.findOne();
    expect(settings.siteTitle).toBe('New Title');
    expect(settings.siteDescription).toBe('New Description');
    expect(settings.activeTheme).toBe('dark');
  });

  test('should allow partial update of settings', async () => {
    const { user: admin, token } = await createUserAndToken('Admin', 'admin@example.com');

    await Setting.create({
      siteTitle: 'Original Title',
      siteDescription: 'Original Description',
      activeTheme: 'default'
    });

    // Update only siteTitle
    const response = await request(app)
      .put('/api/settings')
      .set('Authorization', `Bearer ${token}`)
      .send({
        siteTitle: 'Updated Title'
      });

    expect(response.status).toBe(200);
    expect(response.body.success).toBe(true);
    expect(response.body.settings.siteTitle).toBe('Updated Title');
    expect(response.body.settings.siteDescription).toBe('Original Description'); // Unchanged
    expect(response.body.settings.activeTheme).toBe('default'); // Unchanged
  });

  test('should create settings if none exist when updating', async () => {
    const { user: admin, token } = await createUserAndToken('Admin', 'admin@example.com');

    const response = await request(app)
      .put('/api/settings')
      .set('Authorization', `Bearer ${token}`)
      .send({
        siteTitle: 'New Site',
        siteDescription: 'Brand new site',
        activeTheme: 'modern'
      });

    expect(response.status).toBe(200);
    expect(response.body.success).toBe(true);
    expect(response.body.settings.siteTitle).toBe('New Site');

    // Verify settings were created
    const settings = await Setting.findOne();
    expect(settings).not.toBeNull();
  });

  /**
   * Test: Non-Admin users cannot update settings
   * Validates: Requirements 30.5
   */
  test('should deny Editor access to update settings', async () => {
    const { user: editor, token } = await createUserAndToken('Editor', 'editor@example.com');

    await Setting.create({
      siteTitle: 'Original',
      siteDescription: 'Description',
      activeTheme: 'default'
    });

    const response = await request(app)
      .put('/api/settings')
      .set('Authorization', `Bearer ${token}`)
      .send({
        siteTitle: 'Hacked'
      });

    expect(response.status).toBe(403);
    expect(response.body.error).toBe('Authorization Error');

    // Verify settings were not changed
    const settings = await Setting.findOne();
    expect(settings.siteTitle).toBe('Original');
  });

  test('should deny Author access to update settings', async () => {
    const { user: author, token } = await createUserAndToken('Author', 'author@example.com');

    const response = await request(app)
      .put('/api/settings')
      .set('Authorization', `Bearer ${token}`)
      .send({
        siteTitle: 'Unauthorized'
      });

    expect(response.status).toBe(403);
    expect(response.body.error).toBe('Authorization Error');
  });

  test('should deny User role access to update settings', async () => {
    const { user: regularUser, token } = await createUserAndToken('User', 'user@example.com');

    const response = await request(app)
      .put('/api/settings')
      .set('Authorization', `Bearer ${token}`)
      .send({
        siteTitle: 'Unauthorized'
      });

    expect(response.status).toBe(403);
    expect(response.body.error).toBe('Authorization Error');
  });

  test('should deny unauthenticated access to update settings', async () => {
    const response = await request(app)
      .put('/api/settings')
      .send({
        siteTitle: 'Unauthorized'
      });

    expect(response.status).toBe(401);
  });
});

describe('Dashboard Statistics - Unit Tests', () => {
  /**
   * Test: Dashboard returns accurate statistics
   * Validates: Requirements 11.1, 11.2, 11.3, 11.4
   */
  test('should return accurate counts for posts, users, and comments', async () => {
    const { user: admin, token } = await createUserAndToken('Admin', 'admin@example.com');

    // Create test data
    const user1 = await User.create({
      name: 'User 1',
      email: 'user1@example.com',
      password: await bcrypt.hash('password', 10),
      role: 'Author'
    });

    const user2 = await User.create({
      name: 'User 2',
      email: 'user2@example.com',
      password: await bcrypt.hash('password', 10),
      role: 'Editor'
    });

    const post1 = await Post.create({
      title: 'Post 1',
      slug: 'post-1',
      content: 'Content 1',
      status: 'published',
      authorId: admin.id
    });

    const post2 = await Post.create({
      title: 'Post 2',
      slug: 'post-2',
      content: 'Content 2',
      status: 'draft',
      authorId: user1.id
    });

    const post3 = await Post.create({
      title: 'Post 3',
      slug: 'post-3',
      content: 'Content 3',
      status: 'published',
      authorId: user1.id
    });

    await Comment.create({
      postId: post1.id,
      userId: user1.id,
      content: 'Comment 1',
      status: 'approved'
    });

    await Comment.create({
      postId: post1.id,
      userId: user2.id,
      content: 'Comment 2',
      status: 'pending'
    });

    await Comment.create({
      postId: post2.id,
      userId: admin.id,
      content: 'Comment 3',
      status: 'approved'
    });

    await Comment.create({
      postId: post3.id,
      userId: user2.id,
      content: 'Comment 4',
      status: 'rejected'
    });

    const response = await request(app)
      .get('/api/dashboard/stats')
      .set('Authorization', `Bearer ${token}`);

    expect(response.status).toBe(200);
    expect(response.body.success).toBe(true);
    expect(response.body.stats.totalPosts).toBe(3);
    expect(response.body.stats.totalUsers).toBe(3); // admin + user1 + user2
    expect(response.body.stats.totalComments).toBe(4);
  });

  test('should return zero counts when no data exists', async () => {
    const { user: admin, token } = await createUserAndToken('Admin', 'admin@example.com');

    const response = await request(app)
      .get('/api/dashboard/stats')
      .set('Authorization', `Bearer ${token}`);

    expect(response.status).toBe(200);
    expect(response.body.success).toBe(true);
    expect(response.body.stats.totalPosts).toBe(0);
    expect(response.body.stats.totalUsers).toBe(1); // Only the admin user
    expect(response.body.stats.totalComments).toBe(0);
  });

  test('should count all posts regardless of status', async () => {
    const { user: admin, token } = await createUserAndToken('Admin', 'admin@example.com');

    await Post.create({
      title: 'Published Post',
      slug: 'published-post',
      content: 'Content',
      status: 'published',
      authorId: admin.id
    });

    await Post.create({
      title: 'Draft Post',
      slug: 'draft-post',
      content: 'Content',
      status: 'draft',
      authorId: admin.id
    });

    const response = await request(app)
      .get('/api/dashboard/stats')
      .set('Authorization', `Bearer ${token}`);

    expect(response.status).toBe(200);
    expect(response.body.stats.totalPosts).toBe(2);
  });

  test('should count all comments regardless of status', async () => {
    const { user: admin, token } = await createUserAndToken('Admin', 'admin@example.com');

    const post = await Post.create({
      title: 'Test Post',
      slug: 'test-post',
      content: 'Content',
      status: 'published',
      authorId: admin.id
    });

    await Comment.create({
      postId: post.id,
      userId: admin.id,
      content: 'Approved comment',
      status: 'approved'
    });

    await Comment.create({
      postId: post.id,
      userId: admin.id,
      content: 'Pending comment',
      status: 'pending'
    });

    await Comment.create({
      postId: post.id,
      userId: admin.id,
      content: 'Rejected comment',
      status: 'rejected'
    });

    const response = await request(app)
      .get('/api/dashboard/stats')
      .set('Authorization', `Bearer ${token}`);

    expect(response.status).toBe(200);
    expect(response.body.stats.totalComments).toBe(3);
  });

  /**
   * Test: Dashboard requires authentication
   * Validates: Requirements 11.1-11.4
   */
  test('should allow authenticated users to access dashboard stats', async () => {
    const { user: editor, token } = await createUserAndToken('Editor', 'editor@example.com');

    const response = await request(app)
      .get('/api/dashboard/stats')
      .set('Authorization', `Bearer ${token}`);

    expect(response.status).toBe(200);
    expect(response.body.success).toBe(true);
  });

  test('should allow Author to access dashboard stats', async () => {
    const { user: author, token } = await createUserAndToken('Author', 'author@example.com');

    const response = await request(app)
      .get('/api/dashboard/stats')
      .set('Authorization', `Bearer ${token}`);

    expect(response.status).toBe(200);
    expect(response.body.success).toBe(true);
  });

  test('should deny unauthenticated access to dashboard stats', async () => {
    const response = await request(app)
      .get('/api/dashboard/stats');

    expect(response.status).toBe(401);
  });

  /**
   * Test: Dashboard statistics update in real-time
   * Validates: Requirements 11.4
   */
  test('should reflect real-time changes in statistics', async () => {
    const { user: admin, token } = await createUserAndToken('Admin', 'admin@example.com');

    // Initial stats
    let response = await request(app)
      .get('/api/dashboard/stats')
      .set('Authorization', `Bearer ${token}`);

    const initialPosts = response.body.stats.totalPosts;
    const initialUsers = response.body.stats.totalUsers;

    // Add a post
    await Post.create({
      title: 'New Post',
      slug: 'new-post',
      content: 'Content',
      status: 'published',
      authorId: admin.id
    });

    // Add a user
    await User.create({
      name: 'New User',
      email: 'newuser@example.com',
      password: await bcrypt.hash('password', 10),
      role: 'User'
    });

    // Check updated stats
    response = await request(app)
      .get('/api/dashboard/stats')
      .set('Authorization', `Bearer ${token}`);

    expect(response.body.stats.totalPosts).toBe(initialPosts + 1);
    expect(response.body.stats.totalUsers).toBe(initialUsers + 1);
  });
});
