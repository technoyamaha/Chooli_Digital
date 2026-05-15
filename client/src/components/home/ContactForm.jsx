import { useState } from 'react'
import Alert from '../common/Alert'
import { getAssetPath } from '../../utils/assetPath'

const ContactForm = ({ title, description, phone, onSubmit }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  })

  const [errors, setErrors] = useState({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState(null) // 'success' or 'error'
  const [submitMessage, setSubmitMessage] = useState('')

  const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    return emailRegex.test(email)
  }

  const validateForm = () => {
    const newErrors = {}

    // Validate name
    if (!formData.name.trim()) {
      newErrors.name = 'Name is required'
    }

    // Validate email
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required'
    } else if (!validateEmail(formData.email)) {
      newErrors.email = 'Please enter a valid email address'
    }

    // Validate message
    if (!formData.message.trim()) {
      newErrors.message = 'Message is required'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))

    // Clear error for this field when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }))
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    // Clear previous status
    setSubmitStatus(null)
    setSubmitMessage('')

    // Validate form
    if (!validateForm()) {
      return
    }

    setIsSubmitting(true)

    try {
      await onSubmit(formData)

      // Success - clear form and show success message
      setFormData({
        name: '',
        email: '',
        message: ''
      })
      setSubmitStatus('success')
      setSubmitMessage('Thank you for your message! We will get back to you soon.')
      setTimeout(() => setSubmitStatus(null), 4000)
    } catch (error) {
      // Error - maintain form data and show error message
      setSubmitStatus('error')
      setSubmitMessage(error.message || 'Failed to send message. Please try again.')
      setTimeout(() => setSubmitStatus(null), 4000)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section className="cal-to-action-blk define_float">
      <div className="container">
        <div className="cal-to-action-blk-inner">
          <div className="form-content-left">
            <div className="sub-h2" dangerouslySetInnerHTML={{ __html: title }} />
            <div className="disp-blk disc">
              {typeof description === 'string' ? (
                // If description is HTML string from API
                <div dangerouslySetInnerHTML={{ __html: description }} />
              ) : (
                // If description is array of strings
                description && description.map((paragraph, index) => (
                  <p key={index} className="disc">{paragraph}</p>
                ))
              )}
            </div>
            {phone && (
              <div className="call-btn">
                <a href={`tel:${phone}`}>
                  <span className="icon">
                    <svg width="26" height="26" viewBox="0 0 26 26" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M7.04317 1C7.73382 1 10.4964 7.21583 10.4964 7.90648C10.4964 9.28778 8.42447 10.6691 7.73382 12.0504C7.04317 13.4317 8.42447 14.813 9.80577 16.1943C10.3445 16.733 12.5684 18.9569 13.9497 18.2662C15.331 17.5756 16.7122 15.5036 18.0935 15.5036C18.7842 15.5036 25 18.2662 25 18.9569C25 21.7194 22.9281 23.7914 20.8561 24.482C18.7842 25.1727 17.4029 25.1727 14.6403 24.482C11.8777 23.7914 9.80577 23.1007 6.35252 19.6475C2.89928 16.1943 2.20863 14.1223 1.51799 11.3597C0.827338 8.59713 0.827338 7.21583 1.51799 5.14389C2.20863 3.07194 4.28058 1 7.04317 1Z" stroke="#17376A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      <path d="M15.332 6.58154C16.2437 7.00975 17.0725 7.58989 17.7631 8.29435C18.4399 8.97119 19.0063 9.78615 19.4207 10.6702" stroke="#17376A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      <path d="M16.7109 1.34619C18.6586 1.85727 20.399 2.86562 21.7803 4.24691C23.1478 5.62821 24.1561 7.35483 24.6534 9.28865" stroke="#17376A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </span>
                  {phone}
                </a>
                <a href="`tel:${email}`" aria-label="Email us at support@choolidigitalmarketing.com"><span class="icon" aria-hidden="true"><svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M5.50077 8.5L3.67379 9.71949C2.36281 10.5925 1.70731 11.029 1.35182 11.695C0.996323 12.3625 0.999323 13.1454 1.00532 14.7099C1.01132 16.5969 1.02932 18.5169 1.07732 20.4609C1.19282 25.0733 1.24982 27.3788 2.9463 29.0738C4.64128 30.7687 6.97826 30.8287 11.6522 30.9457C14.5512 31.0182 17.4516 31.0182 20.3506 30.9457C25.0246 30.8287 27.3615 30.7702 29.0565 29.0738C30.7515 27.3788 30.81 25.0733 30.9255 20.4609C30.9735 18.5169 30.9915 16.5969 30.9975 14.7114C31.002 13.1454 31.005 12.3625 30.6495 11.6965C30.2955 11.029 29.64 10.5925 28.329 9.71949L26.5005 8.5" stroke="#17376A" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path><path d="M1 13L11.3694 19.2219C13.6254 20.5749 14.7533 21.2499 15.9998 21.2499C17.2463 21.2499 18.3743 20.5749 20.6303 19.2204L30.9997 13" stroke="#17376A" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path><path d="M5.5 15.9998V6.99993C5.5 4.17096 5.5 2.75798 6.37899 1.87899C7.25798 1 8.67096 1 11.4999 1H20.4998C23.3288 1 24.7418 1 25.6208 1.87899C26.4998 2.75798 26.4998 4.17096 26.4998 6.99993V15.9998M12.9999 12.9999H18.9998M12.9999 6.99993H18.9998" stroke="#17376A" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path></svg></span>support@choolidigitalmarketing.com</a>
              </div>
            )}
          </div>

          <div className="form-main-ryt">
            <form className="contact-from-main" onSubmit={handleSubmit}>
              <div className="form-group">
                <img src={getAssetPath('/images/user.svg')} alt="icon" />
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Name"
                  aria-label="Name"
                  aria-invalid={!!errors.name}
                  required 
                />
                {errors.name && <span className="error-message">{errors.name}</span>}
              </div>

              <div className="form-group">
                <img src={getAssetPath('/images/email.svg')} alt="icon" />
                <input
                  type="text"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Email address"
                  aria-label="Email address"
                  aria-invalid={!!errors.email}
                  required
                />
                {errors.email && <span className="error-message">{errors.email}</span>}
              </div>

              <div className="form-group">
                <img src={getAssetPath('/images/edit.svg')} alt="icon" />
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="How can we help you?"
                  aria-label="Message"
                  aria-invalid={!!errors.message}
                  required
                />
                {errors.message && <span className="error-message">{errors.message}</span>}
              </div>

              {submitStatus && (
                <div style={{
                  padding: '10px 14px',
                  borderRadius: '6px',
                  marginBottom: '12px',
                  fontSize: '14px',
                  fontWeight: '500',
                  background: submitStatus === 'success' ? '#ecfdf5' : '#fef2f2',
                  color: submitStatus === 'success' ? '#065f46' : '#7f1d1d',
                  borderLeft: `4px solid ${submitStatus === 'success' ? '#22c55e' : '#ef4444'}`
                }}>
                  {submitMessage}
                </div>
              )}

              <div className="form-group-btn">
                <button
                  type="submit"
                  className="awesome-btn"
                  disabled={isSubmitting}
                >
                  <span className="btn-text">{isSubmitting ? 'Sending...' : 'Send'}</span>
                  <span className="btn-icon">
                    <svg width="13" height="13" viewBox="0 0 13 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M0.74932 11.6217L11.3559 1.0151M11.3559 1.0151L3.13581 0.749937M11.3559 1.0151L11.6211 9.23522" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}

export default ContactForm
