import { useEffect, useId, useRef, useState } from 'react';
import formService from '../../services/formService';
import { layoutFormFields } from '../../utils/formLayout';
import styles from './DynamicForm.module.css';

const rules = {
  letters: /^[\p{L}\s'-]+$/u,
  alphanumeric: /^[\p{L}\p{N}\s_-]+$/u,
  url: /^https?:\/\/[^\s]+$/i,
};

export default function DynamicForm({ formId, definition, previewMode = false }) {
  const id = useId();
  const [loaded, setLoaded] = useState(null);
  const [loadError, setLoadError] = useState('');
  const [errors, setErrors] = useState({});
  const [pending, setPending] = useState(false);
  const [status, setStatus] = useState(null);
  const busy = useRef(false);
  const form = definition || loaded;

  useEffect(() => {
    let cancelled = false;
    setLoaded(null);
    setLoadError('');
    setErrors({});
    setStatus(null);
    if (!definition && formId) {
      const request = previewMode ? formService.get(formId).then(({ form: saved }) => ({
        form: { id: saved.id, name: saved.name, ...saved.config },
      })) : formService.getPublic(formId);
      request.then(({ form: result }) => { if (!cancelled) setLoaded(result); })
        .catch(() => { if (!cancelled) setLoadError('This form is currently unavailable.'); });
    }
    return () => { cancelled = true; };
  }, [formId, definition, previewMode]);

  const submit = async (event) => {
    event.preventDefault();
    if (previewMode || busy.current) return;
    const data = new FormData(event.currentTarget);
    const nextErrors = {};
    for (const field of form.fields) {
      const value = data.get(field.id);
      const text = typeof value === 'string' ? value.trim() : '';
      if (field.required && (field.type === 'file' ? !value?.size : field.type === 'checkbox' ? !data.getAll(field.id).length : !text)) {
        nextErrors[field.id] = `${field.label} is required.`;
      } else if (field.type === 'file' && value?.size) {
        const extension = `.${value.name.split('.').pop().toLowerCase()}`;
        if (value.size > field.maxFileSizeMB * 1024 * 1024 || !field.accept.includes(extension)) {
          nextErrors[field.id] = 'Choose an allowed file within the size limit.';
        }
      } else if (text && ((field.minLength && text.length < field.minLength)
          || (field.maxLength && text.length > field.maxLength))) {
        nextErrors[field.id] = `Use ${field.minLength || 0}–${field.maxLength} characters.`;
      } else if (text && field.type === 'phone' && !/^\+?[0-9() .-]{7,30}$/.test(text)) {
        nextErrors[field.id] = 'Enter a valid phone number.';
      } else if (text && field.validation && !rules[field.validation].test(text)) {
        nextErrors[field.id] = `Use a valid ${field.validation} value.`;
      }
      if (field.type === 'file' && !value?.size) data.delete(field.id);
    }
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) {
      setStatus({ error: true, text: 'Please check the highlighted fields.' });
      return;
    }
    busy.current = true;
    setPending(true);
    setStatus(null);
    try {
      const result = await formService.submit(form.id, data);
      setStatus({ error: false, text: result.message });
    } catch (error) {
      setErrors(error.response?.data?.errors || {});
      setStatus({ error: true, text: error.response?.data?.message || 'Your enquiry could not be sent. Please try again.' });
    } finally {
      busy.current = false;
      setPending(false);
    }
  };

  if (!formId && !definition) return previewMode ? <p>Select a form in the section settings.</p> : null;
  if (loadError) return <p role="status">{loadError}</p>;
  if (!form) return <p role="status">Loading form…</p>;
  if (status && !status.error) return <div className={styles.success} role="status">{status.text}</div>;

  return (
    <form className={styles.form} onSubmit={submit} aria-label={form.title || form.name}
      aria-describedby={form.description ? `${id}-description` : undefined}>
      {(form.title || form.description) && <div className={styles.intro}>
        {form.title && <h2 className={styles.title}>{form.title}</h2>}
        {form.description && <p id={`${id}-description`} className={styles.description}>{form.description}</p>}
      </div>}
      <fieldset disabled={pending} className={styles.fields}>
        <div className={styles.fieldGrid}>
        {layoutFormFields(form.fields).map(({ field, row, column, span }) => {
          const fieldId = `${id}-${field.id}`;
          const errorId = `${fieldId}-error`;
          const common = {
            id: fieldId, name: field.id, required: field.required,
            placeholder: field.placeholder || '',
            'aria-invalid': Boolean(errors[field.id]),
            'aria-describedby': errors[field.id] ? errorId : undefined,
          };
          const title = <>{field.label}{field.required && <span aria-hidden="true"> *</span>}</>;
          let input;
          if (field.type === 'checkbox' || field.type === 'radio') {
            input = <fieldset className={styles.choices} aria-describedby={common['aria-describedby']} aria-invalid={common['aria-invalid']}>
              <legend>{title}</legend>
              {field.options.map((option, index) => <label key={option} className={styles.choice}>
                <input type={field.type} name={field.id} value={option}
                  required={field.type === 'radio' && field.required} id={`${fieldId}-${index}`} />{option}
              </label>)}
            </fieldset>;
          } else {
            let control;
            if (field.type === 'textarea') control = <textarea {...common} rows={4} minLength={field.minLength} maxLength={field.maxLength} />;
            else if (field.type === 'dropdown') control = <select {...common} defaultValue="">
              <option value="" disabled>{field.placeholder || 'Select an option'}</option>
              {field.options.map((option) => <option key={option} value={option}>{option}</option>)}
            </select>;
            else if (field.type === 'file') control = <>
              <input {...common} type="file" accept={field.accept.join(',')} />
              <small>{field.accept.join(', ')} · Maximum {field.maxFileSizeMB} MB</small>
            </>;
            else control = <input {...common} type={field.type === 'phone' ? 'tel' : field.type} minLength={field.minLength} maxLength={field.maxLength} />;
            input = <><label htmlFor={fieldId}>{title}</label>{control}</>;
          }
          return <div className={styles.field} key={field.id} style={{ gridColumn: `${column} / span ${span}`, gridRow: row }}>{input}
            {errors[field.id] && <small id={errorId} className={styles.error}>{errors[field.id]}</small>}
          </div>;
        })}
        <div className={styles.trap} aria-hidden="true">
          <label htmlFor={`${id}-website`}>Leave this blank</label>
          <input id={`${id}-website`} name="website" tabIndex={-1} autoComplete="off" />
        </div>
        <button type="submit" disabled={previewMode || pending}>{pending ? 'Sending…' : form.submitText}</button>
        </div>
      </fieldset>
      {previewMode && <small>Preview — submissions are disabled.</small>}
      {status?.error && <p className={styles.error} role="alert">{status.text}</p>}
    </form>
  );
}
