import { useId, useState } from 'react';
import contactService from '../../services/contactService';
import styles from './LandingLeadForm.module.css';

export default function LandingLeadForm({ section, previewMode = false, compact = false }) {
  const id = useId();
  const [pending, setPending] = useState(false);
  const [status, setStatus] = useState(null);
  const submit = async (event) => {
    event.preventDefault();
    if (previewMode || pending) return;
    const form = event.currentTarget;
    const values = Object.fromEntries(new FormData(form));
    if (!values.name.trim() || (!compact && !values.message.trim())) {
      setStatus({ error: true, text: 'Please enter your name and business goals.' });
      return;
    }
    setPending(true);
    setStatus(null);
    try {
      const response = await contactService.submitContactForm({
        name: values.name.trim(), email: values.email.trim(),
        message: [
          compact ? 'Local marketing enquiry' : values.message.trim(), `Phone: ${values.phone || 'Not supplied'}`,
          `Business: ${values.business || 'Not supplied'}`, `Website: ${values.website || 'Not supplied'}`,
          `Interested in: ${values.service || 'Not specified'}`, `Page: ${window.location.href}`,
        ].join('\n'),
      });
      if (!response?.success) throw new Error('Your enquiry could not be sent. Please try again.');
      setStatus({ text: 'Thank you! Your enquiry has been received. Our team will be in touch.' });
      form.reset();
    } catch {
      setStatus({ error: true, text: 'Your enquiry could not be sent. Please try again or contact our team directly.' });
    } finally {
      setPending(false);
    }
  };
  const compactFields = [
    ['name', 'Name', 'text', 'name', 'M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2M14 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0'],
    ['phone', 'Phone Number', 'tel', 'tel', 'M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.9a2 2 0 0 1-.5 2.1L8 10a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5c.9.3 1.9.6 2.9.7a2 2 0 0 1 1.7 2Z'],
    ['email', 'Email', 'email', 'email', 'M3 5h18v14H3zM3 5l9 8 9-8'],
  ];
  const fields = [
    ['name', 'Your name', 'text', true, 'name'],
    ['email', 'Email address', 'email', true, 'email'],
    ['phone', 'Phone number', 'tel', false, 'tel'],
    ['business', 'Business name', 'text', false, 'organization'],
    ['website', 'Website', 'text', false, 'url'],
  ];
  return (
    <form id={section.formAnchor || undefined} className={compact ? styles.compactForm : styles.form} onSubmit={submit} aria-label={compact ? 'Get started with local marketing' : undefined} aria-labelledby={compact ? undefined : `${id}-title`}>
      {!compact && <>
      <h2 id={`${id}-title`}>{section.leadFormTitle || 'Tell Us About Your Business'}</h2>
      {section.leadFormDescription && <p>{section.leadFormDescription}</p>}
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
      <div className={styles.fields}>
        {fields.map(([name, label, type, required, autoComplete]) => (
          <label key={name} htmlFor={`${id}-${name}`}>
            {label}{required && ' *'}
            <input id={`${id}-${name}`} name={name} type={type} required={required} autoComplete={autoComplete} maxLength={250} />
          </label>
        ))}
        <label htmlFor={`${id}-service`}>Interested in
          <select id={`${id}-service`} name="service" defaultValue="">
            <option value="">Choose a service</option>
            <option>SEO &amp; Local Search</option><option>Google Ads</option><option>Meta Ads</option><option>Landing Pages</option><option>Help me decide</option>
          </select>
        </label>
        <label className={styles.fullWidth} htmlFor={`${id}-message`}>Tell us about your goals *
          <textarea id={`${id}-message`} name="message" required rows={3} maxLength={5000} />
        </label>
      </div>
      <button type="submit" disabled={pending || previewMode}>
        {pending ? 'Sending…' : section.leadFormButtonText || 'Request My Strategy Call'} <span aria-hidden="true">↗</span>
      </button>
      </>}
      {!compact && section.leadFormNote && <small>{section.leadFormNote}</small>}
      {previewMode && <small>Form submissions are disabled in the editor preview.</small>}
      {status && <p role={status.error ? 'alert' : 'status'}>{status.text}</p>}
    </form>
  );
}
