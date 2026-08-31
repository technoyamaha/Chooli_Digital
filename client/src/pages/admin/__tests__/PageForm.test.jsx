import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import PageForm from '../PageForm';
import pageService from '../../../services/pageService';

// Mock the pageService
vi.mock('../../../services/pageService');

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

// Mock the page editor so form behavior can be tested without loading CKEditor.
vi.mock('../../../components/admin/CKEditorField', () => ({
  default: ({ value, onChange, placeholder }) => (
    <textarea
      data-testid="quill-editor"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
    />
  ),
}));

describe('PageForm', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('should render create form in create mode', () => {
    render(
      <BrowserRouter>
        <PageForm />
      </BrowserRouter>
    );

    expect(screen.getByText('Create New Page')).toBeInTheDocument();
    expect(screen.getByLabelText(/^Title/)).toBeInTheDocument();
    expect(screen.getByLabelText(/Slug/i)).toBeInTheDocument();
    expect(screen.getByTestId('quill-editor')).toBeInTheDocument();
  });

  it('should auto-generate slug from title on blur', async () => {
    render(
      <BrowserRouter>
        <PageForm />
      </BrowserRouter>
    );

    const titleInput = screen.getByPlaceholderText('Enter page title');
    const slugInput = screen.getByPlaceholderText('page-url-slug');

    fireEvent.change(titleInput, { target: { value: 'About Us Page' } });
    fireEvent.blur(titleInput);

    await waitFor(() => {
      expect(slugInput.value).toBe('about-us-page');
    });
  });

  it('should validate required fields', async () => {
    render(
      <BrowserRouter>
        <PageForm />
      </BrowserRouter>
    );

    const submitButton = screen.getByText('Create Page');
    fireEvent.click(submitButton);

    await waitFor(() => {
      expect(screen.getByText('Title is required')).toBeInTheDocument();
      expect(screen.getByText('Slug is required')).toBeInTheDocument();
    });
  });

  it('should validate slug format', async () => {
    render(
      <BrowserRouter>
        <PageForm />
      </BrowserRouter>
    );

    const titleInput = screen.getByPlaceholderText('Enter page title');
    const slugInput = screen.getByPlaceholderText('page-url-slug');
    const contentEditor = screen.getByTestId('quill-editor');

    fireEvent.change(titleInput, { target: { value: 'Test Page' } });
    fireEvent.change(slugInput, { target: { value: 'Invalid Slug!' } });
    fireEvent.change(contentEditor, { target: { value: 'Test content' } });

    const submitButton = screen.getByText('Create Page');
    fireEvent.click(submitButton);

    await waitFor(() => {
      expect(
        screen.getByText(/Slug can only contain lowercase letters, numbers, and hyphens/i)
      ).toBeInTheDocument();
    });
  });

  it('should submit form with valid data', async () => {
    pageService.createPage.mockResolvedValue({
      success: true,
      page: { id: 1, title: 'Test Page' },
    });

    render(
      <BrowserRouter>
        <PageForm />
      </BrowserRouter>
    );

    const titleInput = screen.getByPlaceholderText('Enter page title');
    const slugInput = screen.getByPlaceholderText('page-url-slug');
    const contentEditor = screen.getByTestId('quill-editor');

    fireEvent.change(titleInput, { target: { value: 'Test Page' } });
    fireEvent.change(slugInput, { target: { value: 'test-page' } });
    fireEvent.change(contentEditor, { target: { value: '<p>Test content</p>' } });

    const submitButton = screen.getByText('Create Page');
    fireEvent.click(submitButton);

    await waitFor(() => {
      expect(pageService.createPage).toHaveBeenCalledWith(expect.objectContaining({
        title: 'Test Page',
        slug: 'test-page',
        content: '<p>Test content</p>',
        status: 'draft',
        metaTitle: null,
        metaDescription: null,
        ogTitle: null,
        ogDescription: null,
        ogImage: null,
        primaryKeyword: null,
        secondaryKeywords: null,
      }));
    });
  });
});
