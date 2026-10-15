import { useId, useState } from 'react';
import contactService from '../../services/contactService';
import styles from './LandingLeadForm.module.css';

export default function LandingLeadForm({ section, previewMode = false }) {
  const id = useId();
  const [pending, setPending] = useState(false);
  const [status, setStatus] = useState(null);
  const submit = async (event) => {
    event.preventDefault();
    if (previewMode || pending) return;
    const form = event.currentTarget;
    const values = Object.fromEntries(new FormData(form));
    if (!values.name.trim() || !values.message.trim()) {
      setStatus({ error: true, text: 'Please enter your name and business goals.' });
      return;
    }
    setPending(true);
    setStatus(null);
    try {
      const response = await contactService.submitContactForm({
        name: values.name.trim(), email: values.email.trim(),
        message: [
          values.message.trim(), `Phone: ${values.phone || 'Not supplied'}`,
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
  const fields = [
    ['name', 'Your name', 'text', true, 'name'],
    ['email', 'Email address', 'email', true, 'email'],
    ['phone', 'Phone number', 'tel', false, 'tel'],
    ['business', 'Business name', 'text', false, 'organization'],
    ['website', 'Website', 'text', false, 'url'],
  ];
  return (
    <form id={section.formAnchor || undefined} className={styles.form} onSubmit={submit} aria-labelledby={`${id}-title`}>
      <h2 id={`${id}-title`}>{section.leadFormTitle || 'Tell Us About Your Business'}</h2>
      {section.leadFormDescription && <p>{section.leadFormDescription}</p>}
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
      {section.leadFormNote && <small>{section.leadFormNote}</small>}
      {previewMode && <small>Form submissions are disabled in the editor preview.</small>}
      {status && <p role={status.error ? 'alert' : 'status'}>{status.text}</p>}
    </form>
  );
}
