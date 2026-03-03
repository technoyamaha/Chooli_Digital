import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen, waitFor } from '@testing-library/react'
import { BrowserRouter } from 'react-router-dom'
import ServicesCircle from '../ServicesCircle'

// Mock ServiceCard component
vi.mock('../ServiceCard', () => ({
  default: ({ service, isActive, stepNumber }) => (
    <div data-testid={`service-card-${service.id}`}>
      <h3>{service.title}</h3>
      <p>{service.description}</p>
      <span data-testid="active-status">{isActive ? 'active' : 'inactive'}</span>
      <span data-testid="step-number">{stepNumber}</span>
    </div>
  )
}))

const mockServices = [
  {
    id: 1,
    title: 'SEO Services',
    description: 'Search engine optimization',
    icon: '<svg></svg>',
    tags: ['SEO', 'Marketing'],
    slug: 'seo-services'
  },
  {
    id: 2,
    title: 'PPC Advertising',
    description: 'Pay-per-click campaigns',
    icon: '<svg></svg>',
    tags: ['PPC', 'Ads'],
    slug: 'ppc-advertising'
  },
  {
    id: 3,
    title: 'Web Development',
    description: 'Custom website development',
    icon: '<svg></svg>',
    tags: ['Web', 'Development'],
    slug: 'web-development'
  }
]

describe('ServicesCircle', () => {
  beforeEach(() => {
    // Clear any existing GSAP instances
    delete window.gsap
    delete window.ScrollTrigger
  })

  it('renders static fallback when GSAP fails to load', () => {
    render(
      <BrowserRouter>
        <ServicesCircle services={mockServices} />
      </BrowserRouter>
    )

    // Should render all service cards
    expect(screen.getByText('SEO Services')).toBeInTheDocument()
    expect(screen.getByText('PPC Advertising')).toBeInTheDocument()
    expect(screen.getByText('Web Development')).toBeInTheDocument()
  })

  it('renders all service cards with correct data', () => {
    render(
      <BrowserRouter>
        <ServicesCircle services={mockServices} />
      </BrowserRouter>
    )

    mockServices.forEach((service, index) => {
      const card = screen.getByTestId(`service-card-${service.id}`)
      expect(card).toBeInTheDocument()
      expect(screen.getByText(service.title)).toBeInTheDocument()
      expect(screen.getByText(service.description)).toBeInTheDocument()
    })
  })

  it('passes correct step numbers to service cards', () => {
    render(
      <BrowserRouter>
        <ServicesCircle services={mockServices} />
      </BrowserRouter>
    )

    const stepNumbers = screen.getAllByTestId('step-number')
    expect(stepNumbers).toHaveLength(mockServices.length)
    stepNumbers.forEach((element, index) => {
      expect(element.textContent).toBe(String(index + 1))
    })
  })

  it('handles empty services array gracefully', () => {
    const { container } = render(
      <BrowserRouter>
        <ServicesCircle services={[]} />
      </BrowserRouter>
    )

    // Should render the section but with no service cards
    expect(container.querySelector('section')).toBeInTheDocument()
  })

  it('attempts to load GSAP from public directory', async () => {
    const appendChildSpy = vi.spyOn(document.head, 'appendChild')

    render(
      <BrowserRouter>
        <ServicesCircle services={mockServices} />
      </BrowserRouter>
    )

    await waitFor(() => {
      // Check that script tags were created for GSAP
      const calls = appendChildSpy.mock.calls
      const scriptElements = calls.map(call => call[0]).filter(el => el.tagName === 'SCRIPT')
      
      const gsapScript = scriptElements.find(el => el.src.includes('gsap.min.js'))
      const scrollTriggerScript = scriptElements.find(el => el.src.includes('ScrollTrigger.min.js'))
      
      expect(gsapScript).toBeDefined()
      expect(scrollTriggerScript).toBeDefined()
    })

    appendChildSpy.mockRestore()
  })

  it('renders with GSAP loaded', async () => {
    // Mock GSAP being available
    window.gsap = {
      registerPlugin: vi.fn(),
      to: vi.fn(),
      fromTo: vi.fn()
    }
    window.ScrollTrigger = {
      create: vi.fn(() => ({ kill: vi.fn() }))
    }

    render(
      <BrowserRouter>
        <ServicesCircle services={mockServices} />
      </BrowserRouter>
    )

    await waitFor(() => {
      // Should render the animated version with circle elements
      expect(screen.getByText('SEO Services')).toBeInTheDocument()
    })
  })
})
