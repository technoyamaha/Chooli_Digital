import { useId, useState } from 'react';
import contactService from '../../services/contactService';
import styles from './LandingLeadForm.module.css';

const DEFAULT_CALENDLY_URL = 'https://calendly.com/kie-choolidigitalmarketing/discovery';

function buildCalendlyUrl(baseUrl, { name, email }) {
  try {
    const url = new URL(baseUrl || DEFAULT_CALENDLY_URL);
    if (name) url.searchParams.set('name', name);
    if (email) url.searchParams.set('email', email);
    return url.toString();
  } catch {
    const fallback = baseUrl || DEFAULT_CALENDLY_URL;
    const params = new URLSearchParams();
    if (name) params.set('name', name);
    if (email) params.set('email', email);
    const qs = params.toString();
    return qs ? `${fallback}${fallback.includes('?') ? '&' : '?'}${qs}` : fallback;
  }
}

export default function LandingLeadForm({ section, previewMode = false, compact = false, strategy: strategyMode = false, closing = false, badge = false }) {
  const baseCalendlyUrl = section?.calendlyUrl || DEFAULT_CALENDLY_URL;
  const strategy = strategyMode || closing;
  const id = useId();
  const [pending, setPending] = useState(false);
  const [status, setStatus] = useState(null);
  const [submitted, setSubmitted] = useState(false);
  const [submittedData, setSubmittedData] = useState({ name: '', email: '' });

  const submit = async (event) => {
    event.preventDefault();
    if (previewMode || pending) return;
    const form = event.currentTarget;
    const values = Object.fromEntries(new FormData(form));
    const name = values.name?.trim() || '';
    const email = values.email?.trim() || '';

    if (!name || (!compact && !strategy && !values.message?.trim())) {
      setStatus({ error: true, text: 'Please enter your name and business goals.' });
      return;
    }
    setPending(true);
    setStatus(null);
    try {
      const response = await contactService.submitContactForm({
        name,
        email,
        source: 'landing',
        phone: values.phone?.trim() || '',
        businessName: values.business?.trim() || '',
        message: values.message?.trim() || '',
        pageUrl: window.location.href,
      });
      if (!response?.success) throw new Error('Your enquiry could not be sent. Please try again.');
      setSubmittedData({ name, email });
      setSubmitted(true);
    } catch {
      setStatus({ error: true, text: 'Your enquiry could not be sent. Please try again or contact our team directly.' });
    } finally {
      setPending(false);
    }
  };

  const dynamicCalendlyUrl = buildCalendlyUrl(baseCalendlyUrl, submittedData);

  if (submitted) {
    return (
      <div className={compact ? styles.compactConfirmation : `${styles.form} ${strategy ? styles.strategyForm : ''} ${closing ? styles.closingForm : ''}`} role="status" aria-labelledby={`${id}-confirmation-title`}>
        <h2 id={`${id}-confirmation-title`}>Thank you! Your enquiry has been received.</h2>
        <p>Schedule a call with our team by selecting a date and time that works best for you.</p>
        <div className={styles.calendlyFrame}>
          <iframe title="Schedule a discovery call with Chooli Digital" src={dynamicCalendlyUrl} loading="lazy" />
        </div>
        {/* <a className={styles.calendlyLink} href={dynamicCalendlyUrl} target="_blank" rel="noreferrer">Open the booking page</a> */}
      </div>
    );
  }
  const compactFields = [
    ['name', 'Name', 'text', 'name', 'M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2M14 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0'],
    ['phone', 'Phone Number', 'tel', 'tel', 'M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.9a2 2 0 0 1-.5 2.1L8 10a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5c.9.3 1.9.6 2.9.7a2 2 0 0 1 1.7 2Z'],
    ['business', 'Business Name', 'text', 'organization', 'M3 21V3h10v18M13 9h8v12M6 7h4M6 11h4M6 15h4M16 13h2M16 17h2M1 21h22'],
    ['email', 'Email', 'email', 'email', 'M3 5h18v14H3zM3 5l9 8 9-8'],
  ];
  const fields = [
    ['name', 'Your name', 'text', true, 'name'],
    ['email', 'Email address', 'email', true, 'email'],
    ['phone', 'Phone number', 'tel', false, 'tel'],
    ['business', 'Business name', 'text', false, 'organization'],
  ];
  const closingButtonText = section.leadFormSubmitText
    || (section.leadFormButtonText && section.leadFormButtonText !== 'Request My Strategy Call'
      ? section.leadFormButtonText
      : 'Request My Free 30-Minute Call');

  return (
    <form id={section.formAnchor || undefined} className={compact ? styles.compactForm : `${styles.form} ${strategy ? styles.strategyForm : ''} ${closing ? styles.closingForm : ''}`} onSubmit={submit} aria-label={compact ? 'Get started with local marketing' : undefined} aria-labelledby={compact ? undefined : `${id}-title`}>
      {!compact && <>
        {(closing || badge) && (
          <div className={styles.leadBadgeWrapper}>
            <span className={styles.leadBadge}>{section.leadFormBadge || 'Free 30-Minute Strategy Call'}</span>
          </div>
        )}
        <h2 id={`${id}-title`}>{section.leadFormTitle || (closing ? 'Request Your Strategy Call' : 'Tell Us About Your Business')}</h2>
        {closing ? (
          <p className={styles.closingDescription}>
            {section.leadFormDescription || "Let's discuss your business goals and explore the best marketing options for your Louisville business."}
          </p>
        ) : (
          (strategy || section.leadFormDescription) && <p>{strategy ? 'Share a few details and we will follow up to discuss which marketing opportunities fit your business & service area.' : section.leadFormDescription}</p>
        )}
      </>}
      {compact ? <div className={styles.compactFields}>
        {compactFields.map(([name, label, type, autoComplete, path]) => (
          <label key={name} className={styles.compactField} htmlFor={`${id}-${name}`}>
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d={path} /></svg>
            <input id={`${id}-${name}`} name={name} aria-label={label} placeholder={label} type={type} required autoComplete={autoComplete} maxLength={250} />
          </label>
        ))}
        <button type="submit" disabled={pending || previewMode}>
          {pending ? 'Sending…' : section.buttonText || 'Get Started'} <span aria-hidden="true">↗</span>
        </button>
      </div> : <>
        {strategy ? <>
          <div className={styles.strategyFields}>
            {[
              ['name', 'Full Name', 'text', true, 'name', 'Enter your name', 'M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2M14 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0'],
              ['business', 'Business Name', 'text', true, 'organization', 'Enter business name', 'M3 21V3h10v18M13 9h8v12M6 7h4M6 11h4M6 15h4M16 13h2M16 17h2M1 21h22'],
              ['phone', 'Phone', 'tel', true, 'tel', 'Enter phone number', compactFields[1][4]],
              ['email', 'Business Email', 'email', true, 'email', 'Enter email', compactFields[2][4]],
            ].sort((a, b) => closing ? ['name', 'business', 'email', 'phone'].indexOf(a[0]) - ['name', 'business', 'email', 'phone'].indexOf(b[0]) : 0).map(([name, label, type, required, autoComplete, placeholder, path]) => (
              <label key={name} htmlFor={`${id}-${name}`} className={closing ? styles[`${name}Field`] : !required ? styles.fullWidth : undefined}>
                <span className={styles.fieldTitle}>{label}{required ? <span className={styles.required}> *</span> : <span className={styles.optional}> Optional</span>}</span>
                <span className={styles.strategyInput}>
                  <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3"><path d={path} /></svg>
                  <input id={`${id}-${name}`} name={name} type={type} required={required} autoComplete={autoComplete} placeholder={placeholder} maxLength={250} />
                </span>
              </label>
            ))}
          </div>
        </> : <div className={styles.fields}>
          {fields.map(([name, label, type, required, autoComplete]) => (
            <label key={name} htmlFor={`${id}-${name}`}>
              {label}{required && ' *'}
              <input id={`${id}-${name}`} name={name} type={type} required={required} autoComplete={autoComplete} maxLength={250} />
            </label>
          ))}
          <label className={styles.fullWidth} htmlFor={`${id}-message`}>Tell us about your goals *
            <textarea id={`${id}-message`} name="message" required rows={3} maxLength={5000} />
          </label>
        </div>}
        <button type="submit" disabled={pending || previewMode}>
          {pending ? 'Sending…' : (closing ? closingButtonText : (section.leadFormButtonText || 'Request My Strategy Call'))} <span aria-hidden="true">{closing ? '→' : '↗'}</span>
        </button>

      </>}
      {!compact && (strategy || section.leadFormNote) && <small>{strategy ? '' : section.leadFormNote}{section.leadFormPrivacyUrl && <> <a href={section.leadFormPrivacyUrl}>Privacy Policy</a></>}</small>}
      {previewMode && <small>Form submissions are disabled in the editor preview.</small>}
      {status && <p role={status.error ? 'alert' : 'status'}>{status.text}</p>}
    </form>
  );
}
