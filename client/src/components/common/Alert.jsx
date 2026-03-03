import React, { useEffect } from 'react'
import styles from './Alert.module.css'

const Alert = ({ 
  type = 'info',
  message,
  onClose,
  autoClose = false,
  duration = 3000,
  className = ''
}) => {
  useEffect(() => {
    if (autoClose && onClose) {
      const timer = setTimeout(() => {
        onClose()
      }, duration)
      
      return () => clearTimeout(timer)
    }
  }, [autoClose, duration, onClose])
  
  const icons = {
    success: '✓',
    error: '✕',
    warning: '⚠',
    info: 'ℹ'
  }
  
  return (
    <div className={`${styles.alert} ${styles[type]} ${className}`.trim()}>
      <span className={styles.icon}>{icons[type]}</span>
      <span className={styles.message}>{message}</span>
      {onClose && (
        <button 
          className={styles.closeButton}
          onClick={onClose}
          aria-label="Close alert"
        >
          ×
        </button>
      )}
    </div>
  )
}

export default Alert
