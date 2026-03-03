const request = require('supertest');
const app = require('../app');
const { sequelize } = require('../models');
const path = require('path');
const fs = require('fs');

describe('Media Upload System', () => {
  let authToken;
  let editorToken;
  let authorToken;

  beforeAll(async () => {
    await sequelize.sync({ force: true });

    // Create test users
    const adminRes = await request(app)
      .post('/api/auth/register')
      .send({
        name: 'Admin User',
        email: 'admin@test.com',
        password: 'password123'
      });

    // Update to Admin role
    const { User } = require('../models');
    await User.update({ role: 'Admin' }, { where: { email: 'admin@test.com' } });

    const adminLogin = await request(app)
      .post('/api/auth/login')
      .send({
        email: 'admin@test.com',
        password: 'password123'
      });
    authToken = adminLogin.body.token;

    // Create Editor user
    const editorRes = await request(app)
      .post('/api/auth/register')
      .send({
        name: 'Editor User',
        email: 'editor@test.com',
        password: 'password123'
      });

    await User.update({ role: 'Editor' }, { where: { email: 'editor@test.com' } });

    const editorLogin = await request(app)
      .post('/api/auth/login')
      .send({
        email: 'editor@test.com',
        password: 'password123'
      });
    editorToken = editorLogin.body.token;

    // Create Author user
    const authorRes = await request(app)
      .post('/api/auth/register')
      .send({
        name: 'Author User',
        email: 'author@test.com',
        password: 'password123'
      });

    await User.update({ role: 'Author' }, { where: { email: 'author@test.com' } });

    const authorLogin = await request(app)
      .post('/api/auth/login')
      .send({
        email: 'author@test.com',
        password: 'password123'
      });
    authorToken = authorLogin.body.token;
  });

  afterAll(async () => {
    // Clean up uploaded test files
    const uploadsDir = path.join(__dirname, '../uploads');
    const files = fs.readdirSync(uploadsDir);
    files.forEach(file => {
      if (file !== '.gitkeep') {
        fs.unlinkSync(path.join(uploadsDir, file));
      }
    });

    await sequelize.close();
  });

  describe('POST /api/media/upload', () => {
    test('should upload valid image file', async () => {
      // Create a test image buffer
      const testImagePath = path.join(__dirname, 'test-image.png');
      
      // Create a simple 1x1 PNG if it doesn't exist
      if (!fs.existsSync(testImagePath)) {
        const pngBuffer = Buffer.from([
          0x89, 0x50, 0x4E, 0x47, 0x0D, 0x0A, 0x1A, 0x0A,
          0x00, 0x00, 0x00, 0x0D, 0x49, 0x48, 0x44, 0x52,
          0x00, 0x00, 0x00, 0x01, 0x00, 0x00, 0x00, 0x01,
          0x08, 0x06, 0x00, 0x00, 0x00, 0x1F, 0x15, 0xC4,
          0x89, 0x00, 0x00, 0x00, 0x0A, 0x49, 0x44, 0x41,
          0x54, 0x78, 0x9C, 0x63, 0x00, 0x01, 0x00, 0x00,
          0x05, 0x00, 0x01, 0x0D, 0x0A, 0x2D, 0xB4, 0x00,
          0x00, 0x00, 0x00, 0x49, 0x45, 0x4E, 0x44, 0xAE,
          0x42, 0x60, 0x82
        ]);
        fs.writeFileSync(testImagePath, pngBuffer);
      }

      const res = await request(app)
        .post('/api/media/upload')
        .set('Authorization', `Bearer ${authToken}`)
        .attach('file', testImagePath);

      expect(res.status).toBe(201);
      expect(res.body.success).toBe(true);
      expect(res.body.file).toBeDefined();
      expect(res.body.file.filename).toBeDefined();
      expect(res.body.file.path).toMatch(/^\/uploads\//);
      expect(res.body.file.mimetype).toBe('image/png');
    });

    test('should reject upload without authentication', async () => {
      const testImagePath = path.join(__dirname, 'test-image.png');

      const res = await request(app)
        .post('/api/media/upload')
        .attach('file', testImagePath);

      expect(res.status).toBe(401);
    });

    test('should reject non-image file types', async () => {
      // Create a test text file
      const testFilePath = path.join(__dirname, 'test-file.txt');
      fs.writeFileSync(testFilePath, 'This is a test file');

      const res = await request(app)
        .post('/api/media/upload')
        .set('Authorization', `Bearer ${authToken}`)
        .attach('file', testFilePath);

      expect(res.status).toBe(400);
      expect(res.body.error).toBe('File upload error');
      expect(res.body.message).toMatch(/Invalid file type/);

      // Clean up
      fs.unlinkSync(testFilePath);
    });

    test('should reject upload without file', async () => {
      const res = await request(app)
        .post('/api/media/upload')
        .set('Authorization', `Bearer ${authToken}`);

      expect(res.status).toBe(400);
    });
  });

  describe('GET /api/media', () => {
    test('should get all media files with pagination', async () => {
      const res = await request(app)
        .get('/api/media')
        .set('Authorization', `Bearer ${authToken}`);

      expect(res.status).toBe(200);
      expect(res.body.success).toBe(true);
      expect(res.body.files).toBeDefined();
      expect(Array.isArray(res.body.files)).toBe(true);
      expect(res.body.pagination).toBeDefined();
      expect(res.body.pagination.currentPage).toBe(1);
      expect(res.body.pagination.totalFiles).toBeGreaterThanOrEqual(0);
    });

    test('should support pagination parameters', async () => {
      const res = await request(app)
        .get('/api/media?page=1&limit=5')
        .set('Authorization', `Bearer ${authToken}`);

      expect(res.status).toBe(200);
      expect(res.body.pagination.limit).toBe(5);
      expect(res.body.files.length).toBeLessThanOrEqual(5);
    });

    test('should reject request without authentication', async () => {
      const res = await request(app)
        .get('/api/media');

      expect(res.status).toBe(401);
    });
  });

  describe('DELETE /api/media/:filename', () => {
    let testFilename;

    beforeEach(async () => {
      // Upload a test file
      const testImagePath = path.join(__dirname, 'test-image.png');
      const uploadRes = await request(app)
        .post('/api/media/upload')
        .set('Authorization', `Bearer ${authToken}`)
        .attach('file', testImagePath);

      testFilename = uploadRes.body.file.filename;
    });

    test('should delete media file as Editor', async () => {
      const res = await request(app)
        .delete(`/api/media/${testFilename}`)
        .set('Authorization', `Bearer ${editorToken}`);

      expect(res.status).toBe(200);
      expect(res.body.success).toBe(true);
      expect(res.body.message).toMatch(/deleted successfully/);

      // Verify file is deleted
      const uploadsDir = path.join(__dirname, '../uploads');
      const filePath = path.join(uploadsDir, testFilename);
      expect(fs.existsSync(filePath)).toBe(false);
    });

    test('should delete media file as Admin', async () => {
      const res = await request(app)
        .delete(`/api/media/${testFilename}`)
        .set('Authorization', `Bearer ${authToken}`);

      expect(res.status).toBe(200);
      expect(res.body.success).toBe(true);
    });

    test('should reject deletion by Author', async () => {
      const res = await request(app)
        .delete(`/api/media/${testFilename}`)
        .set('Authorization', `Bearer ${authorToken}`);

      expect(res.status).toBe(403);
    });

    test('should reject deletion without authentication', async () => {
      const res = await request(app)
        .delete(`/api/media/${testFilename}`);

      expect(res.status).toBe(401);
    });

    test('should return 404 for non-existent file', async () => {
      const res = await request(app)
        .delete('/api/media/nonexistent-file.jpg')
        .set('Authorization', `Bearer ${editorToken}`);

      expect(res.status).toBe(404);
    });

    test('should reject directory traversal attempts', async () => {
      // Test with encoded path traversal
      const res = await request(app)
        .delete('/api/media/..%2F..%2F..%2Fetc%2Fpasswd')
        .set('Authorization', `Bearer ${editorToken}`);

      expect(res.status).toBe(400);
      expect(res.body.message).toMatch(/Invalid filename/);
    });

    test('should not allow deleting .gitkeep', async () => {
      const res = await request(app)
        .delete('/api/media/.gitkeep')
        .set('Authorization', `Bearer ${editorToken}`);

      expect(res.status).toBe(403);
      expect(res.body.message).toMatch(/Cannot delete system files/);
    });
  });

  describe('Static file serving', () => {
    test('should serve uploaded files via /uploads path', async () => {
      // Upload a test file
      const testImagePath = path.join(__dirname, 'test-image.png');
      const uploadRes = await request(app)
        .post('/api/media/upload')
        .set('Authorization', `Bearer ${authToken}`)
        .attach('file', testImagePath);

      const filename = uploadRes.body.file.filename;

      // Try to access the file
      const res = await request(app)
        .get(`/uploads/${filename}`);

      expect(res.status).toBe(200);
      expect(res.headers['content-type']).toMatch(/image/);
    });
  });
});
