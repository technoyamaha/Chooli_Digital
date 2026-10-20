import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { BrowserRouter } from 'react-router-dom';
import PageList from '../PageList';
import pageService from '../../../services/pageService';

// Mock the pageService
vi.mock('../../../services/pageService');

// Mock useNavigate
const mockNavigate = vi.fn();
vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual('react-router-dom');
  return {
    ...actual,
    useNavigate: () => mockNavigate,
  };
});

describe('PageList', () => {
  beforeEach(() => {
    vi.resetAllMocks();
    pageService.getAllPages.mockResolvedValue({ pages: [] });
    pageService.getAllPagesAdmin.mockResolvedValue({ pages: [], totalPages: 1 });
  });

  it('should render loading state initially', () => {
    pageService.getAllPagesAdmin.mockImplementation(() => new Promise(() => {}));
    
    render(
      <BrowserRouter>
        <PageList />
      </BrowserRouter>
    );

    expect(screen.getByText('Loading pages...')).toBeInTheDocument();
  });

  it('should render pages list when data is loaded', async () => {
    const mockPages = {
      pages: [
        {
          id: 1,
          title: 'About Us',
          slug: 'about-us',
          status: 'published',
          createdAt: '2024-01-01T00:00:00.000Z',
          updatedAt: '2024-01-02T00:00:00.000Z',
        },
        {
          id: 2,
          title: 'Contact',
          slug: 'contact',
          status: 'draft',
          createdAt: '2024-01-03T00:00:00.000Z',
          updatedAt: '2024-01-04T00:00:00.000Z',
        },
      ],
      totalPages: 1,
    };

    pageService.getAllPagesAdmin.mockResolvedValue(mockPages);

    render(
      <BrowserRouter>
        <PageList />
      </BrowserRouter>
    );

    await waitFor(() => {
      expect(screen.getByText('About Us')).toBeInTheDocument();
      expect(screen.getByText('Contact')).toBeInTheDocument();
    });

    expect(screen.getByText('/about-us')).toBeInTheDocument();
    expect(screen.getByText('/contact')).toBeInTheDocument();
  });

  it('should render empty state when no pages exist', async () => {
    pageService.getAllPagesAdmin.mockResolvedValue({
      pages: [],
      totalPages: 0,
    });

    render(
      <BrowserRouter>
        <PageList />
      </BrowserRouter>
    );

    await waitFor(() => {
      expect(screen.getByText(/No pages found/i)).toBeInTheDocument();
    });
  });

  it('should display error message when fetch fails', async () => {
    pageService.getAllPagesAdmin.mockRejectedValue({
      response: { data: { message: 'Failed to fetch pages' } },
    });

    render(
      <BrowserRouter>
        <PageList />
      </BrowserRouter>
    );

    await waitFor(() => {
      expect(screen.getByText('Failed to fetch pages')).toBeInTheDocument();
    });
  });

  it('filters pages marked noindex, nofollow', async () => {
    const user = userEvent.setup();
    pageService.getAllPagesAdmin.mockResolvedValue({ pages: [] });

    render(
      <BrowserRouter>
        <PageList />
      </BrowserRouter>
    );

    await user.selectOptions(await screen.findByLabelText('Indexing:'), 'true');

    await waitFor(() => {
      expect(pageService.getAllPagesAdmin).toHaveBeenLastCalledWith(
        expect.objectContaining({ noindex: 'true' }),
      );
    });
  });
  it('duplicates a flexible page and opens the copied page in the builder', async () => {
    const user = userEvent.setup();
    pageService.getAllPagesAdmin.mockResolvedValue({ pages: [
      { id: 7, title: 'Landing', slug: 'landing', isFlexible: true, status: 'published' },
    ] });
    let finishDuplicate;
    pageService.duplicatePage.mockImplementation(() => new Promise((resolve) => {
      finishDuplicate = resolve;
    }));
    render(<BrowserRouter><PageList /></BrowserRouter>);
    await user.click(await screen.findByRole('button', { name: 'Duplicate' }));
    expect(pageService.duplicatePage).toHaveBeenCalledWith(7);
    expect(screen.getByRole('button', { name: 'Duplicating...' })).toBeDisabled();
    finishDuplicate({ page: { id: 8, slug: 'landing-copy' } });
    await waitFor(() => expect(mockNavigate).toHaveBeenCalledWith('/admin/pages/builder/8'));
  });

  it('shows a duplicate error and allows retrying', async () => {
    const user = userEvent.setup();
    pageService.getAllPagesAdmin.mockResolvedValue({ pages: [
      { id: 7, title: 'Landing', slug: 'landing', isFlexible: true },
    ] });
    pageService.duplicatePage.mockRejectedValue({ response: { data: { message: 'Unable to copy page' } } });
    render(<BrowserRouter><PageList /></BrowserRouter>);
    await user.click(await screen.findByRole('button', { name: 'Duplicate' }));
    expect(await screen.findByText('Unable to copy page')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Duplicate' })).toBeEnabled();
    expect(mockNavigate).not.toHaveBeenCalled();
  });

  it('does not offer duplication for pages using other builders', async () => {
    pageService.getAllPagesAdmin.mockResolvedValue({ pages: [
      { id: 7, title: 'About', slug: 'about-us', isFlexible: false },
    ] });
    render(<BrowserRouter><PageList /></BrowserRouter>);
    await screen.findByText('About');
    expect(screen.queryByRole('button', { name: 'Duplicate' })).not.toBeInTheDocument();
  });

});
