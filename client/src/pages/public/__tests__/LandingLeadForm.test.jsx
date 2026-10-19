import { beforeEach, describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen, waitFor, within } from '@testing-library/react';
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

  it('renders all preset blocks with three accessible forms and working FAQ interaction', () => {
    const sections = createLocalMarketingLandingSections();
    const { container } = render(<MemoryRouter><FlexiblePageRenderer data={{ sections }} previewMode /></MemoryRouter>);
    expect(container.querySelectorAll('.local-landing-section')).toHaveLength(14);
    expect(screen.getAllByRole('form')).toHaveLength(3);
    expect(container.querySelectorAll('input[id]')).toHaveLength(13);
    const ids = [...container.querySelectorAll('[id]')].map((element) => element.id);
    expect(new Set(ids).size).toBe(ids.length);
    expect(container.querySelector(`a[href="#${sections[0].formAnchor}"]`)).toBeInTheDocument();
    const question = screen.getByRole('button', { name: 'Should I run SEO or Google Ads?' });
    fireEvent.click(question);
    expect(question).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByText(/The right mix depends/)).toBeInTheDocument();
  });

  it('shows every service on saved landing pages with focus tags and a strategy-call link', async () => {
    const sections = createLocalMarketingLandingSections();
    const services = sections.find((section) => section.customClass.includes('local-landing-services'));
    delete services.buttonText;
    delete services.buttonUrl;
    services.cards = services.cards.map(({ subtitle, deliverables, deliverablesTitle, ...card }) => card);
    services.cards[0].subtitle = 'Custom SEO subtitle';
    const offsets = vi.spyOn(HTMLElement.prototype, 'offsetTop', 'get').mockImplementation(function () {
      return this.classList.contains('flexible-card') ? [...this.parentElement.children].indexOf(this) * 150 : 0;
    });
    const frames = vi.spyOn(window, 'requestAnimationFrame').mockImplementation((callback) => { callback(0); return 1; });
    try {
      const { container } = render(<MemoryRouter><FlexiblePageRenderer data={{ sections }} /></MemoryRouter>);
      const serviceSection = within(container.querySelector('.local-landing-services'));
      for (const title of ['SEO Services', 'Local SEO', 'Google Ads', 'Meta Ads']) {
        expect(serviceSection.getByRole('heading', { name: title })).toBeVisible();
      }
      expect(serviceSection.getByText('Custom SEO subtitle')).toBeVisible();
      expect(serviceSection.getAllByText('Core focus:')).toHaveLength(4);
      expect(serviceSection.getByText('Campaign & conversion reviews')).toBeVisible();
      expect(serviceSection.getByText('Review & listing strategy')).toBeVisible();
      expect(serviceSection.getByRole('link', { name: /Request My Strategy Call/ })).toHaveAttribute('href', `#${sections[0].formAnchor}`);
      await waitFor(() => expect(serviceSection.queryByRole('button', { name: 'View All Services' })).not.toBeInTheDocument());
    } finally {
      offsets.mockRestore();
      frames.mockRestore();
    }
  });

  it('renders and submits the inline form on an existing saved banner', async () => {
    contactService.submitContactForm.mockResolvedValue({ success: true });
    const section = {
      id: 'existing-banner', type: 'cta_banner', customClass: 'local-landing-section local-landing-dark-cta',
      title: '<h2>Ready to Grow Your Louisville Business?</h2>', buttonText: 'Get Started', buttonUrl: '#old-form',
    };
    render(<MemoryRouter><FlexiblePageRenderer data={{ sections: [section] }} /></MemoryRouter>);
    const form = screen.getByRole('form', { name: 'Get started with local marketing' });
    for (const [label, value] of [['Name', 'Alex'], ['Phone Number', '555-0100'], ['Email', 'alex@example.com']]) {
      const input = within(form).getByRole('textbox', { name: label });
      expect(input).toBeRequired();
      fireEvent.change(input, { target: { value } });
    }
    expect(screen.queryByRole('link', { name: /Get Started/ })).not.toBeInTheDocument();
    fireEvent.click(within(form).getByRole('button', { name: /Get Started/ }));
    await waitFor(() => expect(within(form).getByRole('status')).toHaveTextContent('Your enquiry has been received'));
    expect(contactService.submitContactForm).toHaveBeenCalledWith({
      name: 'Alex', email: 'alex@example.com', message: expect.stringContaining('Phone: 555-0100'),
    });
    expect(within(form).getByRole('textbox', { name: 'Name' })).toHaveValue('');
  });

  it('disables the inline banner form in editor previews', () => {
    render(<MemoryRouter><FlexiblePageRenderer data={{ sections: createLocalMarketingLandingSections() }} previewMode /></MemoryRouter>);
    const form = screen.getByRole('form', { name: 'Get started with local marketing' });
    expect(within(form).getByRole('button')).toBeDisabled();
    fireEvent.submit(form);
    expect(contactService.submitContactForm).not.toHaveBeenCalled();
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

  it.each([0, 1])('submits landing form %i independently with all business details', async (index) => {
    contactService.submitContactForm.mockResolvedValue({ success: true });
    render(<MemoryRouter><FlexiblePageRenderer data={{ sections: createLocalMarketingLandingSections() }} /></MemoryRouter>);
    const forms = screen.getAllByRole('form').filter((form) => form.querySelector('textarea, fieldset'));
    const form = within(forms[index]);
    const otherForm = within(forms[1 - index]);
    const nameLabel = 'Full Name *';
    const otherNameLabel = 'Full Name *';
    otherForm.getByLabelText(otherNameLabel).value = 'Unsubmitted enquiry';
    for (const [label, value] of [
      ['Full Name *', 'Alex'], ['Business Name *', 'Local Shop'],
      ['Phone *', '555-0100'], ['Business Email *', 'alex@example.com'],
      ['Website Optional', 'https://example.com'],
    ]) {
      fireEvent.change(form.getByLabelText(label), { target: { value } });
    }
    {
      expect(form.queryByRole('textbox', { name: /goals/ })).not.toBeInTheDocument();
      expect(form.getAllByRole('radio')).toHaveLength(5);
      fireEvent.click(form.getByRole('radio', { name: 'Google Ads' }));
    }
    fireEvent.click(form.getByRole('button', { name: /Request My Strategy Call/ }));
    await waitFor(() => expect(form.getByRole('status')).toHaveTextContent('Your enquiry has been received'));
    expect(contactService.submitContactForm).toHaveBeenCalledTimes(1);
    const payload = contactService.submitContactForm.mock.calls[0][0];
    expect(payload).toEqual({ name: 'Alex', email: 'alex@example.com', message: expect.any(String) });
    for (const detail of ['Local marketing enquiry', 'Phone: 555-0100', 'Business: Local Shop', 'Website: https://example.com', 'Interested in: Google Ads', `Page: ${window.location.href}`]) {
      expect(payload.message).toContain(detail);
    }
    expect(form.getByLabelText(nameLabel)).toHaveValue('');
    expect(form.getByRole('radio', { name: 'SEO' })).toBeChecked();
    expect(otherForm.getByLabelText(otherNameLabel)).toHaveValue('Unsubmitted enquiry');
  });

  it('renders the closing form field order and working strategy and phone links', () => {
    const section = createLocalMarketingLandingSections().find((item) => item.customClass.includes('local-landing-closing'));
    const { container } = render(<MemoryRouter><FlexiblePageRenderer data={{ sections: [section] }} heroDefaults={{ contactPhone: '812-555-0123', privacyPolicyUrl: '/privacy' }} /></MemoryRouter>);
    const form = screen.getByRole('form', { name: 'Request Your Strategy Call' });
    expect([...form.querySelectorAll('input:not([type="radio"])')].map((input) => input.name)).toEqual(['name', 'business', 'email', 'phone', 'website']);
    expect(within(form).queryByRole('combobox')).not.toBeInTheDocument();
    expect(form.querySelector('textarea')).toBeNull();
    expect(screen.getByRole('link', { name: 'Privacy Policy' })).toHaveAttribute('href', '/privacy');
    expect(screen.getByRole('link', { name: /Call - 812-555-0123/ })).toHaveAttribute('href', 'tel:8125550123');
    const strategyLink = screen.getByRole('link', { name: /Request My Strategy Call/ });
    expect(strategyLink).toHaveAttribute('href', `#${form.id}`);
    expect(container.querySelectorAll('form')).toHaveLength(1);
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
