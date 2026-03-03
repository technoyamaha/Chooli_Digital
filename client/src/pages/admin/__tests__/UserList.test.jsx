import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, waitFor, fireEvent } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import UserList from '../UserList';
import userService from '../../../services/userService';

// Mock the services
vi.mock('../../../services/userService');

// Mock useNavigate
const mockNavigate = vi.fn();
vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual('react-router-dom');
  return {
    ...actual,
    useNavigate: () => mockNavigate,
  };
});

// Mock useAuth hook
const mockUseAuth = vi.fn();
vi.mock('../../../context/AuthContext', () => ({
  useAuth: () => mockUseAuth(),
}));

const mockUsers = [
  {
    id: 1,
    name: 'Admin User',
    email: 'admin@test.com',
    role: 'Admin',
    createdAt: '2024-01-01T00:00:00.000Z',
  },
  {
    id: 2,
    name: 'Editor User',
    email: 'editor@test.com',
    role: 'Editor',
    createdAt: '2024-01-02T00:00:00.000Z',
  },
  {
    id: 3,
    name: 'Author User',
    email: 'author@test.com',
    role: 'Author',
    createdAt: '2024-01-03T00:00:00.000Z',
  },
];

const renderWithAuth = (component, authValue = { user: { id: 1, role: 'Admin' } }) => {
  mockUseAuth.mockReturnValue(authValue);
  return render(
    <BrowserRouter>
      {component}
    </BrowserRouter>
  );
};

describe('UserList', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('renders loading state initially', () => {
    userService.getAllUsers.mockImplementation(() => new Promise(() => {}));
    renderWithAuth(<UserList />);
    expect(screen.getByText(/loading users/i)).toBeInTheDocument();
  });

  it('renders user list successfully', async () => {
    userService.getAllUsers.mockResolvedValue({ users: mockUsers });
    
    renderWithAuth(<UserList />);

    await waitFor(() => {
      expect(screen.getByText('Admin User')).toBeInTheDocument();
      expect(screen.getByText('admin@test.com')).toBeInTheDocument();
      expect(screen.getByText('Editor User')).toBeInTheDocument();
      expect(screen.getByText('Author User')).toBeInTheDocument();
    });
  });

  it('displays role badges correctly', async () => {
    userService.getAllUsers.mockResolvedValue({ users: mockUsers });
    
    renderWithAuth(<UserList />);

    await waitFor(() => {
      const roleBadges = screen.getAllByText(/Admin|Editor|Author/);
      expect(roleBadges.length).toBeGreaterThan(0);
    });
  });

  it('filters users by role', async () => {
    userService.getAllUsers.mockResolvedValue({ users: mockUsers });
    
    renderWithAuth(<UserList />);

    await waitFor(() => {
      expect(screen.getByText('Admin User')).toBeInTheDocument();
    });

    // Change filter to Editor
    const roleFilter = screen.getByLabelText(/filter by role/i);
    fireEvent.change(roleFilter, { target: { value: 'Editor' } });

    await waitFor(() => {
      expect(userService.getAllUsers).toHaveBeenCalledWith({ role: 'Editor' });
    });
  });

  it('navigates to create user form when clicking Create New User', async () => {
    userService.getAllUsers.mockResolvedValue({ users: mockUsers });
    
    renderWithAuth(<UserList />);

    await waitFor(() => {
      expect(screen.getByText('Admin User')).toBeInTheDocument();
    });

    const createButton = screen.getByRole('button', { name: /create new user/i });
    fireEvent.click(createButton);

    expect(mockNavigate).toHaveBeenCalledWith('/admin/users/new');
  });

  it('navigates to edit user form when clicking Edit', async () => {
    userService.getAllUsers.mockResolvedValue({ users: mockUsers });
    
    renderWithAuth(<UserList />);

    await waitFor(() => {
      expect(screen.getByText('Admin User')).toBeInTheDocument();
    });

    const editButtons = screen.getAllByRole('button', { name: /edit/i });
    fireEvent.click(editButtons[0]);

    expect(mockNavigate).toHaveBeenCalledWith('/admin/users/edit/1');
  });

  it('opens delete confirmation modal when clicking Delete', async () => {
    userService.getAllUsers.mockResolvedValue({ users: mockUsers });
    
    renderWithAuth(<UserList />);

    await waitFor(() => {
      expect(screen.getByText('Admin User')).toBeInTheDocument();
    });

    const deleteButtons = screen.getAllByRole('button', { name: /delete/i });
    fireEvent.click(deleteButtons[1]); // Click second delete button (not current user)

    await waitFor(() => {
      expect(screen.getByText(/are you sure you want to delete/i)).toBeInTheDocument();
    });
  });

  it('deletes user when confirming deletion', async () => {
    userService.getAllUsers.mockResolvedValue({ users: mockUsers });
    userService.deleteUser.mockResolvedValue({ success: true });
    
    renderWithAuth(<UserList />);

    await waitFor(() => {
      expect(screen.getByText('Editor User')).toBeInTheDocument();
    });

    const deleteButtons = screen.getAllByRole('button', { name: /delete/i });
    fireEvent.click(deleteButtons[1]);

    await waitFor(() => {
      expect(screen.getByText(/are you sure you want to delete/i)).toBeInTheDocument();
    });

    // Get all delete buttons again (now includes modal button)
    const allDeleteButtons = screen.getAllByRole('button', { name: /delete/i });
    // The last one should be the confirm button in the modal
    const confirmButton = allDeleteButtons[allDeleteButtons.length - 1];
    fireEvent.click(confirmButton);

    await waitFor(() => {
      expect(userService.deleteUser).toHaveBeenCalledWith(2);
      expect(screen.getByText(/user deleted successfully/i)).toBeInTheDocument();
    });
  });

  it('displays error message when fetch fails', async () => {
    userService.getAllUsers.mockRejectedValue({
      response: { data: { message: 'Failed to fetch users' } },
    });
    
    renderWithAuth(<UserList />);

    await waitFor(() => {
      expect(screen.getByText(/failed to fetch users/i)).toBeInTheDocument();
    });
  });

  it('redirects non-admin users to dashboard', () => {
    userService.getAllUsers.mockResolvedValue({ users: mockUsers });
    
    renderWithAuth(<UserList />, { user: { id: 2, role: 'Editor' } });

    expect(mockNavigate).toHaveBeenCalledWith('/admin/dashboard');
  });

  it('disables delete button for current user', async () => {
    userService.getAllUsers.mockResolvedValue({ users: mockUsers });
    
    renderWithAuth(<UserList />, { user: { id: 1, role: 'Admin' } });

    await waitFor(() => {
      expect(screen.getByText('Admin User')).toBeInTheDocument();
    });

    const deleteButtons = screen.getAllByRole('button', { name: /delete/i });
    expect(deleteButtons[0]).toBeDisabled();
  });
});
