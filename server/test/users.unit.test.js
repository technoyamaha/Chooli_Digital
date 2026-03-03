/**
 * Unit Tests for User Management
 * Feature: reactpress
 * Task: 11. Implement user management
 * 
 * These tests validate user management functionality including
 * CRUD operations, authorization, and validation.
 */

const request = require('supertest');
const app = require('../app');
const { sequelize, User } = require('../models');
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
    await User.destroy({ where: {}, force: true });
  } catch (error) {
    // Ignore cleanup errors
  }
});

describe('User Management - Unit Tests', () => {
  /**
   * Test: Admin can get all users
   * Validates: Requirements 10.1
   */
  test('should allow Admin to get all users with pagination', async () => {
    const { user: admin, token } = await createUserAndToken('Admin', 'admin@example.com');

    // Create additional test users
    await User.create({
      name: 'User 1',
      email: 'user1@example.com',
      password: await bcrypt.hash('password', 10),
      role: 'User'
    });

    await User.create({
      name: 'Editor 1',
      email: 'editor1@example.com',
      password: await bcrypt.hash('password', 10),
      role: 'Editor'
    });

    const response = await request(app)
      .get('/api/users')
      .set('Authorization', `Bearer ${token}`);

    expect(response.status).toBe(200);
    expect(response.body.success).toBe(true);
    expect(response.body.users).toBeInstanceOf(Array);
    expect(response.body.users.length).toBe(3); // admin + 2 created users
    expect(response.body.totalUsers).toBe(3);
    
    // Verify password is not returned
    response.body.users.forEach(user => {
      expect(user.password).toBeUndefined();
    });
  });

  test('should filter users by role', async () => {
    const { user: admin, token } = await createUserAndToken('Admin', 'admin@example.com');

    // Create users with different roles
    await User.create({
      name: 'Editor 1',
      email: 'editor1@example.com',
      password: await bcrypt.hash('password', 10),
      role: 'Editor'
    });

    await User.create({
      name: 'Editor 2',
      email: 'editor2@example.com',
      password: await bcrypt.hash('password', 10),
      role: 'Editor'
    });

    await User.create({
      name: 'User 1',
      email: 'user1@example.com',
      password: await bcrypt.hash('password', 10),
      role: 'User'
    });

    const response = await request(app)
      .get('/api/users?role=Editor')
      .set('Authorization', `Bearer ${token}`);

    expect(response.status).toBe(200);
    expect(response.body.success).toBe(true);
    expect(response.body.users.length).toBe(2);
    response.body.users.forEach(user => {
      expect(user.role).toBe('Editor');
    });
  });

  /**
   * Test: Admin can get user by ID
   * Validates: Requirements 10.1
   */
  test('should allow Admin to get user by ID', async () => {
    const { user: admin, token } = await createUserAndToken('Admin', 'admin@example.com');

    const testUser = await User.create({
      name: 'Test User',
      email: 'testuser@example.com',
      password: await bcrypt.hash('password', 10),
      role: 'Author'
    });

    const response = await request(app)
      .get(`/api/users/${testUser.id}`)
      .set('Authorization', `Bearer ${token}`);

    expect(response.status).toBe(200);
    expect(response.body.success).toBe(true);
    expect(response.body.user.id).toBe(testUser.id);
    expect(response.body.user.email).toBe('testuser@example.com');
    expect(response.body.user.password).toBeUndefined(); // Password should not be returned
  });

  test('should return 404 for non-existent user ID', async () => {
    const { user: admin, token } = await createUserAndToken('Admin', 'admin@example.com');

    const response = await request(app)
      .get('/api/users/99999')
      .set('Authorization', `Bearer ${token}`);

    expect(response.status).toBe(404);
    expect(response.body.error).toBe('Not Found');
    expect(response.body.message).toBe('User not found');
  });

  /**
   * Test: Admin can create users
   * Validates: Requirements 10.1, 10.5, 10.6
   */
  test('should allow Admin to create a new user', async () => {
    const { user: admin, token } = await createUserAndToken('Admin', 'admin@example.com');

    const response = await request(app)
      .post('/api/users')
      .set('Authorization', `Bearer ${token}`)
      .send({
        name: 'New User',
        email: 'newuser@example.com',
        password: 'password123',
        role: 'Editor'
      });

    expect(response.status).toBe(201);
    expect(response.body.success).toBe(true);
    expect(response.body.user.name).toBe('New User');
    expect(response.body.user.email).toBe('newuser@example.com');
    expect(response.body.user.role).toBe('Editor');
    expect(response.body.user.password).toBeUndefined(); // Password should not be returned

    // Verify password was hashed
    const createdUser = await User.findOne({ where: { email: 'newuser@example.com' } });
    expect(createdUser.password).not.toBe('password123');
    expect(createdUser.password.length).toBeGreaterThan(20); // Bcrypt hash is long
  });

  test('should reject user creation with duplicate email', async () => {
    const { user: admin, token } = await createUserAndToken('Admin', 'admin@example.com');

    // Create first user
    await User.create({
      name: 'Existing User',
      email: 'existing@example.com',
      password: await bcrypt.hash('password', 10),
      role: 'User'
    });

    // Try to create user with same email
    const response = await request(app)
      .post('/api/users')
      .set('Authorization', `Bearer ${token}`)
      .send({
        name: 'Duplicate User',
        email: 'existing@example.com',
        password: 'password123',
        role: 'User'
      });

    expect(response.status).toBe(400);
    expect(response.body.error).toBe('Validation failed');
    expect(response.body.message).toBe('Email already exists');
  });

  test('should reject user creation with invalid role', async () => {
    const { user: admin, token } = await createUserAndToken('Admin', 'admin@example.com');

    const response = await request(app)
      .post('/api/users')
      .set('Authorization', `Bearer ${token}`)
      .send({
        name: 'New User',
        email: 'newuser@example.com',
        password: 'password123',
        role: 'InvalidRole'
      });

    expect(response.status).toBe(400);
    expect(response.body.error).toBe('Validation failed');
    expect(response.body.message).toContain('Invalid role');
  });

  test('should reject user creation with invalid email format', async () => {
    const { user: admin, token } = await createUserAndToken('Admin', 'admin@example.com');

    const response = await request(app)
      .post('/api/users')
      .set('Authorization', `Bearer ${token}`)
      .send({
        name: 'New User',
        email: 'not-an-email',
        password: 'password123',
        role: 'User'
      });

    expect(response.status).toBe(400);
    expect(response.body.error).toBe('Validation failed');
    expect(response.body.message).toBe('Invalid email format');
  });

  /**
   * Test: Admin can update users
   * Validates: Requirements 10.2, 10.5, 10.6
   */
  test('should allow Admin to update a user', async () => {
    const { user: admin, token } = await createUserAndToken('Admin', 'admin@example.com');

    const testUser = await User.create({
      name: 'Original Name',
      email: 'original@example.com',
      password: await bcrypt.hash('password', 10),
      role: 'User'
    });

    const response = await request(app)
      .put(`/api/users/${testUser.id}`)
      .set('Authorization', `Bearer ${token}`)
      .send({
        name: 'Updated Name',
        role: 'Editor'
      });

    expect(response.status).toBe(200);
    expect(response.body.success).toBe(true);
    expect(response.body.user.name).toBe('Updated Name');
    expect(response.body.user.role).toBe('Editor');
    expect(response.body.user.email).toBe('original@example.com'); // Email unchanged
    expect(response.body.user.password).toBeUndefined();
  });

  test('should allow Admin to update user password', async () => {
    const { user: admin, token } = await createUserAndToken('Admin', 'admin@example.com');

    const testUser = await User.create({
      name: 'Test User',
      email: 'testuser@example.com',
      password: await bcrypt.hash('oldpassword', 10),
      role: 'User'
    });

    const response = await request(app)
      .put(`/api/users/${testUser.id}`)
      .set('Authorization', `Bearer ${token}`)
      .send({
        password: 'newpassword123'
      });

    expect(response.status).toBe(200);
    expect(response.body.success).toBe(true);

    // Verify password was updated and hashed
    const updatedUser = await User.findByPk(testUser.id);
    expect(updatedUser.password).not.toBe('newpassword123');
    expect(updatedUser.password).not.toBe(testUser.password);
    
    // Verify new password works
    const isValid = await bcrypt.compare('newpassword123', updatedUser.password);
    expect(isValid).toBe(true);
  });

  test('should reject update with duplicate email', async () => {
    const { user: admin, token } = await createUserAndToken('Admin', 'admin@example.com');

    // Create two users
    const user1 = await User.create({
      name: 'User 1',
      email: 'user1@example.com',
      password: await bcrypt.hash('password', 10),
      role: 'User'
    });

    const user2 = await User.create({
      name: 'User 2',
      email: 'user2@example.com',
      password: await bcrypt.hash('password', 10),
      role: 'User'
    });

    // Try to update user2 with user1's email
    const response = await request(app)
      .put(`/api/users/${user2.id}`)
      .set('Authorization', `Bearer ${token}`)
      .send({
        email: 'user1@example.com'
      });

    expect(response.status).toBe(400);
    expect(response.body.error).toBe('Validation failed');
    expect(response.body.message).toBe('Email already exists');
  });

  /**
   * Test: Admin can delete users
   * Validates: Requirements 10.3
   */
  test('should allow Admin to delete a user', async () => {
    const { user: admin, token } = await createUserAndToken('Admin', 'admin@example.com');

    const testUser = await User.create({
      name: 'User to Delete',
      email: 'delete@example.com',
      password: await bcrypt.hash('password', 10),
      role: 'User'
    });

    const response = await request(app)
      .delete(`/api/users/${testUser.id}`)
      .set('Authorization', `Bearer ${token}`);

    expect(response.status).toBe(200);
    expect(response.body.success).toBe(true);
    expect(response.body.message).toBe('User deleted successfully');

    // Verify user was deleted
    const deletedUser = await User.findByPk(testUser.id);
    expect(deletedUser).toBeNull();
  });

  test('should return 404 when deleting non-existent user', async () => {
    const { user: admin, token } = await createUserAndToken('Admin', 'admin@example.com');

    const response = await request(app)
      .delete('/api/users/99999')
      .set('Authorization', `Bearer ${token}`);

    expect(response.status).toBe(404);
    expect(response.body.error).toBe('Not Found');
    expect(response.body.message).toBe('User not found');
  });

  /**
   * Test: Non-Admin users cannot manage users
   * Validates: Requirements 10.4
   */
  test('should deny Editor access to user management', async () => {
    const { user: editor, token } = await createUserAndToken('Editor', 'editor@example.com');

    const response = await request(app)
      .get('/api/users')
      .set('Authorization', `Bearer ${token}`);

    expect(response.status).toBe(403);
    expect(response.body.error).toBe('Authorization Error');
  });

  test('should deny Author access to user management', async () => {
    const { user: author, token } = await createUserAndToken('Author', 'author@example.com');

    const response = await request(app)
      .post('/api/users')
      .set('Authorization', `Bearer ${token}`)
      .send({
        name: 'New User',
        email: 'newuser@example.com',
        password: 'password123',
        role: 'User'
      });

    expect(response.status).toBe(403);
    expect(response.body.error).toBe('Authorization Error');
  });

  test('should deny User role access to user management', async () => {
    const { user: regularUser, token } = await createUserAndToken('User', 'user@example.com');

    const response = await request(app)
      .get('/api/users')
      .set('Authorization', `Bearer ${token}`);

    expect(response.status).toBe(403);
    expect(response.body.error).toBe('Authorization Error');
  });

  test('should deny unauthenticated access to user management', async () => {
    const response = await request(app)
      .get('/api/users');

    expect(response.status).toBe(401);
  });

  /**
   * Test: Password never returned in responses
   * Validates: Requirements 33.3
   */
  test('should never return password in getAllUsers response', async () => {
    const { user: admin, token } = await createUserAndToken('Admin', 'admin@example.com');

    await User.create({
      name: 'Test User',
      email: 'test@example.com',
      password: await bcrypt.hash('password', 10),
      role: 'User'
    });

    const response = await request(app)
      .get('/api/users')
      .set('Authorization', `Bearer ${token}`);

    expect(response.status).toBe(200);
    response.body.users.forEach(user => {
      expect(user.password).toBeUndefined();
      expect(Object.keys(user)).not.toContain('password');
    });
  });

  test('should never return password in getUserById response', async () => {
    const { user: admin, token } = await createUserAndToken('Admin', 'admin@example.com');

    const testUser = await User.create({
      name: 'Test User',
      email: 'test@example.com',
      password: await bcrypt.hash('password', 10),
      role: 'User'
    });

    const response = await request(app)
      .get(`/api/users/${testUser.id}`)
      .set('Authorization', `Bearer ${token}`);

    expect(response.status).toBe(200);
    expect(response.body.user.password).toBeUndefined();
    expect(Object.keys(response.body.user)).not.toContain('password');
  });

  test('should never return password in createUser response', async () => {
    const { user: admin, token } = await createUserAndToken('Admin', 'admin@example.com');

    const response = await request(app)
      .post('/api/users')
      .set('Authorization', `Bearer ${token}`)
      .send({
        name: 'New User',
        email: 'newuser@example.com',
        password: 'password123',
        role: 'User'
      });

    expect(response.status).toBe(201);
    expect(response.body.user.password).toBeUndefined();
    expect(Object.keys(response.body.user)).not.toContain('password');
  });

  test('should never return password in updateUser response', async () => {
    const { user: admin, token } = await createUserAndToken('Admin', 'admin@example.com');

    const testUser = await User.create({
      name: 'Test User',
      email: 'test@example.com',
      password: await bcrypt.hash('password', 10),
      role: 'User'
    });

    const response = await request(app)
      .put(`/api/users/${testUser.id}`)
      .set('Authorization', `Bearer ${token}`)
      .send({
        name: 'Updated Name'
      });

    expect(response.status).toBe(200);
    expect(response.body.user.password).toBeUndefined();
    expect(Object.keys(response.body.user)).not.toContain('password');
  });
});
