import { fireEvent, render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { MemoryRouter } from 'react-router-dom';
import LandingTestimonials from '../LandingTestimonials';
import FlexiblePageRenderer from '../FlexiblePageRenderer';

const reviews = [
  { id: 'first', author: 'Phillip Pullen', role: '9 reviews · 2 photos', quote: '<p>Helpful consultation.</p>', rating: 5, source: 'Google' },
  { id: 'second', author: 'David Snyder', quote: '<p>Great marketing support.</p>', rating: 4 },
  { id: 'third', author: 'Alex', quote: '<p>Clear communication.</p>', rating: 5 },
];

describe('landing page reviews and contact strip', () => {
  it('shows reviewer details before the quote and navigates through all reviews with wraparound', () => {
    const { container } = render(<LandingTestimonials testimonials={reviews} />);
    expect(screen.getByText('Phillip Pullen')).toBeVisible();
    expect(screen.getByText('David Snyder')).toBeVisible();
    expect(screen.queryByText('Alex')).not.toBeInTheDocument();
    const first = container.querySelector('figure');
    expect(first.firstElementChild.tagName).toBe('FIGCAPTION');
    expect(within(first).getByLabelText('Google')).toBeVisible();
    expect(within(first).getByLabelText('5 out of 5 stars')).toBeVisible();
    fireEvent.click(screen.getByRole('button', { name: 'Next reviews' }));
    expect(screen.getByText('Alex')).toBeVisible();
    expect(screen.queryByText('Phillip Pullen')).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Previous reviews' }));
    expect(screen.getByText('Phillip Pullen')).toBeVisible();
    fireEvent.click(screen.getByRole('button', { name: 'Previous reviews' }));
    expect(screen.getByRole('status')).toHaveTextContent('Showing review 3 of 3');
    expect(screen.getByText('Alex')).toBeVisible();
  });

  it('supports keyboard navigation and swiping', () => {
    const { container } = render(<LandingTestimonials testimonials={reviews} />);
    fireEvent.keyDown(screen.getByRole('region'), { key: 'ArrowRight' });
    expect(screen.getByRole('status')).toHaveTextContent('Showing review 2 of 3');
    const viewport = container.querySelector('.landing-review-viewport');
    fireEvent.touchStart(viewport, { touches: [{ clientX: 180 }] });
    fireEvent.touchEnd(viewport, { changedTouches: [{ clientX: 20 }] });
    expect(screen.getByRole('status')).toHaveTextContent('Showing review 3 of 3');
  });

  it('disables navigation for one review and handles empty reviews', () => {
    const { rerender } = render(<LandingTestimonials testimonials={[reviews[0]]} />);
    expect(screen.getByRole('button', { name: 'Next reviews' })).toBeDisabled();
    expect(screen.getByRole('button', { name: 'Previous reviews' })).toBeDisabled();
    rerender(<LandingTestimonials testimonials={[]} />);
    expect(screen.queryByRole('region')).not.toBeInTheDocument();
  });

  it('uses saved reviews and configured contact details on existing landing sections', () => {
    render(<MemoryRouter><FlexiblePageRenderer heroDefaults={{ contactPhone: '812-555-0123', contactEmail: 'hello@example.com' }} data={{ sections: [
      { id: 'contact', type: 'cta_banner', customClass: 'local-landing-contact-strip', title: '<h2>We’d Love To Hear From You</h2>', buttonText: 'Talk to Our Team' },
      { id: 'reviews', type: 'testimonial', customClass: 'local-landing-reviews', testimonialLayout: 'cards', testimonials: reviews },
    ] }} /></MemoryRouter>);
    expect(screen.getByRole('link', { name: /Call Us Now! 812-555-0123/ })).toHaveAttribute('href', 'tel:8125550123');
    expect(screen.getByRole('link', { name: /Talk to us hello@example.com/ })).toHaveAttribute('href', 'mailto:hello@example.com');
    expect(screen.queryByRole('link', { name: 'Talk to Our Team' })).not.toBeInTheDocument();
    expect(screen.getByRole('region', { name: 'Customer reviews' })).toBeInTheDocument();
  });
});
