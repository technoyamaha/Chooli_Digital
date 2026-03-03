import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, waitFor, fireEvent } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import UserForm from '../UserForm';
import userService from '../../../services/userService';

// Mock the services
vi.mock('../../../services/userService');

// Mock useNavigate and useParams
const mockNavigate = vi.fn();
const mockParams = {};
vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual('react-router-dom');
  return {
    ...actual,
    useNavigate: () => mockNavigate,
    useParams: () => mockParams,
  };
});

// Mock useAuth hook
const mockUseAuth = vi.fn();
vi.mock('../../../context/AuthContext', () => ({
  useAuth: () => mockUseAuth(),
}));

const mockUser = {
  id: 1,
  name: 'Test User',
  email: 'test@example.com',
  role: 'Editor',
  createdAt: '2024-01-01T00:00:00.000Z',
};

const renderWithAuth = (component, authValue = { user: { id: 1, role: 'Admin' } }) => {
  mockUseAuth.mockReturnValue(authValue);
  return render(
    <BrowserRouter>
      {component}
    </BrowserRouter>
  );
};

describe('UserForm', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mockParams.id = undefined;
  });

  describe('Create Mode', () => {
    it('renders create form correctly', () => {
      renderWithAuth(<UserForm />);
      
      expect(screen.getByText('Create New User')).toBeInTheDocument();
      expect(screen.getByLabelText(/name/i)).toBeInTheDocument();
      expect(screen.getByLabelText(/email/i)).toBeInTheDocument();
      expect(screen.getByLabelText(/password/i)).toBeInTheDocument();
      expect(screen.getByLabelText(/role/i)).toBeInTheDocument();
    });

    it('validates required fields', async () => {
      renderWithAuth(<UserForm />);
      
      const submitButton = screen.getByRole('button', { name: /create user/i });
      fireEvent.click(submitButton);

      await waitFor(() => {
        expect(screen.getByText(/name is required/i)).toBeInTheDocument();
        expect(screen.getByText(/email is required/i)).toBeInTheDocument();
        expect(screen.getByText(/password is required/i)).toBeInTheDocument();
      });
    });

    it('validates email format', async () => {
      renderWithAuth(<UserForm />);
      
      const nameInput = screen.getByLabelText(/name/i);
      const emailInput = screen.getByLabelText(/email/i);
      const passwordInput = screen.getByLabelText(/password/i);
      
      fireEvent.change(nameInput, { target: { value: 'Test User' } });
      fireEvent.change(emailInput, { target: { value: 'invalid-email' } });
      fireEvent.change(passwordInput, { target: { value: 'password123' } });

      // Get the form element
      const form = emailInput.closest('form');
      
      // Submit the form directly to bypass browser validation
      fireEvent.submit(form);

      await waitFor(() => {
        expect(screen.getByText(/please enter a valid email address/i)).toBeInTheDocument();
      });
    });

    it('validates password length', async () => {
      renderWithAuth(<UserForm />);
      
      const passwordInput = screen.getByLabelText(/password/i);
      fireEvent.change(passwordInput, { target: { value: 'short' } });

      const submitButton = screen.getByRole('button', { name: /create user/i });
      fireEvent.click(submitButton);

      await waitFor(() => {
        expect(screen.getByText(/password must be at least 8 characters/i)).toBeInTheDocument();
      });
    });

    it('creates user successfully', async () => {
      userService.createUser.mockResolvedValue({ success: true, user: mockUser });
      
      renderWithAuth(<UserForm />);
      
      fireEvent.change(screen.getByLabelText(/name/i), { target: { value: 'Test User' } });
      fireEvent.change(screen.getByLabelText(/email/i), { target: { value: 'test@example.com' } });
      fireEvent.change(screen.getByLabelText(/password/i), { target: { value: 'password123' } });
      fireEvent.change(screen.getByLabelText(/role/i), { target: { value: 'Editor' } });

      const submitButton = screen.getByRole('button', { name: /create user/i });
      fireEvent.click(submitButton);

      await waitFor(() => {
        expect(userService.createUser).toHaveBeenCalledWith({
          name: 'Test User',
          email: 'test@example.com',
          password: 'password123',
          role: 'Editor',
        });
        expect(screen.getByText(/user created successfully/i)).toBeInTheDocument();
      });

      await waitFor(() => {
        expect(mockNavigate).toHaveBeenCalledWith('/admin/users');
      }, { timeout: 2000 });
    });

    it('displays error message on create failure', async () => {
      userService.createUser.mockRejectedValue({
        response: { data: { message: 'Email already exists' } },
      });
      
      renderWithAuth(<UserForm />);
      
      fireEvent.change(screen.getByLabelText(/name/i), { target: { value: 'Test User' } });
      fireEvent.change(screen.getByLabelText(/email/i), { target: { value: 'test@example.com' } });
      fireEvent.change(screen.getByLabelText(/password/i), { target: { value: 'password123' } });

      const submitButton = screen.getByRole('button', { name: /create user/i });
      fireEvent.click(submitButton);

      await waitFor(() => {
        expect(screen.getByText(/email already exists/i)).toBeInTheDocument();
      });
    });
  });

  describe('Edit Mode', () => {
    beforeEach(() => {
      mockParams.id = '1';
    });

    it('fetches and displays user data', async () => {
      userService.getUserById.mockResolvedValue({ user: mockUser });
      
      renderWithAuth(<UserForm />);

      await waitFor(() => {
        expect(userService.getUserById).toHaveBeenCalledWith('1');
        expect(screen.getByDisplayValue('Test User')).toBeInTheDocument();
        expect(screen.getByDisplayValue('test@example.com')).toBeInTheDocument();
      });

      // Check that the role select has the correct value
      const roleSelect = screen.getByLabelText(/role/i);
      expect(roleSelect.value).toBe('Editor');
    });

    it('password is optional in edit mode', async () => {
      userService.getUserById.mockResolvedValue({ user: mockUser });
      userService.updateUser.mockResolvedValue({ success: true, user: mockUser });
      
      renderWithAuth(<UserForm />);

      await waitFor(() => {
        expect(screen.getByDisplayValue('Test User')).toBeInTheDocument();
      });

      const submitButton = screen.getByRole('button', { name: /update user/i });
      fireEvent.click(submitButton);

      await waitFor(() => {
        expect(userService.updateUser).toHaveBeenCalledWith('1', {
          name: 'Test User',
          email: 'test@example.com',
          role: 'Editor',
        });
      });
    });

    it('includes password in update if provided', async () => {
      userService.getUserById.mockResolvedValue({ user: mockUser });
      userService.updateUser.mockResolvedValue({ success: true, user: mockUser });
      
      renderWithAuth(<UserForm />);

      await waitFor(() => {
        expect(screen.getByDisplayValue('Test User')).toBeInTheDocument();
      });

      fireEvent.change(screen.getByLabelText(/password/i), { target: { value: 'newpassword123' } });

      const submitButton = screen.getByRole('button', { name: /update user/i });
      fireEvent.click(submitButton);

      await waitFor(() => {
        expect(userService.updateUser).toHaveBeenCalledWith('1', {
          name: 'Test User',
          email: 'test@example.com',
          password: 'newpassword123',
          role: 'Editor',
        });
      });
    });

    it('updates user successfully', async () => {
      userService.getUserById.mockResolvedValue({ user: mockUser });
      userService.updateUser.mockResolvedValue({ success: true, user: mockUser });
      
      renderWithAuth(<UserForm />);

      await waitFor(() => {
        expect(screen.getByDisplayValue('Test User')).toBeInTheDocument();
      });

      fireEvent.change(screen.getByLabelText(/name/i), { target: { value: 'Updated User' } });

      const submitButton = screen.getByRole('button', { name: /update user/i });
      fireEvent.click(submitButton);

      await waitFor(() => {
        expect(screen.getByText(/user updated successfully/i)).toBeInTheDocument();
      });
    });
  });

  it('redirects non-admin users to dashboard', () => {
    renderWithAuth(<UserForm />, { user: { id: 2, role: 'Editor' } });

    expect(mockNavigate).toHaveBeenCalledWith('/admin/dashboard');
  });

  it('navigates back to user list when clicking Back button', () => {
    renderWithAuth(<UserForm />);
    
    const backButton = screen.getByRole('button', { name: /back to users/i });
    fireEvent.click(backButton);

    expect(mockNavigate).toHaveBeenCalledWith('/admin/users');
  });

  it('navigates back to user list when clicking Cancel button', () => {
    renderWithAuth(<UserForm />);
    
    const cancelButton = screen.getByRole('button', { name: /cancel/i });
    fireEvent.click(cancelButton);

    expect(mockNavigate).toHaveBeenCalledWith('/admin/users');
  });
});
