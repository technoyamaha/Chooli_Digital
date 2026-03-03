import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import TagList from '../TagList';
import tagService from '../../../services/tagService';

// Mock the tag service
vi.mock('../../../services/tagService');

// Mock useNavigate
const mockNavigate = vi.fn();
vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual('react-router-dom');
  return {
    ...actual,
    useNavigate: () => mockNavigate,
  };
});

describe('TagList', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('should render loading state initially', () => {
    tagService.getAllTags.mockImplementation(() => new Promise(() => {}));
    
    render(
      <BrowserRouter>
        <TagList />
      </BrowserRouter>
    );

    expect(screen.getByText('Loading tags...')).toBeInTheDocument();
  });

  it('should render tags list', async () => {
    const mockTags = [
      { id: 1, name: 'JavaScript', slug: 'javascript' },
      { id: 2, name: 'React', slug: 'react' },
    ];

    tagService.getAllTags.mockResolvedValue({
      tags: mockTags,
    });

    render(
      <BrowserRouter>
        <TagList />
      </BrowserRouter>
    );

    await waitFor(() => {
      expect(screen.getByText('JavaScript')).toBeInTheDocument();
      expect(screen.getByText('React')).toBeInTheDocument();
    });
  });

  it('should render empty state when no tags', async () => {
    tagService.getAllTags.mockResolvedValue({
      tags: [],
    });

    render(
      <BrowserRouter>
        <TagList />
      </BrowserRouter>
    );

    await waitFor(() => {
      expect(screen.getByText(/No tags found/i)).toBeInTheDocument();
    });
  });

  it('should display error message on fetch failure', async () => {
    tagService.getAllTags.mockRejectedValue({
      response: { data: { message: 'Failed to fetch tags' } },
    });

    render(
      <BrowserRouter>
        <TagList />
      </BrowserRouter>
    );

    await waitFor(() => {
      expect(screen.getByText('Failed to fetch tags')).toBeInTheDocument();
    });
  });
});
