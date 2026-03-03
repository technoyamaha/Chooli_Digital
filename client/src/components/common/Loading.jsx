import React from 'react'
import styles from './Loading.module.css'

const Loading = ({ size = 'medium', text = '', className = '' }) => {
  return (
    <div className={`${styles.loadingContainer} ${className}`.trim()}>
      <div className={`${styles.spinner} ${styles[size]}`.trim()}></div>
      {text && <p className={styles.text}>{text}</p>}
    </div>
  )
}

export default Loading
