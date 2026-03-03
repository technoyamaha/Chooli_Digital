import { describe, it, expect, vi, beforeEach } from 'vitest';
import api from '../api';
import authService from '../authService';
import postService from '../postService';
import pageService from '../pageService';
import categoryService from '../categoryService';
import tagService from '../tagService';
import commentService from '../commentService';
import userService from '../userService';
import mediaService from '../mediaService';
import settingService from '../settingService';
import dashboardService from '../dashboardService';

// Mock axios
vi.mock('axios', () => ({
  default: {
    create: vi.fn(() => ({
      get: vi.fn(),
      post: vi.fn(),
      put: vi.fn(),
      patch: vi.fn(),
      delete: vi.fn(),
      interceptors: {
        request: { use: vi.fn() },
        response: { use: vi.fn() },
      },
    })),
  },
}));

describe('API Services', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    localStorage.clear();
  });

  describe('API Instance', () => {
    it('should be defined', () => {
      expect(api).toBeDefined();
    });
  });

  describe('Auth Service', () => {
    it('should have register method', () => {
      expect(authService.register).toBeDefined();
      expect(typeof authService.register).toBe('function');
    });

    it('should have login method', () => {
      expect(authService.login).toBeDefined();
      expect(typeof authService.login).toBe('function');
    });

    it('should have logout method', () => {
      expect(authService.logout).toBeDefined();
      expect(typeof authService.logout).toBe('function');
    });

    it('logout should clear localStorage', async () => {
      localStorage.setItem('token', 'test-token');
      localStorage.setItem('user', JSON.stringify({ id: 1 }));
      
      const result = await authService.logout();
      
      expect(result.success).toBe(true);
      expect(localStorage.getItem('token')).toBeNull();
      expect(localStorage.getItem('user')).toBeNull();
    });
  });

  describe('Post Service', () => {
    it('should have all CRUD methods', () => {
      expect(postService.getAllPosts).toBeDefined();
      expect(postService.getPostBySlug).toBeDefined();
      expect(postService.createPost).toBeDefined();
      expect(postService.updatePost).toBeDefined();
      expect(postService.deletePost).toBeDefined();
    });
  });

  describe('Page Service', () => {
    it('should have all CRUD methods', () => {
      expect(pageService.getAllPages).toBeDefined();
      expect(pageService.getPageBySlug).toBeDefined();
      expect(pageService.createPage).toBeDefined();
      expect(pageService.updatePage).toBeDefined();
      expect(pageService.deletePage).toBeDefined();
    });
  });

  describe('Category Service', () => {
    it('should have all CRUD methods', () => {
      expect(categoryService.getAllCategories).toBeDefined();
      expect(categoryService.createCategory).toBeDefined();
      expect(categoryService.updateCategory).toBeDefined();
      expect(categoryService.deleteCategory).toBeDefined();
    });
  });

  describe('Tag Service', () => {
    it('should have all CRUD methods', () => {
      expect(tagService.getAllTags).toBeDefined();
      expect(tagService.createTag).toBeDefined();
      expect(tagService.updateTag).toBeDefined();
      expect(tagService.deleteTag).toBeDefined();
    });
  });

  describe('Comment Service', () => {
    it('should have all required methods', () => {
      expect(commentService.getCommentsByPost).toBeDefined();
      expect(commentService.createComment).toBeDefined();
      expect(commentService.updateCommentStatus).toBeDefined();
      expect(commentService.deleteComment).toBeDefined();
    });
  });

  describe('User Service', () => {
    it('should have all CRUD methods', () => {
      expect(userService.getAllUsers).toBeDefined();
      expect(userService.getUserById).toBeDefined();
      expect(userService.createUser).toBeDefined();
      expect(userService.updateUser).toBeDefined();
      expect(userService.deleteUser).toBeDefined();
    });
  });

  describe('Media Service', () => {
    it('should have all required methods', () => {
      expect(mediaService.uploadMedia).toBeDefined();
      expect(mediaService.getAllMedia).toBeDefined();
      expect(mediaService.deleteMedia).toBeDefined();
    });
  });

  describe('Setting Service', () => {
    it('should have all required methods', () => {
      expect(settingService.getSettings).toBeDefined();
      expect(settingService.updateSettings).toBeDefined();
    });
  });

  describe('Dashboard Service', () => {
    it('should have getDashboardStats method', () => {
      expect(dashboardService.getDashboardStats).toBeDefined();
      expect(typeof dashboardService.getDashboardStats).toBe('function');
    });
  });
});
