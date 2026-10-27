import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import Button from '../../components/common/Button';
import Alert from '../../components/common/Alert';
import Loading from '../../components/common/Loading';
import DynamicForm from '../../components/common/DynamicForm';
import formService from '../../services/formService';
import { createSectionId } from '../../utils/flexiblePage';
import { parseFormConfig, formForEditing } from '../../utils/formConfig';
import styles from './FormManager.module.css';

const types = ['text', 'email', 'phone', 'textarea', 'dropdown', 'radio', 'checkbox', 'file'];
const fileTypes = ['.pdf', '.png', '.jpg', '.jpeg', '.txt'];
const newField = (type = 'text', label = '') => ({
  id: `field_${createSectionId().replace(/[^a-zA-Z0-9_-]/g, '')}`, type, label, placeholder: '', required: false,
  minLength: 0, maxLength: type === 'textarea' ? 5000 : 250, validation: '',
  width: 'full', startNewRow: false,
  options: ['Option 1', 'Option 2'], accept: fileTypes, maxFileSizeMB: 2,
});
function newForm() {
  const name = newField('text', 'Name');
  const email = newField('email', 'Email');
  return {
    name: 'New form', active: false,
    config: {
      title: '', description: '',
      fields: [{ ...name, required: true }, { ...email, required: true }, newField('textarea', 'Message')],
      submitText: 'Send enquiry', successMessage: 'Thank you! Your enquiry has been received.',
      email: {
        to: '', subject: 'New enquiry: {{formName}}', fromName: 'Chooli Digital', fromEmail: '',
        template: 'New submission for {{formName}}\n\n{{fields}}',
        emailFieldId: email.id, autoresponder: false,
        confirmationSubject: 'Thank you for your enquiry',
        confirmationTemplate: 'Thank you. We have received your enquiry and will be in touch soon.',
      },
    },
  };
}

