import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import MediaManager from '../MediaManager';
import mediaService from '../../../services/mediaService';

// Mock the media service
vi.mock('../../../services/mediaService', () => ({
  default: {
    getAllMedia: vi.fn(),
    uploadMedia: vi.fn(),
    deleteMedia: vi.fn(),
  },
}));

// Mock the Modal component
vi.mock('../../../components/common/Modal', () => ({
  default: ({ isOpen, onClose, title, children }) => {
    if (!isOpen) return null;
    return (
      <div data-testid="modal">
        <h2>{title}</h2>
        <button onClick={onClose}>Close</button>
        {children}
      </div>
    );
  },
}));

describe('MediaManager', () => {
  const mockFiles = [
    {
      filename: 'test-image-1.jpg',
      path: '/uploads/test-image-1.jpg',
      size: 102400,
      uploadedAt: '2024-01-15T10:00:00Z',
      mimetype: 'image/jpeg',
    },
    {
      filename: 'test-image-2.png',
      path: '/uploads/test-image-2.png',
      size: 204800,
      uploadedAt: '2024-01-16T11:00:00Z',
      mimetype: 'image/png',
    },
  ];

  beforeEach(() => {
    vi.clearAllMocks();
    mediaService.getAllMedia.mockResolvedValue({
      files: mockFiles,
      pagination: {
        currentPage: 1,
        totalPages: 1,
        totalFiles: 2,
        limit: 20,
      },
    });
  });

  it('should render the media manager with header', async () => {
    render(<MediaManager />);

    expect(screen.getByText('Media Manager')).toBeInTheDocument();
    
    await waitFor(() => {
      expect(screen.getByText('2 files')).toBeInTheDocument();
    });
  });

  it('should display upload area with instructions', () => {
    render(<MediaManager />);

    expect(screen.getByText(/Drag and drop an image here/i)).toBeInTheDocument();
    expect(screen.getByText(/Supported formats: JPG, PNG, GIF, WEBP/i)).toBeInTheDocument();
  });

  it('should fetch and display media files', async () => {
    render(<MediaManager />);

    await waitFor(() => {
      expect(mediaService.getAllMedia).toHaveBeenCalledWith({
        page: 1,
        limit: 20,
      });
    });

    await waitFor(() => {
      expect(screen.getByText('test-image-1.jpg')).toBeInTheDocument();
      expect(screen.getByText('test-image-2.png')).toBeInTheDocument();
    });
  });

  it('should display loading state while fetching', () => {
    render(<MediaManager />);

    expect(screen.getByText('Loading media files...')).toBeInTheDocument();
  });

  it('should display empty state when no files exist', async () => {
    mediaService.getAllMedia.mockResolvedValue({
      files: [],
      pagination: {
        currentPage: 1,
        totalPages: 0,
        totalFiles: 0,
        limit: 20,
      },
    });

    render(<MediaManager />);

    await waitFor(() => {
      expect(screen.getByText(/No media files yet/i)).toBeInTheDocument();
    });
  });

  it('should handle file upload', async () => {
    const mockFile = new File(['test'], 'test.jpg', { type: 'image/jpeg' });
    
    mediaService.uploadMedia.mockResolvedValue({
      success: true,
      file: {
        filename: 'test.jpg',
        path: '/uploads/test.jpg',
      },
    });

    render(<MediaManager />);

    await waitFor(() => {
      expect(screen.queryByText('Loading media files...')).not.toBeInTheDocument();
    });

    const uploadArea = screen.getByText(/Drag and drop an image here/i).closest('div');
    const input = uploadArea.querySelector('input[type="file"]');
    
    fireEvent.change(input, { target: { files: [mockFile] } });

    await waitFor(() => {
      expect(mediaService.uploadMedia).toHaveBeenCalled();
    });
  });

  it('should validate file type on upload', async () => {
    const mockFile = new File(['test'], 'test.pdf', { type: 'application/pdf' });

    render(<MediaManager />);

    await waitFor(() => {
      expect(screen.queryByText('Loading media files...')).not.toBeInTheDocument();
    });

    const uploadArea = screen.getByText(/Drag and drop an image here/i).closest('div');
    const input = uploadArea.querySelector('input[type="file"]');

    fireEvent.change(input, { target: { files: [mockFile] } });

    await waitFor(() => {
      expect(screen.getByText(/Invalid file type/i)).toBeInTheDocument();
    });

    expect(mediaService.uploadMedia).not.toHaveBeenCalled();
  });

  it('should validate file size on upload', async () => {
    // Create a file larger than 5MB
    const largeFile = new File(['x'.repeat(6 * 1024 * 1024)], 'large.jpg', { 
      type: 'image/jpeg' 
    });

    render(<MediaManager />);

    await waitFor(() => {
      expect(screen.queryByText('Loading media files...')).not.toBeInTheDocument();
    });

    const uploadArea = screen.getByText(/Drag and drop an image here/i).closest('div');
    const input = uploadArea.querySelector('input[type="file"]');

    fireEvent.change(input, { target: { files: [largeFile] } });

    await waitFor(() => {
      expect(screen.getByText(/File size exceeds 5MB limit/i)).toBeInTheDocument();
    });

    expect(mediaService.uploadMedia).not.toHaveBeenCalled();
  });

  it('should handle file deletion', async () => {
    mediaService.deleteMedia.mockResolvedValue({
      success: true,
      message: 'File deleted successfully',
    });

    // Mock window.confirm
    global.confirm = vi.fn(() => true);

    render(<MediaManager />);

    await waitFor(() => {
      expect(screen.getByText('test-image-1.jpg')).toBeInTheDocument();
    });

    const deleteButtons = screen.getAllByText('Delete');
    fireEvent.click(deleteButtons[0]);

    await waitFor(() => {
      expect(mediaService.deleteMedia).toHaveBeenCalledWith('test-image-1.jpg');
    });
  });

  it('should not delete file if user cancels confirmation', async () => {
    global.confirm = vi.fn(() => false);

    render(<MediaManager />);

    await waitFor(() => {
      expect(screen.getByText('test-image-1.jpg')).toBeInTheDocument();
    });

    const deleteButtons = screen.getAllByText('Delete');
    fireEvent.click(deleteButtons[0]);

    expect(mediaService.deleteMedia).not.toHaveBeenCalled();
  });

  it('should open preview modal when file is clicked', async () => {
    render(<MediaManager />);

    await waitFor(() => {
      expect(screen.getByText('test-image-1.jpg')).toBeInTheDocument();
    });

    const fileCard = screen.getByText('test-image-1.jpg').closest('div').closest('div');
    fireEvent.click(fileCard);

    await waitFor(() => {
      expect(screen.getByTestId('modal')).toBeInTheDocument();
      expect(screen.getByText('File Preview')).toBeInTheDocument();
    });
  });

  it('should support selection mode', async () => {
    const onSelect = vi.fn();
    
    render(<MediaManager selectionMode={true} onSelect={onSelect} />);

    await waitFor(() => {
      expect(screen.getByText('test-image-1.jpg')).toBeInTheDocument();
    });

    // In selection mode, header should not be displayed
    expect(screen.queryByText('Media Manager')).not.toBeInTheDocument();

    const fileCard = screen.getByText('test-image-1.jpg').closest('div').closest('div');
    fireEvent.click(fileCard);

    expect(onSelect).toHaveBeenCalledWith(mockFiles[0]);
  });

  it('should handle pagination', async () => {
    mediaService.getAllMedia.mockResolvedValue({
      files: mockFiles,
      pagination: {
        currentPage: 1,
        totalPages: 3,
        totalFiles: 60,
        limit: 20,
      },
    });

    render(<MediaManager />);

    await waitFor(() => {
      expect(screen.getByText('Page 1 of 3')).toBeInTheDocument();
    });

    const nextButton = screen.getByText('Next');
    fireEvent.click(nextButton);

    await waitFor(() => {
      expect(mediaService.getAllMedia).toHaveBeenCalledWith({
        page: 2,
        limit: 20,
      });
    });
  });

  it('should format file sizes correctly', async () => {
    render(<MediaManager />);

    await waitFor(() => {
      expect(screen.getByText('100 KB')).toBeInTheDocument();
      expect(screen.getByText('200 KB')).toBeInTheDocument();
    });
  });

  it('should display error message on fetch failure', async () => {
    mediaService.getAllMedia.mockRejectedValue({
      response: {
        data: {
          message: 'Failed to fetch media',
        },
      },
    });

    render(<MediaManager />);

    await waitFor(() => {
      expect(screen.getByText('Failed to fetch media')).toBeInTheDocument();
    });
  });
});
