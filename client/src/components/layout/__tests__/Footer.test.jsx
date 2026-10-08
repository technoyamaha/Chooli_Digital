import { cleanup, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import { MemoryRouter } from 'react-router-dom'
import Footer from '../Footer'

afterEach(cleanup)

describe('Footer CTA', () => {
  it('renders saved rich text, button text, and an external destination', () => {
    render(<MemoryRouter><Footer
      preFooterCtaText="<p>Grow with <strong>our team</strong></p>"
      preFooterCtaButtonText="Book a consultation"
      preFooterCtaButtonUrl="https://example.com/book"
    /></MemoryRouter>)

    expect(screen.getByText('our team').tagName).toBe('STRONG')
    expect(screen.getByRole('link', { name: 'Book a consultation' }))
      .toHaveAttribute('href', 'https://example.com/book')
  })

  it('keeps defaults for settings that have not been filled in', () => {
    render(<MemoryRouter><Footer preFooterCtaText="<p><br></p>" /></MemoryRouter>)
    expect(screen.getByText("Let's start driving more leads and growing your business—together!"))
      .toBeInTheDocument()
    expect(screen.getByRole('link', { name: "Let's Get Started!" }))
      .toHaveAttribute('href', '/contact')
  })

  it('uses the contact form anchor on the contact page', () => {
    render(<MemoryRouter initialEntries={['/contact']}><Footer preFooterCtaButtonUrl="/contact" /></MemoryRouter>)
    expect(screen.getByRole('link', { name: "Let's Get Started!" }))
      .toHaveAttribute('href', '#contact-form')
  })

  it('honors a custom destination even on the contact page', () => {
    render(<MemoryRouter initialEntries={['/contact']}><Footer preFooterCtaButtonUrl="/services" /></MemoryRouter>)
    expect(screen.getByRole('link', { name: "Let's Get Started!" }))
      .toHaveAttribute('href', '/services')
  })
})
