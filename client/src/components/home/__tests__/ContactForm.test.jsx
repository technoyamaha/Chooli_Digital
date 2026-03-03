import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import ContactForm from '../ContactForm'

describe('ContactForm', () => {
  const mockOnSubmit = vi.fn()
  const defaultProps = {
    title: 'Contact Us',
    description: ['Get in touch with us', 'We are here to help'],
    phone: '812-987-7007',
    onSubmit: mockOnSubmit
  }

  beforeEach(() => {
    mockOnSubmit.mockClear()
  })

  it('renders form title and description', () => {
    render(<ContactForm {...defaultProps} />)
    
    expect(screen.getByText('Contact Us')).toBeInTheDocument()
    expect(screen.getByText('Get in touch with us')).toBeInTheDocument()
    expect(screen.getByText('We are here to help')).toBeInTheDocument()
  })

  it('renders phone contact information', () => {
    render(<ContactForm {...defaultProps} />)
    
    const phoneLink = screen.getByRole('link', { name: /812-987-7007/i })
    expect(phoneLink).toBeInTheDocument()
    expect(phoneLink).toHaveAttribute('href', 'tel:812-987-7007')
  })

  it('renders all form fields with icons', () => {
    render(<ContactForm {...defaultProps} />)
    
    expect(screen.getByPlaceholderText('Name')).toBeInTheDocument()
    expect(screen.getByPlaceholderText('Email address')).toBeInTheDocument()
    expect(screen.getByPlaceholderText('How can we help you?')).toBeInTheDocument()
    
    // Check for icons
    const icons = screen.getAllByRole('img')
    expect(icons.length).toBeGreaterThanOrEqual(3)
  })

  it('displays validation error for empty name field', async () => {
    render(<ContactForm {...defaultProps} />)
    
    const submitButton = screen.getByRole('button', { name: /send/i })
    fireEvent.click(submitButton)
    
    await waitFor(() => {
      expect(screen.getByText('Name is required')).toBeInTheDocument()
    })
    
    expect(mockOnSubmit).not.toHaveBeenCalled()
  })

  it('displays validation error for empty email field', async () => {
    render(<ContactForm {...defaultProps} />)
    
    const submitButton = screen.getByRole('button', { name: /send/i })
    fireEvent.click(submitButton)
    
    await waitFor(() => {
      expect(screen.getByText('Email is required')).toBeInTheDocument()
    })
    
    expect(mockOnSubmit).not.toHaveBeenCalled()
  })

  it('displays validation error for invalid email format', async () => {
    render(<ContactForm {...defaultProps} />)
    
    const nameInput = screen.getByPlaceholderText('Name')
    const emailInput = screen.getByPlaceholderText('Email address')
    const messageInput = screen.getByPlaceholderText('How can we help you?')
    
    // Fill in name and message with valid data, but email with invalid format
    fireEvent.change(nameInput, { target: { value: 'John Doe' } })
    fireEvent.change(emailInput, { target: { value: 'invalid-email' } })
    fireEvent.change(messageInput, { target: { value: 'Test message' } })
    
    const submitButton = screen.getByRole('button', { name: /send/i })
    fireEvent.click(submitButton)
    
    await waitFor(() => {
      expect(screen.getByText('Please enter a valid email address')).toBeInTheDocument()
    })
    
    expect(mockOnSubmit).not.toHaveBeenCalled()
  })

  it('displays validation error for empty message field', async () => {
    render(<ContactForm {...defaultProps} />)
    
    const submitButton = screen.getByRole('button', { name: /send/i })
    fireEvent.click(submitButton)
    
    await waitFor(() => {
      expect(screen.getByText('Message is required')).toBeInTheDocument()
    })
    
    expect(mockOnSubmit).not.toHaveBeenCalled()
  })

  it('submits form with valid data', async () => {
    mockOnSubmit.mockResolvedValue({})
    
    render(<ContactForm {...defaultProps} />)
    
    const nameInput = screen.getByPlaceholderText('Name')
    const emailInput = screen.getByPlaceholderText('Email address')
    const messageInput = screen.getByPlaceholderText('How can we help you?')
    
    fireEvent.change(nameInput, { target: { value: 'John Doe' } })
    fireEvent.change(emailInput, { target: { value: 'john@example.com' } })
    fireEvent.change(messageInput, { target: { value: 'Test message' } })
    
    const submitButton = screen.getByRole('button', { name: /send/i })
    fireEvent.click(submitButton)
    
    await waitFor(() => {
      expect(mockOnSubmit).toHaveBeenCalledWith({
        name: 'John Doe',
        email: 'john@example.com',
        message: 'Test message'
      })
    })
  })

  it('displays success message and clears form after successful submission', async () => {
    mockOnSubmit.mockResolvedValue({})
    
    render(<ContactForm {...defaultProps} />)
    
    const nameInput = screen.getByPlaceholderText('Name')
    const emailInput = screen.getByPlaceholderText('Email address')
    const messageInput = screen.getByPlaceholderText('How can we help you?')
    
    fireEvent.change(nameInput, { target: { value: 'John Doe' } })
    fireEvent.change(emailInput, { target: { value: 'john@example.com' } })
    fireEvent.change(messageInput, { target: { value: 'Test message' } })
    
    const submitButton = screen.getByRole('button', { name: /send/i })
    fireEvent.click(submitButton)
    
    await waitFor(() => {
      expect(screen.getByText(/Thank you for your message/i)).toBeInTheDocument()
    })
    
    // Form should be cleared
    expect(nameInput.value).toBe('')
    expect(emailInput.value).toBe('')
    expect(messageInput.value).toBe('')
  })

  it('displays error message and maintains form data on submission failure', async () => {
    mockOnSubmit.mockRejectedValue(new Error('Network error'))
    
    render(<ContactForm {...defaultProps} />)
    
    const nameInput = screen.getByPlaceholderText('Name')
    const emailInput = screen.getByPlaceholderText('Email address')
    const messageInput = screen.getByPlaceholderText('How can we help you?')
    
    fireEvent.change(nameInput, { target: { value: 'John Doe' } })
    fireEvent.change(emailInput, { target: { value: 'john@example.com' } })
    fireEvent.change(messageInput, { target: { value: 'Test message' } })
    
    const submitButton = screen.getByRole('button', { name: /send/i })
    fireEvent.click(submitButton)
    
    await waitFor(() => {
      expect(screen.getByText(/Network error/i)).toBeInTheDocument()
    })
    
    // Form data should be maintained
    expect(nameInput.value).toBe('John Doe')
    expect(emailInput.value).toBe('john@example.com')
    expect(messageInput.value).toBe('Test message')
  })

  it('clears field error when user starts typing', async () => {
    render(<ContactForm {...defaultProps} />)
    
    const submitButton = screen.getByRole('button', { name: /send/i })
    fireEvent.click(submitButton)
    
    await waitFor(() => {
      expect(screen.getByText('Name is required')).toBeInTheDocument()
    })
    
    const nameInput = screen.getByPlaceholderText('Name')
    fireEvent.change(nameInput, { target: { value: 'J' } })
    
    await waitFor(() => {
      expect(screen.queryByText('Name is required')).not.toBeInTheDocument()
    })
  })

  it('disables submit button while submitting', async () => {
    mockOnSubmit.mockImplementation(() => new Promise(resolve => setTimeout(resolve, 100)))
    
    render(<ContactForm {...defaultProps} />)
    
    const nameInput = screen.getByPlaceholderText('Name')
    const emailInput = screen.getByPlaceholderText('Email address')
    const messageInput = screen.getByPlaceholderText('How can we help you?')
    
    fireEvent.change(nameInput, { target: { value: 'John Doe' } })
    fireEvent.change(emailInput, { target: { value: 'john@example.com' } })
    fireEvent.change(messageInput, { target: { value: 'Test message' } })
    
    const submitButton = screen.getByRole('button', { name: /send/i })
    fireEvent.click(submitButton)
    
    expect(submitButton).toBeDisabled()
    expect(screen.getByText('Sending...')).toBeInTheDocument()
    
    await waitFor(() => {
      expect(submitButton).not.toBeDisabled()
    })
  })

  it('renders without phone number', () => {
    const propsWithoutPhone = {
      ...defaultProps,
      phone: null
    }
    
    render(<ContactForm {...propsWithoutPhone} />)
    
    expect(screen.queryByRole('link')).not.toBeInTheDocument()
  })

  it('has proper ARIA labels for accessibility', () => {
    render(<ContactForm {...defaultProps} />)
    
    const nameInput = screen.getByPlaceholderText('Name')
    const emailInput = screen.getByPlaceholderText('Email address')
    const messageInput = screen.getByPlaceholderText('How can we help you?')
    
    expect(nameInput).toHaveAttribute('aria-label', 'Name')
    expect(emailInput).toHaveAttribute('aria-label', 'Email address')
    expect(messageInput).toHaveAttribute('aria-label', 'Message')
  })
})
