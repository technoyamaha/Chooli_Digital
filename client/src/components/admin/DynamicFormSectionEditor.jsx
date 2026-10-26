import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import formService from '../../services/formService';
import GrapesJSEditor from './GrapesJSEditor';
import styles from '../../pages/admin/FlexiblePageBuilder.module.css';

export default function DynamicFormSectionEditor({ section, onUpdate, editContent = false }) {
  const [forms, setForms] = useState([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);
  const load = () => {
    setLoading(true); setError('');
    formService.list().then((data) => setForms(data.forms))
      .catch((err) => setError(err.message)).finally(() => setLoading(false));
  };
  useEffect(() => { load(); }, []);
  return <div className={styles.grid}>
    <div className={styles.field}>
      <label>Saved form</label>
      <select disabled={loading} value={section.formId || ''} onChange={(e) => onUpdate({ formId: e.target.value })}>
        <option value="">{loading ? 'Loading forms…' : 'Select a form'}</option>
        {section.formId && !forms.some((form) => String(form.id) === String(section.formId)) && !loading
          && <option value={section.formId}>Unavailable form #{section.formId}</option>}
        {forms.map((form) => <option value={form.id} key={form.id}>{form.name}{form.active ? '' : ' (inactive)'}</option>)}
      </select>
      {error && <p role="alert">{error}</p>}
      <div><Link to="/admin/forms" target="_blank" rel="noreferrer">Manage forms ↗</Link>{' · '}
        <button type="button" onClick={load} disabled={loading}>Refresh forms</button></div>
      <small className={styles.hint}>Save this page to assign the form. The form must be active and the page published to accept submissions.</small>
    </div>
    <div className={styles.field}>
      <label>Form position</label>
      <select value={section.formPosition || 'right'} onChange={(e) => onUpdate({ formPosition: e.target.value })}>
        <option value="left">Form left · Content right</option>
        <option value="right">Content left · Form right</option>
      </select>
      <small className={styles.hint}>On mobile, content appears above the form.</small>
    </div>
    {editContent && ['title', 'subtitle', 'body'].map((key) => (
      <div key={key} className={styles.field} style={{ gridColumn: '1 / -1' }}>
        <label>{key === 'title' ? 'Heading' : key === 'subtitle' ? 'Subheading' : 'Content'}</label>
        <GrapesJSEditor value={section[key] || ''} onChange={(value) => onUpdate({ [key]: value })} minHeight={240} />
      </div>
    ))}
  </div>;
}
