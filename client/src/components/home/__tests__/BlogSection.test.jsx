import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import { BrowserRouter } from 'react-router-dom'
import BlogSection from '../BlogSection'

const mockNavigate = vi.fn()
vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual('react-router-dom')
  return {
    ...actual,
    useNavigate: () => mockNavigate
  }
})

const mockPosts = [
  {
    id: 1,
    title: 'First Blog Post',
    featuredImage: '/images/post1.jpg',
    slug: 'first-blog-post',
    createdAt: '2024-01-15T10:00:00Z',
    readTime: '5 Minutes'
  },
  {
    id: 2,
    title: 'Second Blog Post',
    featuredImage: '/images/post2.jpg',
    slug: 'second-blog-post',
    createdAt: '2024-01-16T10:00:00Z',
    readTime: '3 Minutes'
  },
  {
    id: 3,
    title: 'Third Blog Post',
    featuredImage: '/images/post3.jpg',
    slug: 'third-blog-post',
    createdAt: '2024-01-17T10:00:00Z',
    readTime: '7 Minutes'
  }
]

describe('BlogSection', () => {
  const renderComponent = (props = {}) => {
    const defaultProps = {
      title: 'Latest <span class="orange">News & Marketing</span> Tips',
      posts: mockPosts,
      ctaText: 'View all blogs',
      ctaLink: '/blog',
      ...props
    }

    return render(
      <BrowserRouter>
        <BlogSection {...defaultProps} />
      </BrowserRouter>
    )
  }

  it('renders section title', () => {
    renderComponent()
    expect(screen.getByRole('heading', { level: 2 })).toBeInTheDocument()
  })

  it('displays first post as large variant', () => {
    renderComponent()
    expect(screen.getByText('First Blog Post')).toBeInTheDocument()
  })

  it('displays second and third posts as small variants', () => {
    renderComponent()
    expect(screen.getByText('Second Blog Post')).toBeInTheDocument()
    expect(screen.getByText('Third Blog Post')).toBeInTheDocument()
  })

  it('renders View all blogs button', () => {
    renderComponent()
    const button = screen.getByRole('button', { name: /view all blogs/i })
    expect(button).toBeInTheDocument()
  })

  it('navigates to blog listing page when View all blogs is clicked', () => {
    renderComponent()
    const button = screen.getByRole('button', { name: /view all blogs/i })
    fireEvent.click(button)
    expect(mockNavigate).toHaveBeenCalledWith('/blog')
  })

  it('displays empty state when no posts are available', () => {
    renderComponent({ posts: [] })
    expect(screen.getByText(/no blog posts are currently available/i)).toBeInTheDocument()
  })

  it('does not render View all blogs button when no posts', () => {
    renderComponent({ posts: [] })
    expect(screen.queryByRole('button', { name: /view all blogs/i })).not.toBeInTheDocument()
  })

  it('handles external links correctly', () => {
    const originalLocation = window.location.href
    delete window.location
    window.location = { href: '' }

    renderComponent({ ctaLink: 'https://example.com/blog' })
    const button = screen.getByRole('button', { name: /view all blogs/i })
    fireEvent.click(button)
    
    expect(window.location.href).toBe('https://example.com/blog')
    
    window.location.href = originalLocation
  })

  it('renders only first post when only one post is available', () => {
    renderComponent({ posts: [mockPosts[0]] })
    expect(screen.getByText('First Blog Post')).toBeInTheDocument()
    expect(screen.queryByText('Second Blog Post')).not.toBeInTheDocument()
  })

  it('renders first two posts when only two posts are available', () => {
    renderComponent({ posts: mockPosts.slice(0, 2) })
    expect(screen.getByText('First Blog Post')).toBeInTheDocument()
    expect(screen.getByText('Second Blog Post')).toBeInTheDocument()
    expect(screen.queryByText('Third Blog Post')).not.toBeInTheDocument()
  })
})
