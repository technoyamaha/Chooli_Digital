import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import ProtectedRoute from '../ProtectedRoute';
import { AuthProvider } from '../../../context/AuthContext';

// Mock the useAuth hook
vi.mock('../../../context/AuthContext', async () => {
  const actual = await vi.importActual('../../../context/AuthContext');
  return {
    ...actual,
    useAuth: vi.fn(),
  };
});

const TestComponent = () => <div>Protected Content</div>;
const LoginComponent = () => <div>Login Page</div>;

describe('ProtectedRoute', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('should show loading state while checking authentication', () => {
    const { useAuth } = require('../../../context/AuthContext');
    useAuth.mockReturnValue({
      isAuthenticated: false,
      loading: true,
      user: null,
    });

    render(
      <BrowserRouter>
        <Routes>
          <Route
            path="/"
            element={
              <ProtectedRoute>
                <TestComponent />
              </ProtectedRoute>
            }
          />
        </Routes>
      </BrowserRouter>
    );

    expect(screen.getByText('Loading...')).toBeInTheDocument();
  });

  it('should redirect to login when not authenticated', () => {
    const { useAuth } = require('../../../context/AuthContext');
    useAuth.mockReturnValue({
      isAuthenticated: false,
      loading: false,
      user: null,
    });

    render(
      <BrowserRouter>
        <Routes>
          <Route
            path="/"
            element={
              <ProtectedRoute>
                <TestComponent />
              </ProtectedRoute>
            }
          />
          <Route path="/login" element={<LoginComponent />} />
        </Routes>
      </BrowserRouter>
    );

    expect(screen.getByText('Login Page')).toBeInTheDocument();
  });

  it('should render protected content when authenticated', () => {
    const { useAuth } = require('../../../context/AuthContext');
    useAuth.mockReturnValue({
      isAuthenticated: true,
      loading: false,
      user: { id: 1, name: 'Test User', email: 'test@example.com', role: 'User' },
    });

    render(
      <BrowserRouter>
        <Routes>
          <Route
            path="/"
            element={
              <ProtectedRoute>
                <TestComponent />
              </ProtectedRoute>
            }
          />
        </Routes>
      </BrowserRouter>
    );

    expect(screen.getByText('Protected Content')).toBeInTheDocument();
  });

  it('should allow access when user has required role', () => {
    const { useAuth } = require('../../../context/AuthContext');
    useAuth.mockReturnValue({
      isAuthenticated: true,
      loading: false,
      user: { id: 1, name: 'Admin User', email: 'admin@example.com', role: 'Admin' },
    });

    render(
      <BrowserRouter>
        <Routes>
          <Route
            path="/"
            element={
              <ProtectedRoute allowedRoles={['Admin']}>
                <TestComponent />
              </ProtectedRoute>
            }
          />
        </Routes>
      </BrowserRouter>
    );

    expect(screen.getByText('Protected Content')).toBeInTheDocument();
  });

  it('should redirect to dashboard when user does not have required role', () => {
    const { useAuth } = require('../../../context/AuthContext');
    useAuth.mockReturnValue({
      isAuthenticated: true,
      loading: false,
      user: { id: 1, name: 'Regular User', email: 'user@example.com', role: 'User' },
    });

    const DashboardComponent = () => <div>Dashboard</div>;

    render(
      <BrowserRouter>
        <Routes>
          <Route
            path="/"
            element={
              <ProtectedRoute allowedRoles={['Admin']}>
                <TestComponent />
              </ProtectedRoute>
            }
          />
          <Route path="/admin/dashboard" element={<DashboardComponent />} />
        </Routes>
      </BrowserRouter>
    );

    expect(screen.getByText('Dashboard')).toBeInTheDocument();
  });

  it('should allow access when user role is in allowedRoles array', () => {
    const { useAuth } = require('../../../context/AuthContext');
    useAuth.mockReturnValue({
      isAuthenticated: true,
      loading: false,
      user: { id: 1, name: 'Editor User', email: 'editor@example.com', role: 'Editor' },
    });

    render(
      <BrowserRouter>
        <Routes>
          <Route
            path="/"
            element={
              <ProtectedRoute allowedRoles={['Admin', 'Editor']}>
                <TestComponent />
              </ProtectedRoute>
            }
          />
        </Routes>
      </BrowserRouter>
    );

    expect(screen.getByText('Protected Content')).toBeInTheDocument();
  });
});
