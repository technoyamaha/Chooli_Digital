import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import { BrowserRouter } from 'react-router-dom'
import BlogCard from '../BlogCard'

const mockNavigate = vi.fn()

vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual('react-router-dom')
  return {
    ...actual,
    useNavigate: () => mockNavigate
  }
})

const mockPost = {
  id: 1,
  title: 'Test Blog Post',
  featuredImage: '/images/test-image.jpg',
  slug: 'test-blog-post',
  createdAt: '2024-01-15T10:30:00Z',
  readTime: '5 Minutes'
}

describe('BlogCard', () => {
  beforeEach(() => {
    mockNavigate.mockClear()
  })

  it('renders post title', () => {
    render(
      <BrowserRouter>
        <BlogCard post={mockPost} variant="large" />
      </BrowserRouter>
    )
    
    expect(screen.getByText('Test Blog Post')).toBeInTheDocument()
  })

  it('renders post featured image with lazy loading', () => {
    render(
      <BrowserRouter>
        <BlogCard post={mockPost} variant="large" />
      </BrowserRouter>
    )
    
    const image = screen.getByAltText('Test Blog Post')
    expect(image).toBeInTheDocument()
    expect(image).toHaveAttribute('src', '/images/test-image.jpg')
    expect(image).toHaveAttribute('loading', 'lazy')
  })

  it('renders read time indicator', () => {
    render(
      <BrowserRouter>
        <BlogCard post={mockPost} variant="large" />
      </BrowserRouter>
    )
    
    expect(screen.getByText('Read Time')).toBeInTheDocument()
    expect(screen.getByText('5 Minutes')).toBeInTheDocument()
  })

  it('renders formatted date', () => {
    render(
      <BrowserRouter>
        <BlogCard post={mockPost} variant="large" />
      </BrowserRouter>
    )
    
    // Date should be formatted as "January 15, 2024 10:30 AM" or similar
    const dateElement = screen.getByText(/January 15, 2024/i)
    expect(dateElement).toBeInTheDocument()
  })

  it('renders "Read more" link', () => {
    render(
      <BrowserRouter>
        <BlogCard post={mockPost} variant="large" />
      </BrowserRouter>
    )
    
    const readMoreLink = screen.getByText('Read more')
    expect(readMoreLink).toBeInTheDocument()
  })

  it('navigates to post page when "Read more" is clicked', () => {
    render(
      <BrowserRouter>
        <BlogCard post={mockPost} variant="large" />
      </BrowserRouter>
    )
    
    const readMoreLink = screen.getByText('Read more')
    fireEvent.click(readMoreLink)
    
    expect(mockNavigate).toHaveBeenCalledWith('/blog/test-blog-post')
  })

  it('applies large variant styling by default', () => {
    const { container } = render(
      <BrowserRouter>
        <BlogCard post={mockPost} />
      </BrowserRouter>
    )
    
    const newsItem = container.firstChild
    expect(newsItem.className).toContain('large')
  })

  it('applies small variant styling when specified', () => {
    const { container } = render(
      <BrowserRouter>
        <BlogCard post={mockPost} variant="small" />
      </BrowserRouter>
    )
    
    const newsItem = container.firstChild
    expect(newsItem.className).toContain('small')
  })

  it('includes aria-label for accessibility', () => {
    render(
      <BrowserRouter>
        <BlogCard post={mockPost} variant="large" />
      </BrowserRouter>
    )
    
    const readMoreLink = screen.getByLabelText('Read more about Test Blog Post')
    expect(readMoreLink).toBeInTheDocument()
  })
})
