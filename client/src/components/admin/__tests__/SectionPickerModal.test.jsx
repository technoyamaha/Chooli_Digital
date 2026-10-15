import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import SectionPickerModal from '../SectionPickerModal';
import PageLivePreviewModal from '../PageLivePreviewModal';
import { BrowserRouter } from 'react-router-dom';

describe('SectionPickerModal', () => {
  it('renders correctly when open', () => {
    const handleClose = vi.fn();
    const handleSelect = vi.fn();

    render(
      <SectionPickerModal
        isOpen={true}
        onClose={handleClose}
        onSelectSection={handleSelect}
      />
    );

    expect(screen.getByText('Add Section')).toBeInTheDocument();
    expect(screen.getByText('Text & Media')).toBeInTheDocument();
    expect(screen.getByText('Flexible Cards Grid')).toBeInTheDocument();
    expect(screen.getByText('FAQ Accordion')).toBeInTheDocument();
  });

  it('offers the orange CTA banner as an editable section', () => {
    const handleSelect = vi.fn();
    render(<SectionPickerModal isOpen={true} onClose={() => {}} onSelectSection={handleSelect} />);
    fireEvent.click(screen.getByText('Orange CTA Banner'));
    expect(handleSelect).toHaveBeenCalledWith('cta_banner');
  });

  it('offers a complete landing page in its own category', () => {
    const handleSelect = vi.fn();
    const handleClose = vi.fn();
    render(<SectionPickerModal isOpen onClose={handleClose} onSelectSection={handleSelect} />);
    fireEvent.click(screen.getByText('Full Landing Pages'));
    expect(screen.queryByText('Text & Media')).not.toBeInTheDocument();
    fireEvent.click(screen.getByText('Full Landing Page — Local Marketing'));
    expect(handleSelect).toHaveBeenCalledWith('local_marketing_landing');
    expect(handleClose).toHaveBeenCalledOnce();
  });

  it('filters templates when searching', () => {
    render(
      <SectionPickerModal
        isOpen={true}
        onClose={() => {}}
        onSelectSection={() => {}}
      />
    );

    const input = screen.getByPlaceholderText(/Search section templates/i);
    fireEvent.change(input, { target: { value: 'Pricing' } });

    expect(screen.getByText('Subscription Plans / Pricing')).toBeInTheDocument();
    expect(screen.queryByText('Text & Media')).not.toBeInTheDocument();
  });

  it('calls onSelectSection and closes when clicking a template', () => {
    const handleClose = vi.fn();
    const handleSelect = vi.fn();

    render(
      <SectionPickerModal
        isOpen={true}
        onClose={handleClose}
        onSelectSection={handleSelect}
      />
    );

    const card = screen.getByText('Text & Media').closest('div');
    fireEvent.click(card);

    expect(handleSelect).toHaveBeenCalledWith('text_media');
    expect(handleClose).toHaveBeenCalled();
  });
});

describe('PageLivePreviewModal', () => {
  it('renders page preview modal and switches viewport', () => {
    const handleClose = vi.fn();
    const sampleData = {
      sections: [
        {
          id: 'test-1',
          type: 'text_media',
          title: '<h2>Live Section Title</h2>',
          body: '<p>Section live preview content.</p>',
        },
      ],
    };

    render(
      <BrowserRouter>
        <PageLivePreviewModal
          isOpen={true}
          onClose={handleClose}
          layoutData={sampleData}
          pageTitle="Test Landing Page"
        />
      </BrowserRouter>
    );

    expect(screen.getByText('Test Landing Page')).toBeInTheDocument();
    expect(screen.getByText('1 Section')).toBeInTheDocument();
    expect(screen.getByText('Live Section Title')).toBeInTheDocument();

    const mobileBtn = screen.getByTitle('Mobile (375px)');
    fireEvent.click(mobileBtn);

    const tabletBtn = screen.getByTitle('Tablet (768px)');
    fireEvent.click(tabletBtn);
  });
});
