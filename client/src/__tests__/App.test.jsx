import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, waitFor } from '@testing-library/react';
import App from '../App';
import settingService from '../services/settingService';
import * as themeLoader from '../utils/themeLoader';

// Mock the services and utilities
vi.mock('../services/settingService');
vi.mock('../utils/themeLoader');

// Mock all page components to avoid rendering complexity
vi.mock('../pages/auth', () => ({
  Login: () => <div>Login Page</div>,
  Register: () => <div>Register Page</div>,
}));

vi.mock('../pages/public', () => ({
  Home: () => <div>Home Page</div>,
  BlogList: () => <div>Blog List Page</div>,
  SinglePost: () => <div>Single Post Page</div>,
  SinglePage: () => <div>Single Page Page</div>,
  CategoryPosts: () => <div>Category Posts Page</div>,
}));

vi.mock('../pages/admin', () => ({
  Dashboard: () => <div>Dashboard Page</div>,
  PostList: () => <div>Post List Page</div>,
  PageList: () => <div>Page List Page</div>,
  CategoryList: () => <div>Category List Page</div>,
  TagList: () => <div>Tag List Page</div>,
  CommentList: () => <div>Comment List Page</div>,
  UserList: () => <div>User List Page</div>,
  MediaManager: () => <div>Media Manager Page</div>,
  Settings: () => <div>Settings Page</div>,
}));

vi.mock('../pages/admin/PostForm', () => ({
  default: () => <div>Post Form</div>,
}));

vi.mock('../pages/admin/PageForm', () => ({
  default: () => <div>Page Form</div>,
}));

vi.mock('../pages/admin/CategoryForm', () => ({
  default: () => <div>Category Form</div>,
}));

vi.mock('../pages/admin/TagForm', () => ({
  default: () => <div>Tag Form</div>,
}));

vi.mock('../pages/admin/UserForm', () => ({
  default: () => <div>User Form</div>,
}));

vi.mock('../layouts/AdminLayout', () => ({
  default: () => <div>Admin Layout</div>,
}));

vi.mock('../layouts/PublicLayout', () => ({
  default: ({ children }) => <div>Public Layout {children}</div>,
}));

vi.mock('../components/common/ProtectedRoute', () => ({
  default: ({ children }) => <div>{children}</div>,
}));

vi.mock('../context/AuthContext', () => ({
  AuthProvider: ({ children }) => <div>{children}</div>,
  useAuth: () => ({
    user: null,
    isAuthenticated: false,
    login: vi.fn(),
    logout: vi.fn(),
  }),
}));

describe('App - Theme Loading', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('should fetch settings and load the active theme on mount', async () => {
    // Mock settings response with custom theme
    settingService.getSettings.mockResolvedValue({
      settings: {
        siteTitle: 'Chooli Digital',
        siteDescription: 'A modern CMS',
        activeTheme: 'custom-theme',
      },
    });

    themeLoader.loadTheme.mockResolvedValue();

    render(<App />);

    // Wait for the theme to be loaded
    await waitFor(() => {
      expect(settingService.getSettings).toHaveBeenCalledTimes(1);
      expect(themeLoader.loadTheme).toHaveBeenCalledWith('custom-theme');
    });
  });

  it('should load default theme when settings have no activeTheme', async () => {
    // Mock settings response without activeTheme
    settingService.getSettings.mockResolvedValue({
      settings: {
        siteTitle: 'Chooli Digital',
        siteDescription: 'A modern CMS',
      },
    });

    themeLoader.loadTheme.mockResolvedValue();

    render(<App />);

    await waitFor(() => {
      expect(settingService.getSettings).toHaveBeenCalledTimes(1);
      expect(themeLoader.loadTheme).toHaveBeenCalledWith('default');
    });
  });

  it('should load default theme when settings fetch fails', async () => {
    // Mock settings fetch failure
    settingService.getSettings.mockRejectedValue(new Error('Network error'));

    themeLoader.loadTheme.mockResolvedValue();

    // Suppress console.error for this test
    const consoleErrorSpy = vi.spyOn(console, 'error').mockImplementation(() => {});

    render(<App />);

    await waitFor(() => {
      expect(settingService.getSettings).toHaveBeenCalledTimes(1);
      expect(themeLoader.loadTheme).toHaveBeenCalledWith('default');
      expect(consoleErrorSpy).toHaveBeenCalled();
    });

    consoleErrorSpy.mockRestore();
  });

  it('should load default theme when settings is null', async () => {
    // Mock settings response with null settings
    settingService.getSettings.mockResolvedValue({
      settings: null,
    });

    themeLoader.loadTheme.mockResolvedValue();

    render(<App />);

    await waitFor(() => {
      expect(settingService.getSettings).toHaveBeenCalledTimes(1);
      expect(themeLoader.loadTheme).toHaveBeenCalledWith('default');
    });
  });

  it('should handle theme loading only once on mount', async () => {
    settingService.getSettings.mockResolvedValue({
      settings: {
        activeTheme: 'default',
      },
    });

    themeLoader.loadTheme.mockResolvedValue();

    const { rerender } = render(<App />);

    await waitFor(() => {
      expect(settingService.getSettings).toHaveBeenCalledTimes(1);
    });

    // Rerender should not trigger another theme load
    rerender(<App />);

    await waitFor(() => {
      expect(settingService.getSettings).toHaveBeenCalledTimes(1);
    });
  });
});
