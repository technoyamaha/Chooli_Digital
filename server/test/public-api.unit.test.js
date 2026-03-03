const request = require('supertest');
const app = require('../app');
const { sequelize, User, Post, Page, Category, Tag, Comment } = require('../models');

describe('Public API Endpoints', () => {
  let testUser;
  let testCategory;
  let testTag;

  beforeAll(async () => {
    await sequelize.sync({ force: true });

    // Create test user
    testUser = await User.create({
      name: 'Test Author',
      email: 'author@test.com',
      password: 'hashedpassword',
      role: 'Author'
    });

    // Create test category
    testCategory = await Category.create({
      name: 'Technology',
      slug: 'technology'
    });

    // Create test tag
    testTag = await Tag.create({
      name: 'JavaScript',
      slug: 'javascript'
    });
  });

  afterAll(async () => {
    await sequelize.close();
  });

  describe('GET /api/public/posts/recent', () => {
    beforeEach(async () => {
      await Post.destroy({ where: {} });
    });

    test('should return 10 most recent published posts', async () => {
      // Create 15 published posts
      const posts = [];
      for (let i = 1; i <= 15; i++) {
        const post = await Post.create({
          title: `Post ${i}`,
          slug: `post-${i}`,
          content: `Content ${i}`,
          status: 'published',
          authorId: testUser.id,
          createdAt: new Date(Date.now() + i * 1000) // Ensure different timestamps
        });
        posts.push(post);
      }

      const response = await request(app)
        .get('/api/public/posts/recent')
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body.posts).toHaveLength(10);
      // Should be ordered by most recent first
      expect(response.body.posts[0].title).toBe('Post 15');
    });

    test('should only return published posts', async () => {
      // Create published and draft posts
      await Post.create({
        title: 'Published Post',
        slug: 'published-post',
        content: 'Content',
        status: 'published',
        authorId: testUser.id
      });

      await Post.create({
        title: 'Draft Post',
        slug: 'draft-post',
        content: 'Content',
        status: 'draft',
        authorId: testUser.id
      });

      const response = await request(app)
        .get('/api/public/posts/recent')
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body.posts).toHaveLength(1);
      expect(response.body.posts[0].title).toBe('Published Post');
    });

    test('should include author, categories, tags, and approved comments', async () => {
      const post = await Post.create({
        title: 'Test Post',
        slug: 'test-post',
        content: 'Content',
        status: 'published',
        authorId: testUser.id
      });

      await post.setCategories([testCategory.id]);
      await post.setTags([testTag.id]);

      await Comment.create({
        postId: post.id,
        userId: testUser.id,
        content: 'Approved comment',
        status: 'approved'
      });

      await Comment.create({
        postId: post.id,
        userId: testUser.id,
        content: 'Pending comment',
        status: 'pending'
      });

      const response = await request(app)
        .get('/api/public/posts/recent')
        .expect(200);

      expect(response.body.posts).toHaveLength(1);
      const returnedPost = response.body.posts[0];
      
      expect(returnedPost.author).toBeDefined();
      expect(returnedPost.author.name).toBe('Test Author');
      expect(returnedPost.categories).toHaveLength(1);
      expect(returnedPost.categories[0].name).toBe('Technology');
      expect(returnedPost.tags).toHaveLength(1);
      expect(returnedPost.tags[0].name).toBe('JavaScript');
      // Comments should only include approved ones
      expect(returnedPost.comments).toHaveLength(1);
    });
  });

  describe('GET /api/public/posts', () => {
    beforeEach(async () => {
      await Post.destroy({ where: {} });
    });

    test('should return paginated published posts', async () => {
      // Create 15 published posts
      for (let i = 1; i <= 15; i++) {
        await Post.create({
          title: `Post ${i}`,
          slug: `post-${i}`,
          content: `Content ${i}`,
          status: 'published',
          authorId: testUser.id
        });
      }

      const response = await request(app)
        .get('/api/public/posts?page=1&limit=10')
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body.posts).toHaveLength(10);
      expect(response.body.totalPages).toBe(2);
      expect(response.body.currentPage).toBe(1);
      expect(response.body.totalPosts).toBe(15);
    });

    test('should only return published posts even if status param is provided', async () => {
      await Post.create({
        title: 'Published Post',
        slug: 'published-post',
        content: 'Content',
        status: 'published',
        authorId: testUser.id
      });

      await Post.create({
        title: 'Draft Post',
        slug: 'draft-post',
        content: 'Content',
        status: 'draft',
        authorId: testUser.id
      });

      // Try to request draft posts (should be overridden)
      const response = await request(app)
        .get('/api/public/posts?status=draft')
        .expect(200);

      expect(response.body.posts).toHaveLength(1);
      expect(response.body.posts[0].status).toBe('published');
    });
  });

  describe('GET /api/public/posts/slug/:slug', () => {
    beforeEach(async () => {
      await Post.destroy({ where: {} });
    });

    test('should return post by slug with all associations', async () => {
      const post = await Post.create({
        title: 'Test Post',
        slug: 'test-post',
        content: 'Test content',
        status: 'published',
        authorId: testUser.id
      });

      await post.setCategories([testCategory.id]);
      await post.setTags([testTag.id]);

      const response = await request(app)
        .get('/api/public/posts/slug/test-post')
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body.post.title).toBe('Test Post');
      expect(response.body.post.author).toBeDefined();
      expect(response.body.post.categories).toHaveLength(1);
      expect(response.body.post.tags).toHaveLength(1);
    });

    test('should return 404 for non-existent slug', async () => {
      const response = await request(app)
        .get('/api/public/posts/slug/non-existent')
        .expect(404);

      expect(response.body.error).toBe('Not Found');
    });
  });

  describe('GET /api/public/pages/slug/:slug', () => {
    beforeEach(async () => {
      await Page.destroy({ where: {} });
    });

    test('should return page by slug', async () => {
      await Page.create({
        title: 'About Us',
        slug: 'about-us',
        content: 'About content',
        status: 'published'
      });

      const response = await request(app)
        .get('/api/public/pages/slug/about-us')
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body.page.title).toBe('About Us');
    });

    test('should return 404 for non-existent page slug', async () => {
      const response = await request(app)
        .get('/api/public/pages/slug/non-existent')
        .expect(404);

      expect(response.body.error).toBe('Not Found');
    });
  });

  describe('GET /api/public/posts/category/:slug', () => {
    beforeEach(async () => {
      await Post.destroy({ where: {} });
    });

    test('should return posts filtered by category', async () => {
      // Create posts with different categories
      const post1 = await Post.create({
        title: 'Tech Post 1',
        slug: 'tech-post-1',
        content: 'Content',
        status: 'published',
        authorId: testUser.id
      });
      await post1.setCategories([testCategory.id]);

      const post2 = await Post.create({
        title: 'Tech Post 2',
        slug: 'tech-post-2',
        content: 'Content',
        status: 'published',
        authorId: testUser.id
      });
      await post2.setCategories([testCategory.id]);

      // Create another category and post
      const otherCategory = await Category.create({
        name: 'Sports',
        slug: 'sports'
      });

      const post3 = await Post.create({
        title: 'Sports Post',
        slug: 'sports-post',
        content: 'Content',
        status: 'published',
        authorId: testUser.id
      });
      await post3.setCategories([otherCategory.id]);

      const response = await request(app)
        .get('/api/public/posts/category/technology')
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body.category.name).toBe('Technology');
      expect(response.body.posts).toHaveLength(2);
      expect(response.body.posts[0].title).toContain('Tech');
    });

    test('should return 404 for non-existent category', async () => {
      const response = await request(app)
        .get('/api/public/posts/category/non-existent')
        .expect(404);

      expect(response.body.error).toBe('Not Found');
    });

    test('should support pagination', async () => {
      // Create 15 posts in the category
      for (let i = 1; i <= 15; i++) {
        const post = await Post.create({
          title: `Tech Post ${i}`,
          slug: `tech-post-${i}`,
          content: 'Content',
          status: 'published',
          authorId: testUser.id
        });
        await post.setCategories([testCategory.id]);
      }

      const response = await request(app)
        .get('/api/public/posts/category/technology?page=1&limit=10')
        .expect(200);

      expect(response.body.posts).toHaveLength(10);
      expect(response.body.totalPages).toBe(2);
      expect(response.body.currentPage).toBe(1);
    });

    test('should only return published posts', async () => {
      const publishedPost = await Post.create({
        title: 'Published Tech Post',
        slug: 'published-tech-post',
        content: 'Content',
        status: 'published',
        authorId: testUser.id
      });
      await publishedPost.setCategories([testCategory.id]);

      const draftPost = await Post.create({
        title: 'Draft Tech Post',
        slug: 'draft-tech-post',
        content: 'Content',
        status: 'draft',
        authorId: testUser.id
      });
      await draftPost.setCategories([testCategory.id]);

      const response = await request(app)
        .get('/api/public/posts/category/technology')
        .expect(200);

      expect(response.body.posts).toHaveLength(1);
      expect(response.body.posts[0].title).toBe('Published Tech Post');
    });

    test('should include author, categories, tags, and approved comments', async () => {
      const post = await Post.create({
        title: 'Tech Post',
        slug: 'tech-post',
        content: 'Content',
        status: 'published',
        authorId: testUser.id
      });
      await post.setCategories([testCategory.id]);
      await post.setTags([testTag.id]);

      await Comment.create({
        postId: post.id,
        userId: testUser.id,
        content: 'Approved comment',
        status: 'approved'
      });

      await Comment.create({
        postId: post.id,
        userId: testUser.id,
        content: 'Pending comment',
        status: 'pending'
      });

      const response = await request(app)
        .get('/api/public/posts/category/technology')
        .expect(200);

      const returnedPost = response.body.posts[0];
      expect(returnedPost.author).toBeDefined();
      expect(returnedPost.categories).toHaveLength(1);
      expect(returnedPost.tags).toHaveLength(1);
      expect(returnedPost.comments).toHaveLength(1);
      expect(returnedPost.comments[0].content).toBe('Approved comment');
    });
  });
});
