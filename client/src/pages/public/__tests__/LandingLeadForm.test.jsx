import { beforeEach, describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import LandingLeadForm from '../LandingLeadForm';
import FlexiblePageRenderer from '../FlexiblePageRenderer';
import contactService from '../../../services/contactService';
import { createLocalMarketingLandingSections } from '../../../utils/localMarketingLandingPage';

vi.mock('../../../services/contactService', () => ({ default: { submitContactForm: vi.fn() } }));

describe('landing page enquiry forms', () => {
  beforeEach(() => vi.clearAllMocks());

  const fill = () => {
    fireEvent.change(screen.getByLabelText('Your name *'), { target: { value: 'Alex' } });
    fireEvent.change(screen.getByLabelText('Email address *'), { target: { value: 'alex@example.com' } });
    fireEvent.change(screen.getByLabelText('Business name'), { target: { value: 'Local Shop' } });
    fireEvent.change(screen.getByLabelText('Tell us about your goals *'), { target: { value: 'More local enquiries' } });
  };

  it('renders all preset blocks with two accessible forms and working FAQ interaction', () => {
    const sections = createLocalMarketingLandingSections();
    const { container } = render(<MemoryRouter><FlexiblePageRenderer data={{ sections }} previewMode /></MemoryRouter>);
    expect(container.querySelectorAll('.local-landing-section')).toHaveLength(14);
    expect(screen.getAllByRole('form')).toHaveLength(2);
    expect(container.querySelectorAll('input[id]')).toHaveLength(10);
    const ids = [...container.querySelectorAll('[id]')].map((element) => element.id);
    expect(new Set(ids).size).toBe(ids.length);
    expect(container.querySelector(`a[href="#${sections[0].formAnchor}"]`)).toBeInTheDocument();
    const question = screen.getByRole('button', { name: 'Should I run SEO or Google Ads?' });
    fireEvent.click(question);
    expect(question).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByText(/The right mix depends/)).toBeInTheDocument();
  });

  it('sends business details through the existing contact API and resets after success', async () => {
    contactService.submitContactForm.mockResolvedValue({ success: true });
    render(<LandingLeadForm section={{}} />);
    fill();
    fireEvent.click(screen.getByRole('button', { name: /Request My Strategy Call/ }));
    await waitFor(() => expect(screen.getByRole('status')).toHaveTextContent('Your enquiry has been received'));
    expect(contactService.submitContactForm).toHaveBeenCalledWith({
      name: 'Alex', email: 'alex@example.com', message: expect.stringContaining('Business: Local Shop'),
    });
    expect(contactService.submitContactForm.mock.calls[0][0].message).toContain('More local enquiries');
    expect(screen.getByLabelText('Your name *')).toHaveValue('');
  });

  it('keeps the entered enquiry when the API rejects it', async () => {
    contactService.submitContactForm.mockResolvedValue({ success: false });
    render(<LandingLeadForm section={{}} />);
    fill();
    fireEvent.click(screen.getByRole('button', { name: /Request My Strategy Call/ }));
    await waitFor(() => expect(screen.getByRole('alert')).toHaveTextContent('could not be sent'));
    expect(screen.getByLabelText('Your name *')).toHaveValue('Alex');
  });

  it('prevents requests in editor previews, including programmatic submission', () => {
    render(<LandingLeadForm section={{}} previewMode />);
    expect(screen.getByRole('button')).toBeDisabled();
    fireEvent.submit(screen.getByRole('form'));
    expect(contactService.submitContactForm).not.toHaveBeenCalled();
  });
});
