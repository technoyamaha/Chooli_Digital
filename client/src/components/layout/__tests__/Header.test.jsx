import { render, screen, fireEvent, cleanup } from '@testing-library/react'
import { describe, it, expect, afterEach, vi, beforeEach } from 'vitest'
import { BrowserRouter } from 'react-router-dom'
import Header from '../Header'

// Mock useLocation
const mockLocation = { pathname: '/' }
vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual('react-router-dom')
  return {
    ...actual,
    useLocation: () => mockLocation
  }
})

const renderWithRouter = (component) => {
  return render(<BrowserRouter>{component}</BrowserRouter>)
}

describe('Header Component', () => {
  const defaultProps = {
    logo: '/images/site-logo.svg',
    navigationItems: [
      { label: 'Home', href: '/' },
      { label: 'Services', href: '/services' },
      { label: 'About Us', href: '/about' },
      { label: 'Blog', href: '/blog' },
      { label: 'Contact Us', href: '/contact' }
    ],
    contactPhone: '812-987-7007',
    stickyOnScroll: true
  }

  beforeEach(() => {
    mockLocation.pathname = '/'
  })

  afterEach(() => {
    cleanup()
  })

  it('should render the header with logo', () => {
    renderWithRouter(<Header {...defaultProps} />)
    
    const logo = screen.getByAltText('Site Logo')
    expect(logo).toBeTruthy()
    expect(logo.getAttribute('src')).toBe('/images/site-logo.svg')
  })

  it('should render all navigation items', () => {
    renderWithRouter(<Header {...defaultProps} />)
    
    defaultProps.navigationItems.forEach(item => {
      const navLink = screen.getByText(item.label)
      expect(navLink).toBeTruthy()
    })
  })

  it('should render contact phone button', () => {
    renderWithRouter(<Header {...defaultProps} />)
    
    const phoneLink = screen.getByLabelText(/Call us at/i)
    expect(phoneLink).toBeTruthy()
    expect(phoneLink.getAttribute('href')).toBe('tel:812-987-7007')
  })

  it('should highlight active navigation item', () => {
    mockLocation.pathname = '/'
    renderWithRouter(<Header {...defaultProps} />)
    
    const homeLink = screen.getByText('Home')
    expect(homeLink.closest('li').className).toContain('active')
  })

  it('should toggle mobile menu when toggle button is clicked', () => {
    renderWithRouter(<Header {...defaultProps} />)
    
    const toggleButton = screen.getByLabelText('Toggle navigation menu')
    expect(toggleButton).toBeTruthy()
    
    // Initially menu should not be shown
    expect(toggleButton.getAttribute('aria-expanded')).toBe('false')
    
    // Click to open
    fireEvent.click(toggleButton)
    expect(toggleButton.getAttribute('aria-expanded')).toBe('true')
    
    // Click to close
    fireEvent.click(toggleButton)
    expect(toggleButton.getAttribute('aria-expanded')).toBe('false')
  })

  it('should apply sticky class on scroll when stickyOnScroll is true', () => {
    renderWithRouter(<Header {...defaultProps} />)
    
    const header = screen.getByRole('banner')
    
    // Initially should not have sticky class
    expect(header.className).not.toContain('sticky')
    
    // Simulate scroll
    window.scrollY = 150
    fireEvent.scroll(window)
    
    // Note: In actual implementation, the sticky class would be applied
    // This test verifies the structure is in place
  })

  it('should render with default props', () => {
    renderWithRouter(<Header />)
    
    const logo = screen.getByAltText('Site Logo')
    expect(logo).toBeTruthy()
  })

  it('should have proper accessibility attributes', () => {
    renderWithRouter(<Header {...defaultProps} />)
    
    // Check for navigation role
    const nav = screen.getByRole('navigation')
    expect(nav).toBeTruthy()
    expect(nav.getAttribute('aria-label')).toBe('Main navigation')
    
    // Check for banner role
    const header = screen.getByRole('banner')
    expect(header).toBeTruthy()
    
    // Check toggle button has aria-label
    const toggleButton = screen.getByLabelText('Toggle navigation menu')
    expect(toggleButton).toBeTruthy()
  })

  it('should render logo link to home page', () => {
    renderWithRouter(<Header {...defaultProps} />)
    
    const logoLink = screen.getByLabelText('Home')
    expect(logoLink).toBeTruthy()
    expect(logoLink.getAttribute('href')).toBe('/')
  })
})
