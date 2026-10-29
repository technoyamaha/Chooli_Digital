import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import MobileCarousel from '../MobileCarousel';

describe('MobileCarousel Component', () => {
  it('renders all children correctly inside the carousel track', () => {
    render(
      <MobileCarousel itemCount={3} ariaLabel="Test Carousel">
        <div data-testid="card-1">Card 1</div>
        <div data-testid="card-2">Card 2</div>
        <div data-testid="card-3">Card 3</div>
      </MobileCarousel>
    );

    expect(screen.getByTestId('card-1')).toBeInTheDocument();
    expect(screen.getByTestId('card-2')).toBeInTheDocument();
    expect(screen.getByTestId('card-3')).toBeInTheDocument();
    expect(screen.getByLabelText('Test Carousel')).toBeInTheDocument();
  });

  it('renders navigation controls when itemCount is greater than 1', () => {
    render(
      <MobileCarousel itemCount={3}>
        <div>Card 1</div>
        <div>Card 2</div>
        <div>Card 3</div>
      </MobileCarousel>
    );

    expect(screen.getByLabelText('Carousel navigation')).toBeInTheDocument();
    expect(screen.getByLabelText('Previous slide')).toBeInTheDocument();
    expect(screen.getByLabelText('Next slide')).toBeInTheDocument();
    expect(screen.getAllByRole('tab')).toHaveLength(3);
  });

  it('does not render navigation controls when itemCount is 1', () => {
    render(
      <MobileCarousel itemCount={1}>
        <div>Card 1</div>
      </MobileCarousel>
    );

    expect(screen.queryByLabelText('Carousel navigation')).not.toBeInTheDocument();
  });

  it('handles next and prev navigation and updates disabled states', () => {
    render(
      <MobileCarousel itemCount={3}>
        <div>Card 1</div>
        <div>Card 2</div>
        <div>Card 3</div>
      </MobileCarousel>
    );

    const prevBtn = screen.getByLabelText('Previous slide');
    const nextBtn = screen.getByLabelText('Next slide');

    // Initially at index 0: prev is disabled
    expect(prevBtn).toBeDisabled();
    expect(nextBtn).not.toBeDisabled();

    // Click next
    fireEvent.click(nextBtn);
    expect(prevBtn).not.toBeDisabled();

    // Click next again to reach last slide (index 2)
    fireEvent.click(nextBtn);
    expect(nextBtn).toBeDisabled();
    expect(prevBtn).not.toBeDisabled();

    // Click prev to go back
    fireEvent.click(prevBtn);
    expect(nextBtn).not.toBeDisabled();
  });

  it('allows clicking on dots to jump to a specific slide', () => {
    render(
      <MobileCarousel itemCount={4}>
        <div>Card 1</div>
        <div>Card 2</div>
        <div>Card 3</div>
        <div>Card 4</div>
      </MobileCarousel>
    );

    const dots = screen.getAllByRole('tab');
    expect(dots[0]).toHaveAttribute('aria-selected', 'true');
    expect(dots[2]).toHaveAttribute('aria-selected', 'false');

    // Click dot 3 (index 2)
    fireEvent.click(dots[2]);
    expect(dots[2]).toHaveAttribute('aria-selected', 'true');
    expect(dots[0]).toHaveAttribute('aria-selected', 'false');
  });
});
