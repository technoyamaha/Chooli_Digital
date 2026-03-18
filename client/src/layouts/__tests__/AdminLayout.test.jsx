import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import AdminLayout from '../AdminLayout';

// Mock the useAuth hook
vi.mock('../../context/AuthContext', () => ({
  useAuth: vi.fn(),
}));

const renderWithRouter = (component) => {
  return render(<BrowserRouter>{component}</BrowserRouter>);
};

describe('AdminLayout', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('should render header with site title', () => {
    const { useAuth } = require('../../context/AuthContext');
    useAuth.mockReturnValue({
      user: { name: 'Test User', email: 'test@example.com', role: 'User' },
      logout: vi.fn(),
    });

    renderWithRouter(<AdminLayout />);

    expect(screen.getByText('Chooli Digital Admin')).toBeInTheDocument();
  });

  it('should render user name and role in header', () => {
    const { useAuth } = require('../../context/AuthContext');
    useAuth.mockReturnValue({
      user: { name: 'Test User', email: 'test@example.com', role: 'Editor' },
      logout: vi.fn(),
    });

    renderWithRouter(<AdminLayout />);

    expect(screen.getByText('Test User')).toBeInTheDocument();
    expect(screen.getByText('(Editor)')).toBeInTheDocument();
  });

  it('should render all navigation links', () => {
    const { useAuth } = require('../../context/AuthContext');
    useAuth.mockReturnValue({
      user: { name: 'Test User', email: 'test@example.com', role: 'User' },
      logout: vi.fn(),
    });

    renderWithRouter(<AdminLayout />);

    expect(screen.getByText('Dashboard')).toBeInTheDocument();
    expect(screen.getByText('Posts')).toBeInTheDocument();
    expect(screen.getByText('Pages')).toBeInTheDocument();
    expect(screen.getByText('Categories')).toBeInTheDocument();
    expect(screen.getByText('Tags')).toBeInTheDocument();
    expect(screen.getByText('Comments')).toBeInTheDocument();
    expect(screen.getByText('Media')).toBeInTheDocument();
    expect(screen.getByText('Settings')).toBeInTheDocument();
  });

  it('should show Users link only for Admin role', () => {
    const { useAuth } = require('../../context/AuthContext');
    useAuth.mockReturnValue({
      user: { name: 'Admin User', email: 'admin@example.com', role: 'Admin' },
      logout: vi.fn(),
    });

    renderWithRouter(<AdminLayout />);

    expect(screen.getByText('Users')).toBeInTheDocument();
  });

  it('should not show Users link for non-Admin roles', () => {
    const { useAuth } = require('../../context/AuthContext');
    useAuth.mockReturnValue({
      user: { name: 'Editor User', email: 'editor@example.com', role: 'Editor' },
      logout: vi.fn(),
    });

    renderWithRouter(<AdminLayout />);

    expect(screen.queryByText('Users')).not.toBeInTheDocument();
  });

  it('should toggle profile dropdown when profile button is clicked', () => {
    const { useAuth } = require('../../context/AuthContext');
    useAuth.mockReturnValue({
      user: { name: 'Test User', email: 'test@example.com', role: 'User' },
      logout: vi.fn(),
    });

    renderWithRouter(<AdminLayout />);

    const profileButton = screen.getByLabelText('User menu');
    fireEvent.click(profileButton);

    expect(screen.getByText('Logout')).toBeInTheDocument();
  });

  it('should call logout when logout button is clicked', () => {
    const mockLogout = vi.fn();
    const { useAuth } = require('../../context/AuthContext');
    useAuth.mockReturnValue({
      user: { name: 'Test User', email: 'test@example.com', role: 'User' },
      logout: mockLogout,
    });

    renderWithRouter(<AdminLayout />);

    const profileButton = screen.getByLabelText('User menu');
    fireEvent.click(profileButton);

    const logoutButton = screen.getByText('Logout');
    fireEvent.click(logoutButton);

    expect(mockLogout).toHaveBeenCalled();
  });

  it('should render menu toggle button', () => {
    const { useAuth } = require('../../context/AuthContext');
    useAuth.mockReturnValue({
      user: { name: 'Test User', email: 'test@example.com', role: 'User' },
      logout: vi.fn(),
    });

    renderWithRouter(<AdminLayout />);

    const menuToggle = screen.getByLabelText('Toggle sidebar');
    expect(menuToggle).toBeInTheDocument();
  });
});
