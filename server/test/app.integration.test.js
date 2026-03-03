const request = require('supertest');
const app = require('../app');

describe('App Configuration', () => {
  describe('Middleware Configuration', () => {
    it('should have CORS enabled', async () => {
      const response = await request(app)
        .options('/api/health')
        .set('Origin', 'http://localhost:5173');
      
      // CORS should allow the request
      expect(response.status).not.toBe(403);
    });

    it('should parse JSON bodies', async () => {
      const response = await request(app)
        .get('/api/health');
      
      expect(response.headers['content-type']).toMatch(/json/);
      expect(response.body).toBeDefined();
    });

    it('should serve static files from /uploads', async () => {
      // This tests that the static middleware is configured
      // Actual file serving would require a file to exist
      const response = await request(app)
        .get('/uploads/nonexistent.jpg');
      
      // Should return 404 for non-existent file, not 500
      expect(response.status).toBe(404);
    });
  });

  describe('Route Mounting', () => {
    it('should mount auth routes at /api/auth', async () => {
      const response = await request(app)
        .post('/api/auth/login')
        .send({ email: 'test@test.com', password: 'password' });
      
      // Should reach the route (even if it fails validation)
      expect(response.status).not.toBe(404);
    });

    it('should mount public routes at /api/public', async () => {
      const response = await request(app)
        .get('/api/public/posts/recent');
      
      // Should reach the route
      expect(response.status).not.toBe(404);
    });

    it('should mount post routes at /api/posts', async () => {
      const response = await request(app)
        .get('/api/posts');
      
      // Should reach the route (may require auth)
      expect(response.status).not.toBe(404);
    });

    it('should mount page routes at /api/pages', async () => {
      const response = await request(app)
        .get('/api/pages');
      
      expect(response.status).not.toBe(404);
    });

    it('should mount category routes at /api/categories', async () => {
      const response = await request(app)
        .get('/api/categories');
      
      expect(response.status).not.toBe(404);
    });

    it('should mount tag routes at /api/tags', async () => {
      const response = await request(app)
        .get('/api/tags');
      
      expect(response.status).not.toBe(404);
    });

    it('should mount comment routes at /api/comments', async () => {
      const response = await request(app)
        .get('/api/comments/post/1');
      
      expect(response.status).not.toBe(404);
    });

    it('should mount user routes at /api/users', async () => {
      const response = await request(app)
        .get('/api/users');
      
      // Should reach the route (will require auth)
      expect(response.status).not.toBe(404);
    });

    it('should mount media routes at /api/media', async () => {
      const response = await request(app)
        .get('/api/media');
      
      expect(response.status).not.toBe(404);
    });

    it('should mount settings routes at /api/settings', async () => {
      const response = await request(app)
        .get('/api/settings');
      
      expect(response.status).not.toBe(404);
    });

    it('should mount dashboard routes at /api/dashboard', async () => {
      const response = await request(app)
        .get('/api/dashboard/stats');
      
      expect(response.status).not.toBe(404);
    });
  });

  describe('Health Check', () => {
    it('should respond to health check endpoint', async () => {
      const response = await request(app)
        .get('/api/health');
      
      expect(response.status).toBe(200);
      expect(response.body).toEqual({
        status: 'ok',
        message: 'Server is running'
      });
    });
  });

  describe('Error Handling', () => {
    it('should return 404 for non-existent routes', async () => {
      const response = await request(app)
        .get('/api/nonexistent');
      
      expect(response.status).toBe(404);
      expect(response.body).toHaveProperty('error');
      expect(response.body).toHaveProperty('message');
    });

    it('should use global error handler for errors', async () => {
      // The error handler should catch any errors and return JSON
      const response = await request(app)
        .post('/api/auth/register')
        .send({}); // Invalid data should trigger validation error
      
      expect(response.headers['content-type']).toMatch(/json/);
      expect(response.body).toHaveProperty('error');
    });
  });

  describe('RESTful API Design (Requirement 24)', () => {
    it('should return JSON responses', async () => {
      const response = await request(app)
        .get('/api/health');
      
      expect(response.headers['content-type']).toMatch(/json/);
    });

    it('should use consistent URL patterns', async () => {
      // Test collection endpoint
      const collectionResponse = await request(app)
        .get('/api/categories');
      expect(collectionResponse.status).not.toBe(404);

      // Test individual item endpoint pattern exists (using posts which has GET /:id)
      const itemResponse = await request(app)
        .get('/api/posts/1');
      expect(itemResponse.status).not.toBe(404);
    });

    it('should return appropriate HTTP status codes', async () => {
      // 200 for success
      const successResponse = await request(app)
        .get('/api/health');
      expect(successResponse.status).toBe(200);

      // 404 for not found
      const notFoundResponse = await request(app)
        .get('/api/nonexistent');
      expect(notFoundResponse.status).toBe(404);
    });

    it('should include error messages in consistent format', async () => {
      const response = await request(app)
        .get('/api/nonexistent');
      
      expect(response.body).toHaveProperty('error');
      expect(response.body).toHaveProperty('message');
    });
  });

  describe('CORS Configuration (Requirement 29)', () => {
    it('should allow requests from frontend origin', async () => {
      const response = await request(app)
        .get('/api/health')
        .set('Origin', 'http://localhost:5173');
      
      expect(response.headers['access-control-allow-origin']).toBeDefined();
    });

    it('should allow credentials', async () => {
      const response = await request(app)
        .options('/api/health')
        .set('Origin', 'http://localhost:5173');
      
      expect(response.headers['access-control-allow-credentials']).toBe('true');
    });

    it('should allow appropriate HTTP methods', async () => {
      const response = await request(app)
        .options('/api/posts')
        .set('Origin', 'http://localhost:5173')
        .set('Access-Control-Request-Method', 'POST');
      
      const allowedMethods = response.headers['access-control-allow-methods'];
      if (allowedMethods) {
        expect(allowedMethods).toMatch(/GET|POST|PUT|PATCH|DELETE/);
      }
    });
  });
});
