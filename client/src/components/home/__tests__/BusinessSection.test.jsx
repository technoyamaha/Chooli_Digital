import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import { BrowserRouter } from 'react-router-dom'
import BusinessSection from '../BusinessSection'

const mockNavigate = vi.fn()

vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual('react-router-dom')
  return {
    ...actual,
    useNavigate: () => mockNavigate
  }
})

const defaultProps = {
  title: '<span class="orange">SEO</span>, <span class="orange">PPC</span> and <span class="orange">Web Development</span> for Louisville Businesses',
  paragraphs: [
    'At Chooli Digital Marketing, we are dedicated to helping businesses in Louisville grow through transparent, results-driven digital marketing solutions.',
    'From SEO to Pay-Per-Click (PPC) advertising and Web Development, we focus on delivering real value—not just inflated numbers.',
    'Our goal is simple: to increase leads and conversions for your business, all while maintaining the integrity and transparency you deserve.'
  ],
  ctaText: 'Get Started',
  ctaLink: '/contact',
  image: '/images/chooli/business-img.png',
  decorativeImage: '/images/chooli/graphic-ast-ryt.png'
}

describe('BusinessSection', () => {
  it('renders the section title with HTML', () => {
    render(
      <BrowserRouter>
        <BusinessSection {...defaultProps} />
      </BrowserRouter>
    )
    
    const heading = screen.getByRole('heading', { level: 2 })
    expect(heading).toBeInTheDocument()
    expect(heading.innerHTML).toContain('orange')
  })

  it('renders all paragraphs', () => {
    render(
      <BrowserRouter>
        <BusinessSection {...defaultProps} />
      </BrowserRouter>
    )
    
    defaultProps.paragraphs.forEach(paragraph => {
      expect(screen.getByText(paragraph)).toBeInTheDocument()
    })
  })

  it('renders the main image', () => {
    render(
      <BrowserRouter>
        <BusinessSection {...defaultProps} />
      </BrowserRouter>
    )
    
    const image = screen.getByAltText('Business')
    expect(image).toBeInTheDocument()
    expect(image).toHaveAttribute('src', defaultProps.image)
  })

  it('renders the decorative image when provided', () => {
    render(
      <BrowserRouter>
        <BusinessSection {...defaultProps} />
      </BrowserRouter>
    )
    
    const images = screen.getAllByRole('img')
    expect(images.length).toBe(2) // Main image + decorative image
  })

  it('does not render decorative image when not provided', () => {
    const propsWithoutDecorative = { ...defaultProps, decorativeImage: undefined }
    render(
      <BrowserRouter>
        <BusinessSection {...propsWithoutDecorative} />
      </BrowserRouter>
    )
    
    const images = screen.getAllByRole('img')
    expect(images.length).toBe(1) // Only main image
  })

  it('renders the CTA button with correct text', () => {
    render(
      <BrowserRouter>
        <BusinessSection {...defaultProps} />
      </BrowserRouter>
    )
    
    const button = screen.getByRole('button', { name: /Get Started/i })
    expect(button).toBeInTheDocument()
  })

  it('navigates to internal link when CTA is clicked', () => {
    render(
      <BrowserRouter>
        <BusinessSection {...defaultProps} />
      </BrowserRouter>
    )
    
    const button = screen.getByRole('button', { name: /Get Started/i })
    fireEvent.click(button)
    
    expect(mockNavigate).toHaveBeenCalledWith('/contact')
  })

  it('handles external links correctly', () => {
    const externalProps = { ...defaultProps, ctaLink: 'https://example.com' }
    const originalLocation = window.location.href
    
    delete window.location
    window.location = { href: originalLocation }
    
    render(
      <BrowserRouter>
        <BusinessSection {...externalProps} />
      </BrowserRouter>
    )
    
    const button = screen.getByRole('button', { name: /Get Started/i })
    fireEvent.click(button)
    
    expect(window.location.href).toBe('https://example.com')
  })

  it('renders without CTA button when ctaText is not provided', () => {
    const propsWithoutCta = { ...defaultProps, ctaText: undefined }
    render(
      <BrowserRouter>
        <BusinessSection {...propsWithoutCta} />
      </BrowserRouter>
    )
    
    const button = screen.queryByRole('button')
    expect(button).not.toBeInTheDocument()
  })

  it('renders without title when title is not provided', () => {
    const propsWithoutTitle = { ...defaultProps, title: undefined }
    render(
      <BrowserRouter>
        <BusinessSection {...propsWithoutTitle} />
      </BrowserRouter>
    )
    
    const heading = screen.queryByRole('heading', { level: 2 })
    expect(heading).not.toBeInTheDocument()
  })

  it('applies responsive layout classes', () => {
    const { container } = render(
      <BrowserRouter>
        <BusinessSection {...defaultProps} />
      </BrowserRouter>
    )
    
    // Check that the grid layout exists
    const grid = container.querySelector('[class*="businessGrid"]')
    expect(grid).toBeInTheDocument()
    
    // Check that columns exist
    const leftCol = container.querySelector('[class*="leftImageCol"]')
    const rightCol = container.querySelector('[class*="rightContentCol"]')
    expect(leftCol).toBeInTheDocument()
    expect(rightCol).toBeInTheDocument()
  })
})
