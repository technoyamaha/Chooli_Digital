import React, { useState } from 'react'
import { getAssetPath } from '../../utils/assetPath'
import Button from '../common/Button'
import Alert from '../common/Alert'
import styles from './ContactForm.module.css'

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
    } catch (error) {
      // Error - maintain form data and show error message
      setSubmitStatus('error')
      setSubmitMessage(error.message || 'Failed to send message. Please try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section className={styles.contactSection}>
      <div className={styles.container}>
        <div className={styles.contactInner}>
          <div className={styles.formContentLeft}>
            <h2 className={styles.title}>{title}</h2>
            <div className={styles.descriptionBlock}>
              {description && description.map((paragraph, index) => (
                <p key={index} className={styles.description}>{paragraph}</p>
              ))}
            </div>
            {phone && (
              <div className={styles.callButton}>
                <a href={`tel:${phone}`}>
                  <span className={styles.icon}>
                    <svg width="26" height="26" viewBox="0 0 26 26" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M7.04317 1C7.73382 1 10.4964 7.21583 10.4964 7.90648C10.4964 9.28778 8.42447 10.6691 7.73382 12.0504C7.04317 13.4317 8.42447 14.813 9.80577 16.1943C10.3445 16.733 12.5684 18.9569 13.9497 18.2662C15.331 17.5756 16.7122 15.5036 18.0935 15.5036C18.7842 15.5036 25 18.2662 25 18.9569C25 21.7194 22.9281 23.7914 20.8561 24.482C18.7842 25.1727 17.4029 25.1727 14.6403 24.482C11.8777 23.7914 9.80577 23.1007 6.35252 19.6475C2.89928 16.1943 2.20863 14.1223 1.51799 11.3597C0.827338 8.59713 0.827338 7.21583 1.51799 5.14389C2.20863 3.07194 4.28058 1 7.04317 1Z" stroke="#17376A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      <path d="M15.332 6.58154C16.2437 7.00975 17.0725 7.58989 17.7631 8.29435C18.4399 8.97119 19.0063 9.78615 19.4207 10.6702" stroke="#17376A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      <path d="M16.7109 1.34619C18.6586 1.85727 20.399 2.86562 21.7803 4.24691C23.1478 5.62821 24.1561 7.35483 24.6534 9.28865" stroke="#17376A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </span>
                  {phone}
                </a>
              </div>
            )}
          </div>

          <div className={styles.formMainRight}>
            {submitStatus && (
              <Alert 
                type={submitStatus}
                message={submitMessage}
                onClose={() => setSubmitStatus(null)}
                className={styles.alert}
              />
            )}
            
            <form className={styles.contactForm} onSubmit={handleSubmit}>
              <div className={styles.formGroup}>
                <img src={getAssetPath('/images/chooli/user.svg')} alt="Name icon" className={styles.fieldIcon} />
                <div className={styles.inputWrapper}>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Name"
                    className={errors.name ? styles.inputError : ''}
                    aria-label="Name"
                    aria-invalid={!!errors.name}
                  />
                  {errors.name && <span className={styles.errorMessage}>{errors.name}</span>}
                </div>
              </div>

              <div className={styles.formGroup}>
                <img src={getAssetPath('/images/chooli/email.svg')} alt="Email icon" className={styles.fieldIcon} />
                <div className={styles.inputWrapper}>
                  <input
                    type="text"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Email address"
                    className={errors.email ? styles.inputError : ''}
                    aria-label="Email address"
                    aria-invalid={!!errors.email}
                  />
                  {errors.email && <span className={styles.errorMessage}>{errors.email}</span>}
                </div>
              </div>

              <div className={styles.formGroup}>
                <img src={getAssetPath('/images/chooli/edit.svg')} alt="Message icon" className={styles.fieldIcon} />
                <div className={styles.inputWrapper}>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="How can we help you?"
                    rows="4"
                    className={errors.message ? styles.inputError : ''}
                    aria-label="Message"
                    aria-invalid={!!errors.message}
                  />
                  {errors.message && <span className={styles.errorMessage}>{errors.message}</span>}
                </div>
              </div>

              <div className={styles.formGroupBtn}>
                <Button 
                  type="submit" 
                  variant="primary"
                  disabled={isSubmitting}
                  className={styles.submitButton}
                >
                  <span className={styles.btnText}>{isSubmitting ? 'Sending...' : 'Send'}</span>
                  <span className={styles.btnIcon}>
                    <svg width="13" height="13" viewBox="0 0 13 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M0.74932 11.6217L11.3559 1.0151M11.3559 1.0151L3.13581 0.749937M11.3559 1.0151L11.6211 9.23522" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </span>
                </Button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}

export default ContactForm
