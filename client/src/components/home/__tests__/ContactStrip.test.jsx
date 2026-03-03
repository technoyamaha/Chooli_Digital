import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import ContactStrip from '../ContactStrip'

describe('ContactStrip', () => {
  const defaultProps = {
    heading: 'We\'d Love to Hear from You',
    phone: '812-987-7007',
    email: 'support@choolidigitalmarketing.com'
  }

  it('renders the heading text', () => {
    render(<ContactStrip {...defaultProps} />)
    expect(screen.getByText(defaultProps.heading)).toBeInTheDocument()
  })

  it('renders phone number with icon', () => {
    render(<ContactStrip {...defaultProps} />)
    const phoneLink = screen.getByRole('link', { name: /call us now/i })
    expect(phoneLink).toBeInTheDocument()
    expect(phoneLink).toHaveAttribute('href', `tel:${defaultProps.phone}`)
    expect(screen.getByText(defaultProps.phone)).toBeInTheDocument()
  })

  it('renders email address with icon', () => {
    render(<ContactStrip {...defaultProps} />)
    const emailLink = screen.getByRole('link', { name: /talk to us/i })
    expect(emailLink).toBeInTheDocument()
    expect(emailLink).toHaveAttribute('href', `mailto:${defaultProps.email}`)
    expect(screen.getByText(defaultProps.email)).toBeInTheDocument()
  })

  it('applies horizontal layout with visual divider', () => {
    const { container } = render(<ContactStrip {...defaultProps} />)
    const grid = container.querySelector('[class*="contactStripGrid"]')
    expect(grid).toBeInTheDocument()
    
    const divider = container.querySelector('[class*="divider"]')
    expect(divider).toBeInTheDocument()
    
    // Check that SVG divider is present
    const svgDivider = divider.querySelector('svg')
    expect(svgDivider).toBeInTheDocument()
  })

  it('renders with custom heading', () => {
    const customHeading = 'Contact Us Today'
    render(<ContactStrip {...defaultProps} heading={customHeading} />)
    expect(screen.getByText(customHeading)).toBeInTheDocument()
  })

  it('renders with custom phone number', () => {
    const customPhone = '555-123-4567'
    render(<ContactStrip {...defaultProps} phone={customPhone} />)
    expect(screen.getByText(customPhone)).toBeInTheDocument()
    const phoneLink = screen.getByRole('link', { name: /call us now/i })
    expect(phoneLink).toHaveAttribute('href', `tel:${customPhone}`)
  })

  it('renders with custom email', () => {
    const customEmail = 'info@example.com'
    render(<ContactStrip {...defaultProps} email={customEmail} />)
    expect(screen.getByText(customEmail)).toBeInTheDocument()
    const emailLink = screen.getByRole('link', { name: /talk to us/i })
    expect(emailLink).toHaveAttribute('href', `mailto:${customEmail}`)
  })

  it('renders phone and email icons', () => {
    const { container } = render(<ContactStrip {...defaultProps} />)
    const icons = container.querySelectorAll('svg')
    // Should have at least 3 SVGs: divider + phone icon + email icon
    expect(icons.length).toBeGreaterThanOrEqual(3)
  })
})
