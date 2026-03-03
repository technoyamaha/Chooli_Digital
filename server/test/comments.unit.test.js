/**
 * Unit Tests for Comment System
 * Feature: reactpress
 * Task: 10. Implement comment system
 * 
 * These tests validate the comment system functionality including
 * creation, status updates, and deletion.
 */

const request = require('supertest');
const app = require('../app');
const { sequelize, User, Post, Comment } = require('../models');
const jwt = require('jsonwebtoken');

// Test database setup
beforeAll(async () => {
  await sequelize.authenticate();
});

afterAll(async () => {
  await sequelize.close();
});

// Helper function to create a test user and get token
const createUserAndToken = async (role = 'User', email = null) => {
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

// Helper function to create a test post
const createTestPost = async (authorId) => {
  return await Post.create({
    title: 'Test Post',
    slug: `test-post-${Date.now()}`,
    content: 'Test content',
    status: 'published',
    authorId
  });
};

// Clean up after each test
afterEach(async () => {
  try {
    await Comment.destroy({ where: {}, force: true });
    await Post.destroy({ where: {}, force: true });
    await User.destroy({ where: {}, force: true });
  } catch (error) {
    // Ignore cleanup errors
  }
});

describe('Comment System - Unit Tests', () => {
  /**
   * Test: Create comment with valid content
   * Validates: Requirements 9.1, 9.3
   */
  test('should create comment with pending status for authenticated user', async () => {
    const { user, token } = await createUserAndToken();
    const post = await createTestPost(user.id);

    const response = await request(app)
      .post('/api/comments')
      .set('Authorization', `Bearer ${token}`)
      .send({
        postId: post.id,
        content: 'This is a great post!'
      });

    expect(response.status).toBe(201);
    expect(response.body.success).toBe(true);
    expect(response.body.comment.content).toBe('This is a great post!');
    expect(response.body.comment.status).toBe('pending');
    expect(response.body.comment.userId).toBe(user.id);
    expect(response.body.comment.postId).toBe(post.id);
  });

  /**
   * Test: Reject empty comment
   * Validates: Requirements 9.2
   */
  test('should reject comment with empty content', async () => {
    const { user, token } = await createUserAndToken();
    const post = await createTestPost(user.id);

    const response = await request(app)
      .post('/api/comments')
      .set('Authorization', `Bearer ${token}`)
      .send({
        postId: post.id,
        content: ''
      });

    expect(response.status).toBe(400);
    expect(response.body.error).toBe('Validation failed');
    expect(response.body.message).toMatch(/content is required/i);
  });

  test('should reject comment with whitespace-only content', async () => {
    const { user, token } = await createUserAndToken();
    const post = await createTestPost(user.id);

    const response = await request(app)
      .post('/api/comments')
      .set('Authorization', `Bearer ${token}`)
      .send({
        postId: post.id,
        content: '   '
      });

    expect(response.status).toBe(400);
    expect(response.body.error).toBe('Validation failed');
  });

  /**
   * Test: Reject comment without authentication
   * Validates: Requirements 9.1
   */
  test('should reject comment creation without authentication', async () => {
    const { user } = await createUserAndToken();
    const post = await createTestPost(user.id);

    const response = await request(app)
      .post('/api/comments')
      .send({
        postId: post.id,
        content: 'This should fail'
      });

    expect(response.status).toBe(401);
  });

  /**
   * Test: Reject comment on non-existent post
   */
  test('should reject comment on non-existent post', async () => {
    const { token } = await createUserAndToken();

    const response = await request(app)
      .post('/api/comments')
      .set('Authorization', `Bearer ${token}`)
      .send({
        postId: 99999,
        content: 'This post does not exist'
      });

    expect(response.status).toBe(404);
    expect(response.body.error).toBe('Not Found');
    expect(response.body.message).toMatch(/post not found/i);
  });

  /**
   * Test: Get comments by post
   * Validates: Requirements 9.1
   */
  test('should retrieve all comments for a post', async () => {
    const { user, token } = await createUserAndToken();
    const post = await createTestPost(user.id);

    // Create multiple comments
    await Comment.create({
      postId: post.id,
      userId: user.id,
      content: 'First comment',
      status: 'approved'
    });

    await Comment.create({
      postId: post.id,
      userId: user.id,
      content: 'Second comment',
      status: 'pending'
    });

    const response = await request(app)
      .get(`/api/comments/post/${post.id}`);

    expect(response.status).toBe(200);
    expect(response.body.success).toBe(true);
    expect(response.body.comments).toHaveLength(2);
  });

  /**
   * Test: Filter comments by status
   * Validates: Requirements 9.7
   */
  test('should filter comments by status', async () => {
    const { user } = await createUserAndToken();
    const post = await createTestPost(user.id);

    // Create comments with different statuses
    await Comment.create({
      postId: post.id,
      userId: user.id,
      content: 'Approved comment',
      status: 'approved'
    });

    await Comment.create({
      postId: post.id,
      userId: user.id,
      content: 'Pending comment',
      status: 'pending'
    });

    await Comment.create({
      postId: post.id,
      userId: user.id,
      content: 'Rejected comment',
      status: 'rejected'
    });

    // Get only approved comments
    const response = await request(app)
      .get(`/api/comments/post/${post.id}?status=approved`);

    expect(response.status).toBe(200);
    expect(response.body.comments).toHaveLength(1);
    expect(response.body.comments[0].status).toBe('approved');
  });

  /**
   * Test: Get all comments (Editor+)
   * Validates: Requirements 9.1
   */
  test('should allow Editor to get all comments', async () => {
    const { user } = await createUserAndToken('User');
    const { token: editorToken } = await createUserAndToken('Editor');
    const post = await createTestPost(user.id);

    // Create comments
    await Comment.create({
      postId: post.id,
      userId: user.id,
      content: 'First comment',
      status: 'approved'
    });

    await Comment.create({
      postId: post.id,
      userId: user.id,
      content: 'Second comment',
      status: 'pending'
    });

    const response = await request(app)
      .get('/api/comments')
      .set('Authorization', `Bearer ${editorToken}`);

    expect(response.status).toBe(200);
    expect(response.body.success).toBe(true);
    expect(response.body.comments).toHaveLength(2);
    expect(response.body.comments[0].post).toBeDefined();
    expect(response.body.comments[0].author).toBeDefined();
  });

  test('should filter all comments by status', async () => {
    const { user } = await createUserAndToken('User');
    const { token: editorToken } = await createUserAndToken('Editor');
    const post = await createTestPost(user.id);

    // Create comments with different statuses
    await Comment.create({
      postId: post.id,
      userId: user.id,
      content: 'Approved comment',
      status: 'approved'
    });

    await Comment.create({
      postId: post.id,
      userId: user.id,
      content: 'Pending comment',
      status: 'pending'
    });

    const response = await request(app)
      .get('/api/comments?status=pending')
      .set('Authorization', `Bearer ${editorToken}`);

    expect(response.status).toBe(200);
    expect(response.body.comments).toHaveLength(1);
    expect(response.body.comments[0].status).toBe('pending');
  });

  test('should prevent regular user from getting all comments', async () => {
    const { token } = await createUserAndToken('User');

    const response = await request(app)
      .get('/api/comments')
      .set('Authorization', `Bearer ${token}`);

    expect(response.status).toBe(403);
  });

  /**
   * Test: Update comment status (Editor)
   * Validates: Requirements 9.4, 9.5
   */
  test('should allow Editor to approve comment', async () => {
    const { user: regularUser } = await createUserAndToken('User');
    const { token: editorToken } = await createUserAndToken('Editor');
    const post = await createTestPost(regularUser.id);

    const comment = await Comment.create({
      postId: post.id,
      userId: regularUser.id,
      content: 'Pending comment',
      status: 'pending'
    });

    const response = await request(app)
      .patch(`/api/comments/${comment.id}/status`)
      .set('Authorization', `Bearer ${editorToken}`)
      .send({ status: 'approved' });

    expect(response.status).toBe(200);
    expect(response.body.success).toBe(true);
    expect(response.body.comment.status).toBe('approved');
  });

  test('should allow Editor to reject comment', async () => {
    const { user: regularUser } = await createUserAndToken('User');
    const { token: editorToken } = await createUserAndToken('Editor');
    const post = await createTestPost(regularUser.id);

    const comment = await Comment.create({
      postId: post.id,
      userId: regularUser.id,
      content: 'Pending comment',
      status: 'pending'
    });

    const response = await request(app)
      .patch(`/api/comments/${comment.id}/status`)
      .set('Authorization', `Bearer ${editorToken}`)
      .send({ status: 'rejected' });

    expect(response.status).toBe(200);
    expect(response.body.success).toBe(true);
    expect(response.body.comment.status).toBe('rejected');
  });

  /**
   * Test: Prevent non-Editor from updating comment status
   * Validates: Requirements 9.4, 9.5
   */
  test('should prevent regular user from updating comment status', async () => {
    const { user, token } = await createUserAndToken('User');
    const post = await createTestPost(user.id);

    const comment = await Comment.create({
      postId: post.id,
      userId: user.id,
      content: 'My comment',
      status: 'pending'
    });

    const response = await request(app)
      .patch(`/api/comments/${comment.id}/status`)
      .set('Authorization', `Bearer ${token}`)
      .send({ status: 'approved' });

    expect(response.status).toBe(403);
  });

  test('should prevent Author from updating comment status', async () => {
    const { user, token } = await createUserAndToken('Author');
    const post = await createTestPost(user.id);

    const comment = await Comment.create({
      postId: post.id,
      userId: user.id,
      content: 'My comment',
      status: 'pending'
    });

    const response = await request(app)
      .patch(`/api/comments/${comment.id}/status`)
      .set('Authorization', `Bearer ${token}`)
      .send({ status: 'approved' });

    expect(response.status).toBe(403);
  });

  /**
   * Test: Validate status values
   */
  test('should reject invalid status value', async () => {
    const { user: regularUser } = await createUserAndToken('User');
    const { token: editorToken } = await createUserAndToken('Editor');
    const post = await createTestPost(regularUser.id);

    const comment = await Comment.create({
      postId: post.id,
      userId: regularUser.id,
      content: 'Test comment',
      status: 'pending'
    });

    const response = await request(app)
      .patch(`/api/comments/${comment.id}/status`)
      .set('Authorization', `Bearer ${editorToken}`)
      .send({ status: 'invalid' });

    expect(response.status).toBe(400);
    expect(response.body.error).toBe('Validation failed');
  });

  /**
   * Test: Delete comment (Editor)
   * Validates: Requirements 9.6
   */
  test('should allow Editor to delete comment', async () => {
    const { user: regularUser } = await createUserAndToken('User');
    const { token: editorToken } = await createUserAndToken('Editor');
    const post = await createTestPost(regularUser.id);

    const comment = await Comment.create({
      postId: post.id,
      userId: regularUser.id,
      content: 'Comment to delete',
      status: 'approved'
    });

    const response = await request(app)
      .delete(`/api/comments/${comment.id}`)
      .set('Authorization', `Bearer ${editorToken}`);

    expect(response.status).toBe(200);
    expect(response.body.success).toBe(true);
    expect(response.body.message).toMatch(/deleted successfully/i);

    // Verify comment is deleted
    const deletedComment = await Comment.findByPk(comment.id);
    expect(deletedComment).toBeNull();
  });

  test('should allow Admin to delete comment', async () => {
    const { user: regularUser } = await createUserAndToken('User');
    const { token: adminToken } = await createUserAndToken('Admin');
    const post = await createTestPost(regularUser.id);

    const comment = await Comment.create({
      postId: post.id,
      userId: regularUser.id,
      content: 'Comment to delete',
      status: 'approved'
    });

    const response = await request(app)
      .delete(`/api/comments/${comment.id}`)
      .set('Authorization', `Bearer ${adminToken}`);

    expect(response.status).toBe(200);
    expect(response.body.success).toBe(true);
  });

  /**
   * Test: Prevent non-Editor from deleting comments
   * Validates: Requirements 9.6
   */
  test('should prevent regular user from deleting comments', async () => {
    const { user, token } = await createUserAndToken('User');
    const post = await createTestPost(user.id);

    const comment = await Comment.create({
      postId: post.id,
      userId: user.id,
      content: 'My comment',
      status: 'approved'
    });

    const response = await request(app)
      .delete(`/api/comments/${comment.id}`)
      .set('Authorization', `Bearer ${token}`);

    expect(response.status).toBe(403);
  });

  test('should prevent Author from deleting comments', async () => {
    const { user, token } = await createUserAndToken('Author');
    const post = await createTestPost(user.id);

    const comment = await Comment.create({
      postId: post.id,
      userId: user.id,
      content: 'My comment',
      status: 'approved'
    });

    const response = await request(app)
      .delete(`/api/comments/${comment.id}`)
      .set('Authorization', `Bearer ${token}`);

    expect(response.status).toBe(403);
  });

  /**
   * Test: Handle non-existent comment
   */
  test('should return 404 when updating non-existent comment', async () => {
    const { token } = await createUserAndToken('Editor');

    const response = await request(app)
      .patch('/api/comments/99999/status')
      .set('Authorization', `Bearer ${token}`)
      .send({ status: 'approved' });

    expect(response.status).toBe(404);
    expect(response.body.error).toBe('Not Found');
  });

  test('should return 404 when deleting non-existent comment', async () => {
    const { token } = await createUserAndToken('Editor');

    const response = await request(app)
      .delete('/api/comments/99999')
      .set('Authorization', `Bearer ${token}`);

    expect(response.status).toBe(404);
    expect(response.body.error).toBe('Not Found');
  });
});
