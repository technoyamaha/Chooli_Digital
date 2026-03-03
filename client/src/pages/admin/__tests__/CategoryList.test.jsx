import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import CategoryList from '../CategoryList';
import categoryService from '../../../services/categoryService';

// Mock the category service
vi.mock('../../../services/categoryService');

// Mock useNavigate
const mockNavigate = vi.fn();
vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual('react-router-dom');
  return {
    ...actual,
    useNavigate: () => mockNavigate,
  };
});

describe('CategoryList', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('should render loading state initially', () => {
    categoryService.getAllCategories.mockImplementation(() => new Promise(() => {}));
    
    render(
      <BrowserRouter>
        <CategoryList />
      </BrowserRouter>
    );

    expect(screen.getByText('Loading categories...')).toBeInTheDocument();
  });

  it('should render categories list', async () => {
    const mockCategories = [
      { id: 1, name: 'Technology', slug: 'technology' },
      { id: 2, name: 'Lifestyle', slug: 'lifestyle' },
    ];

    categoryService.getAllCategories.mockResolvedValue({
      categories: mockCategories,
    });

    render(
      <BrowserRouter>
        <CategoryList />
      </BrowserRouter>
    );

    await waitFor(() => {
      expect(screen.getByText('Technology')).toBeInTheDocument();
      expect(screen.getByText('Lifestyle')).toBeInTheDocument();
    });
  });

  it('should render empty state when no categories', async () => {
    categoryService.getAllCategories.mockResolvedValue({
      categories: [],
    });

    render(
      <BrowserRouter>
        <CategoryList />
      </BrowserRouter>
    );

    await waitFor(() => {
      expect(screen.getByText(/No categories found/i)).toBeInTheDocument();
    });
  });

  it('should display error message on fetch failure', async () => {
    categoryService.getAllCategories.mockRejectedValue({
      response: { data: { message: 'Failed to fetch categories' } },
    });

    render(
      <BrowserRouter>
        <CategoryList />
      </BrowserRouter>
    );

    await waitFor(() => {
      expect(screen.getByText('Failed to fetch categories')).toBeInTheDocument();
    });
  });
});
