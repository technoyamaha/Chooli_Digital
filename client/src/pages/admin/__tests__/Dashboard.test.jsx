import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import Dashboard from '../Dashboard';
import dashboardService from '../../../services/dashboardService';

// Mock the dashboard service
vi.mock('../../../services/dashboardService', () => ({
  default: {
    getDashboardStats: vi.fn(),
  },
}));

describe('Dashboard', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('should display loading state while fetching statistics', () => {
    dashboardService.getDashboardStats.mockImplementation(
      () => new Promise(() => {}) // Never resolves
    );

    render(<Dashboard />);

    expect(screen.getByText('Dashboard')).toBeInTheDocument();
    expect(screen.getByText('Loading statistics...')).toBeInTheDocument();
  });

  it('should display statistics after successful fetch', async () => {
    const mockStats = {
      totalPosts: 42,
      totalUsers: 15,
      totalComments: 128,
    };

    dashboardService.getDashboardStats.mockResolvedValue(mockStats);

    render(<Dashboard />);

    await waitFor(() => {
      expect(screen.getByText('42')).toBeInTheDocument();
      expect(screen.getByText('15')).toBeInTheDocument();
      expect(screen.getByText('128')).toBeInTheDocument();
    });

    expect(screen.getByText('Total Posts')).toBeInTheDocument();
    expect(screen.getByText('Total Users')).toBeInTheDocument();
    expect(screen.getByText('Total Comments')).toBeInTheDocument();
  });

  it('should display zero values when stats are empty', async () => {
    dashboardService.getDashboardStats.mockResolvedValue({});

    render(<Dashboard />);

    await waitFor(() => {
      expect(screen.getAllByText('0')).toHaveLength(3);
    });
  });

  it('should display error message when fetch fails', async () => {
    const errorMessage = 'Failed to load statistics';
    dashboardService.getDashboardStats.mockRejectedValue({
      response: { data: { message: errorMessage } },
    });

    render(<Dashboard />);

    await waitFor(() => {
      expect(screen.getByText(errorMessage)).toBeInTheDocument();
    });
  });

  it('should display generic error message when error has no response', async () => {
    dashboardService.getDashboardStats.mockRejectedValue(new Error('Network error'));

    render(<Dashboard />);

    await waitFor(() => {
      expect(screen.getByText('Failed to load dashboard statistics')).toBeInTheDocument();
    });
  });

  it('should display welcome message', async () => {
    dashboardService.getDashboardStats.mockResolvedValue({
      totalPosts: 0,
      totalUsers: 0,
      totalComments: 0,
    });

    render(<Dashboard />);

    await waitFor(() => {
      expect(screen.getByText('Welcome to the Chooli Digital admin dashboard.')).toBeInTheDocument();
    });
  });
});
