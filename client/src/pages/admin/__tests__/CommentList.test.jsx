import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import CommentList from '../CommentList';
import * as AuthContext from '../../../context/AuthContext';
import commentService from '../../../services/commentService';

// Mock the comment service
vi.mock('../../../services/commentService', () => ({
  default: {
    getAllComments: vi.fn(),
    updateCommentStatus: vi.fn(),
    deleteComment: vi.fn(),
  },
}));

// Mock the useAuth hook
vi.mock('../../../context/AuthContext', () => ({
  useAuth: vi.fn(),
}));

const mockAuthContextValue = {
  user: { id: 1, name: 'Test Editor', email: 'editor@test.com', role: 'Editor' },
  token: 'mock-token',
  isAuthenticated: true,
  loading: false,
};

const mockComments = [
  {
    id: 1,
    content: 'This is a test comment',
    status: 'pending',
    createdAt: '2024-01-01T10:00:00Z',
    author: { id: 2, name: 'Test User', email: 'user@test.com' },
    post: { id: 1, title: 'Test Post', slug: 'test-post' },
  },
  {
    id: 2,
    content: 'Another test comment',
    status: 'approved',
    createdAt: '2024-01-02T10:00:00Z',
    author: { id: 3, name: 'Another User', email: 'another@test.com' },
    post: { id: 2, title: 'Another Post', slug: 'another-post' },
  },
];

const renderWithRouter = (component) => {
  return render(
    <BrowserRouter>
      {component}
    </BrowserRouter>
  );
};

describe('CommentList', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    // Set default mock for useAuth
    AuthContext.useAuth.mockReturnValue(mockAuthContextValue);
  });

  it('should render loading state initially', () => {
    commentService.getAllComments.mockImplementation(() => new Promise(() => {}));
    renderWithRouter(<CommentList />);
    expect(screen.getByText(/loading comments/i)).toBeInTheDocument();
  });

  it('should render comments list for Editor', async () => {
    commentService.getAllComments.mockResolvedValue({ comments: mockComments });
    
    renderWithRouter(<CommentList />);

    await waitFor(() => {
      expect(screen.getByText('Test Post')).toBeInTheDocument();
      expect(screen.getByText('Another Post')).toBeInTheDocument();
      expect(screen.getByText('Test User')).toBeInTheDocument();
      expect(screen.getByText('Another User')).toBeInTheDocument();
    });
  });

  it('should show empty state when no comments', async () => {
    commentService.getAllComments.mockResolvedValue({ comments: [] });
    
    renderWithRouter(<CommentList />);

    await waitFor(() => {
      expect(screen.getByText(/no comments found/i)).toBeInTheDocument();
    });
  });

  it('should deny access for non-Editor users', () => {
    AuthContext.useAuth.mockReturnValue({
      ...mockAuthContextValue,
      user: { ...mockAuthContextValue.user, role: 'User' },
    });
    
    renderWithRouter(<CommentList />);
    
    expect(screen.getByText(/you don't have permission/i)).toBeInTheDocument();
  });

  it('should display status badges correctly', async () => {
    commentService.getAllComments.mockResolvedValue({ comments: mockComments });
    
    renderWithRouter(<CommentList />);

    await waitFor(() => {
      expect(screen.getByText('pending')).toBeInTheDocument();
      expect(screen.getByText('approved')).toBeInTheDocument();
    });
  });

  it('should show action buttons for comments', async () => {
    commentService.getAllComments.mockResolvedValue({ comments: mockComments });
    
    renderWithRouter(<CommentList />);

    await waitFor(() => {
      // Pending comment should have Approve and Reject buttons
      const approveButtons = screen.getAllByText('Approve');
      expect(approveButtons.length).toBeGreaterThan(0);
      
      const rejectButtons = screen.getAllByText('Reject');
      expect(rejectButtons.length).toBeGreaterThan(0);
      
      // All comments should have Delete button
      const deleteButtons = screen.getAllByText('Delete');
      expect(deleteButtons).toHaveLength(2);
    });
  });

  it('should handle API errors gracefully', async () => {
    commentService.getAllComments.mockRejectedValue({
      response: { data: { message: 'Failed to fetch comments' } },
    });
    
    renderWithRouter(<CommentList />);

    await waitFor(() => {
      expect(screen.getByText(/failed to fetch comments/i)).toBeInTheDocument();
    });
  });
});