function FormsList() {
  const [forms, setForms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [deleting, setDeleting] = useState(null);
  const navigate = useNavigate();
  const load = () => formService.list().then((data) => {
    if (!Array.isArray(data.forms)) throw new Error('The server returned an invalid forms list.');
    setForms(data.forms);
  })
    .catch((err) => setError(err.message)).finally(() => setLoading(false));
  useEffect(() => { load(); }, []);
  const remove = async (form) => {
    if (!window.confirm(`Delete “${form.name}”? This cannot be undone.`)) return;
    setDeleting(form.id);
    setError('');
    try { await formService.remove(form.id); await load(); }
    catch (err) { setError(err.message); }
    finally { setDeleting(null); }
  };
  return <div className={styles.page}>
    <div className={styles.toolbar}><h1>Forms</h1><Button className="duplicateBtnCustm" onClick={() => navigate('/admin/forms/new')}>Create form</Button></div>
    <p>Create reusable forms, then add a Dynamic Form section to a flexible page.</p>
    {error && <Alert type="error" message={error} />}
    {loading ? <Loading /> : !forms.length ? <p>No forms yet.</p> : <div className={styles.list}>
      {forms.map((form) => {
        const config = parseFormConfig(form.config);
        return <article key={form.id} className={styles.card}>
        <div><h2><Link to={`/admin/forms/edit/${form.id}`}>{form.name}</Link></h2>
          <p>{form.active ? 'Active' : 'Inactive'} · {Array.isArray(config?.fields) ? `${config.fields.length} fields` : 'Configuration unavailable'}</p></div>
        <div className={styles.actions}>
          <Button variant="secondary" className="editBtnCustom" onClick={() => navigate(`/admin/forms/edit/${form.id}`)}>Edit</Button>
          <Button variant="danger" className="deleteBtnCustom" disabled={deleting === form.id} onClick={() => remove(form)}>Delete</Button>
        </div>
      </article>;
      })}
    </div>}
  </div>;
}

function FormEditor() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState(null);
  const [pages, setPages] = useState([]);
  const [senders, setSenders] = useState([]);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [saving, setSaving] = useState(false);
  const [preview, setPreview] = useState(false);
  useEffect(() => {
    let cancelled = false;
    setForm(null);
    setError('');
    (id ? formService.get(id) : formService.list()).then((data) => {
      if (cancelled) return;
      setForm(id ? formForEditing(data.form) : newForm());
      setSenders(data.allowedSenders || []);
      setPages(data.pages || []);
    }).catch((err) => { if (!cancelled) setError(err.message); });
    return () => { cancelled = true; };
  }, [id]);
  const update = (changes) => setForm((current) => ({ ...current, ...changes }));
  const config = (changes) => setForm((current) => ({ ...current, config: { ...current.config, ...changes } }));
  const email = (changes) => config({ email: { ...form.config.email, ...changes } });
  const field = (index, changes) => config({ fields: form.config.fields.map((item, i) => i === index ? { ...item, ...changes } : item) });
  const move = (index, delta) => {
    const fields = [...form.config.fields];
    [fields[index], fields[index + delta]] = [fields[index + delta], fields[index]];
    config({ fields });
  };
  const removeField = (index) => {
    const removed = form.config.fields[index];
    config({ fields: form.config.fields.filter((_, i) => i !== index),
      ...(form.config.email.emailFieldId === removed.id ? { email: { ...form.config.email, emailFieldId: '', autoresponder: false } } : {}),
    });
  };
  const save = async (event) => {
    event.preventDefault();
    if (saving) return;
    setSaving(true); setError(''); setSuccess('');
    try {
      const { form: saved } = id ? await formService.update(id, form) : await formService.create(form);
      setForm(formForEditing(saved));
      setSuccess('Form saved.');
      if (!id) navigate(`/admin/forms/edit/${saved.id}`, { replace: true });
    } catch (err) { setError(err.message); }
    finally { setSaving(false); }
  };
  if (!form) return <div className={styles.page}>{error ? <Alert type="error" message={error} /> : <Loading />}</div>;
  const settings = form.config.email;
  return <div className={styles.page}>
    <Link to="/admin/forms">← All forms</Link>
    <h1>{id ? 'Edit form' : 'Create form'}</h1>
    {error && <Alert type="error" message={error} />}
    {success && <Alert type="success" message={success} />}
    <form onSubmit={save}>
      <fieldset disabled={saving} className={styles.editor}>
        <section className={styles.panel}>
          <div className={styles.grid}>
            <label>Form name<input required maxLength={150} value={form.name} onChange={(e) => update({ name: e.target.value })} /></label>
            <label className={styles.check}><input type="checkbox" checked={form.active} onChange={(e) => update({ active: e.target.checked })} />Active — accept submissions on published pages</label>
            <label>Form title<input maxLength={200} value={form.config.title || ''} onChange={(e) => config({ title: e.target.value })} placeholder="Tell Us About Your Business" /></label>
            <label>Form description<textarea rows={3} maxLength={2000} value={form.config.description || ''} onChange={(e) => config({ description: e.target.value })} placeholder="Share a few details and we will follow up with you." /></label>
            <label>Submit button text<input required maxLength={100} value={form.config.submitText} onChange={(e) => config({ submitText: e.target.value })} /></label>
            <label>Success message<textarea required maxLength={1000} value={form.config.successMessage} onChange={(e) => config({ successMessage: e.target.value })} /></label>
          </div>
        </section>
        <section className={styles.panel}>
          <div className={styles.toolbar}><h2>Fields</h2><Button disabled={form.config.fields.length >= 40} onClick={() => config({ fields: [...form.config.fields, newField()] })}>Add field</Button></div>
          {form.config.fields.map((item, index) => <article key={item.id} className={styles.fieldCard}>
            <div className={styles.toolbar}><h3>{index + 1}. {item.label || 'New field'}</h3><div className={styles.actions}>
              <Button variant="secondary" disabled={index === 0} aria-label={`Move ${item.label || 'field'} up`} onClick={() => move(index, -1)}>↑</Button>
              <Button variant="secondary" disabled={index === form.config.fields.length - 1} aria-label={`Move ${item.label || 'field'} down`} onClick={() => move(index, 1)}>↓</Button>
              <Button variant="danger" onClick={() => removeField(index)}>Remove</Button>
            </div></div>
            <div className={styles.grid}>
              <label>Label<input required maxLength={150} value={item.label} onChange={(e) => field(index, { label: e.target.value })} /></label>
              <label>Type<select value={item.type} onChange={(e) => {
                const nextType = e.target.value;
                const changes = { ...item, type: nextType, options: item.options || ['Option 1', 'Option 2'], accept: item.accept || fileTypes, maxFileSizeMB: item.maxFileSizeMB || 2, validation: '', minLength: 0, maxLength: nextType === 'textarea' ? 5000 : 250 };
                const changesConfig = { fields: form.config.fields.map((f, i) => i === index ? changes : f) };
                if (settings.emailFieldId === item.id && nextType !== 'email') changesConfig.email = { ...settings, emailFieldId: '', autoresponder: false };
                config(changesConfig);
              }}>{types.map((type) => <option key={type} value={type}>{type === 'checkbox' ? 'Checkbox group' : type}</option>)}</select></label>
              <label>Placeholder<input maxLength={250} value={item.placeholder} onChange={(e) => field(index, { placeholder: e.target.value })} /></label>
              <label className={styles.check}><input type="checkbox" checked={item.required} onChange={(e) => field(index, { required: e.target.checked })} />Required</label>
              <label>Field width<select value={item.width || 'full'} onChange={(e) => field(index, { width: e.target.value })}>
                <option value="full">Full width — 1 field per row</option>
                <option value="half">Half width — 2 fields per row</option>
                <option value="third">One third — 3 fields per row</option>
                <option value="quarter">One quarter — 4 fields per row</option>
              </select></label>
              <label className={styles.check}><input type="checkbox" checked={item.startNewRow === true} onChange={(e) => field(index, { startNewRow: e.target.checked })} />Start a new row</label>
              {['dropdown', 'radio', 'checkbox'].includes(item.type) ? <label className={styles.wide}>Options — one per line<textarea required rows={4} value={(item.options || []).join('\n')} onChange={(e) => field(index, { options: e.target.value.split('\n') })} /></label>
                : item.type === 'file' ? <>
                  <div><p>Allowed file types</p><div className={styles.actions}>{fileTypes.map((ext) => <label className={styles.check} key={ext}>
                    <input type="checkbox" checked={(item.accept || []).includes(ext)} onChange={(e) => field(index, { accept: e.target.checked ? [...(item.accept || []), ext] : item.accept.filter((value) => value !== ext) })} />{ext}
                  </label>)}</div></div>
                  <label>Maximum file size<select value={item.maxFileSizeMB || 2} onChange={(e) => field(index, { maxFileSizeMB: Number(e.target.value) })}><option value={1}>1 MB</option><option value={2}>2 MB</option></select></label>
                </> : <>
                  <label>Minimum characters<input type="number" min={0} max={5000} value={item.minLength ?? 0} onChange={(e) => field(index, { minLength: Number(e.target.value) })} /></label>
                  <label>Maximum characters<input required type="number" min={1} max={5000} value={item.maxLength ?? 250} onChange={(e) => field(index, { maxLength: Number(e.target.value) })} /></label>
                  <label>Additional validation<select value={item.validation || ''} onChange={(e) => field(index, { validation: e.target.value })}>
                    <option value="">None</option><option value="letters">Letters, spaces, apostrophes and hyphens</option><option value="alphanumeric">Letters and numbers</option><option value="url">Website URL (http/https)</option>
                  </select></label>
                </>}
            </div>
          </article>)}
          <p>Up to 40 fields, including up to 3 file fields. Files are emailed as attachments and are not stored on the website.</p>
          <p>Mix widths to arrange each row. For two fields in the first row and one in the second, choose Half, Half, then Full width. Fields stack on mobile. Use Preview form to check the layout.</p>
        </section>
        <section className={styles.panel}>
          <h2>Email delivery</h2>
          <div className={styles.grid}>
            <label>Recipient email<input type="email" required maxLength={254} value={settings.to} onChange={(e) => email({ to: e.target.value })} /></label>
            <label>Subject<input required maxLength={200} value={settings.subject} onChange={(e) => email({ subject: e.target.value })} /></label>
            <label>Sender display name<input maxLength={100} value={settings.fromName} onChange={(e) => email({ fromName: e.target.value })} /></label>
            <label>Sender address<select value={settings.fromEmail || ''} onChange={(e) => email({ fromEmail: e.target.value })}>
              <option value="">Use server default</option>{senders.map((sender) => <option key={sender} value={sender}>{sender}</option>)}
            </select><small>Resend uses the selected verified address. SMTP uses the server account.</small></label>
            <label>Reply-to / user email field<select value={settings.emailFieldId} onChange={(e) => email({ emailFieldId: e.target.value, ...(!e.target.value ? { autoresponder: false } : {}) })}>
              <option value="">None</option>{form.config.fields.filter((f) => f.type === 'email').map((f) => <option key={f.id} value={f.id}>{f.label || 'Untitled email field'}</option>)}
            </select></label>
            <label className={styles.check}><input type="checkbox" disabled={!settings.emailFieldId} checked={settings.autoresponder} onChange={(e) => email({ autoresponder: e.target.checked })} />Send an autoresponder</label>
            <label className={styles.wide}>Notification template<textarea rows={6} maxLength={10000} value={settings.template} onChange={(e) => email({ template: e.target.value })} />
              <small>Plain text. Use {'{{formName}}'} and {'{{fields}}'}. All submitted labels and values are always included.</small>
            </label>
            {settings.autoresponder && <>
              <label>Autoresponder subject<input maxLength={200} value={settings.confirmationSubject} onChange={(e) => email({ confirmationSubject: e.target.value })} /></label>
              <label className={styles.wide}>Autoresponder template<textarea rows={5} maxLength={10000} value={settings.confirmationTemplate} onChange={(e) => email({ confirmationTemplate: e.target.value })} />
                <small>Use {'{{formName}}'} and optionally {'{{fields}}'}.</small>
              </label>
            </>}
          </div>
        </section>
        <div className={styles.actions}><Button type="submit" disabled={saving} className="editBtnCustom">{saving ? 'Saving…' : 'Save form'}</Button>
        <Button variant="secondary" className="duplicateBtnCustm" onClick={() => setPreview(!preview)}>{preview ? 'Hide preview' : 'Preview form'}</Button></div>
      </fieldset>
    </form>
    {preview && <section className={styles.preview}><h2>Form preview</h2><DynamicForm definition={{ id: form.id, name: form.name, ...form.config }} previewMode /></section>}
    <section className={styles.panel}><h2>Flexible pages</h2>
      <p>Open a flexible page, add a Dynamic Form section, select this saved form, and save the page. Activate the form and publish the page to accept submissions.</p>
      {pages.length ? <ul>{pages.map((page) => <li key={page.id}><Link to={`/admin/pages/builder/${page.id}`}>{page.title}</Link></li>)}</ul> : <p>This form is not assigned to any saved pages yet.</p>}
      <Link to="/admin/pages">Manage pages →</Link>
    </section>
  </div>;
}

export default function FormManager({ edit = false }) {
  return edit ? <FormEditor /> : <FormsList />;
}
