import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import SEO from '../../components/common/SEO';
import styles from './ThankYou.module.css';

export default function ThankYou() {
  useEffect(() => {
    document.body.classList.add('thank-you-page');
    return () => document.body.classList.remove('thank-you-page');
  }, []);

  return (
    <section className={styles.page} aria-labelledby="thank-you-title">
      <SEO title="Thank You | Chooli Digital" description="Thank you for scheduling a call with Chooli Digital." noindex />
      <div className={styles.card}>
        <span className={styles.check} aria-hidden="true">
          <svg width="36" height="36" viewBox="0 0 24 24" fill="none">
            <path d="m5 12 4 4L19 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
        <h1 id="thank-you-title">Thank you!</h1>
        <p>Your call has been scheduled. We look forward to speaking with you.</p>
        <p>Please check your email for your booking confirmation and meeting details.</p>
        <Link className={`awesome-btn ${styles.link}`} to="/">
          <span className="btn-text">Back to home</span>
          <span className="btn-icon" aria-hidden="true">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <path d="M5 19 19 5M5 5h14v14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
        </Link>
      </div>
    </section>
  );
}
