import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import DynamicForm from '../DynamicForm';
import formService from '../../../services/formService';

vi.mock('../../../services/formService', () => ({ default: {
  getPublic: vi.fn(), get: vi.fn(), submit: vi.fn(),
} }));
const definition = {
  id: 4, name: 'Enquiry', submitText: 'Send enquiry', fields: [
    { id: 'name', label: 'Full name', type: 'text', required: true, minLength: 2, maxLength: 100 },
    { id: 'email', label: 'Email', type: 'email', required: true },
    { id: 'phone', label: 'Phone', type: 'phone' },
    { id: 'goals', label: 'Goals', type: 'textarea' },
    { id: 'budget', label: 'Budget', type: 'dropdown', options: ['Small', 'Large'] },
    { id: 'contact', label: 'Contact method', type: 'radio', options: ['Email me', 'Call me'] },
    { id: 'services', label: 'Services', type: 'checkbox', required: true, options: ['SEO', 'Ads'] },
    { id: 'brief', label: 'Brief', type: 'file', accept: ['.pdf'], maxFileSizeMB: 1 },
  ],
};
beforeEach(() => { vi.resetAllMocks(); });
function fill() {
  fireEvent.change(screen.getByLabelText(/Full name/), { target: { value: 'Alice' } });
  fireEvent.change(screen.getByRole('textbox', { name: /^Email/ }), { target: { value: 'alice@example.com' } });
  fireEvent.click(screen.getByLabelText('SEO'));
  fireEvent.click(screen.getByLabelText('Ads'));
}
describe('DynamicForm', () => {
  it('loads the public form title, description and saved row widths', async () => {
    formService.getPublic.mockResolvedValue({ form: {
      ...definition, title: 'Tell Us About Your Business', description: 'Share your goals and our team will follow up.',
      fields: definition.fields.slice(0, 3).map((field, index) => ({ ...field, width: index < 2 ? 'half' : 'full' })),
    } });
    render(<DynamicForm formId={4} />);
    expect(await screen.findByRole('heading', { name: 'Tell Us About Your Business' })).toBeInTheDocument();
    expect(screen.getByText('Share your goals and our team will follow up.')).toBeInTheDocument();
    expect(screen.getByRole('form', { name: 'Tell Us About Your Business' })).toHaveAccessibleDescription('Share your goals and our team will follow up.');
    const name = screen.getByLabelText(/Full name/).parentElement;
    const email = screen.getByRole('textbox', { name: /^Email/ }).parentElement;
    expect(name).toHaveStyle({ gridColumn: '1 / span 6', gridRow: '1' });
    expect(email).toHaveStyle({ gridColumn: '7 / span 6', gridRow: '1' });
    expect(name.parentElement.tagName).toBe('DIV');
    expect(name.parentElement.parentElement.tagName).toBe('FIELDSET');
  });
  it('omits the intro heading when older forms have no title or description', () => {
    render(<DynamicForm definition={definition} />);
    expect(screen.queryByRole('heading')).toBeNull();
    expect(screen.getByRole('form', { name: 'Enquiry' })).toBeInTheDocument();
  });
  it('uses configured row widths in the form and preview', () => {
    const fields = definition.fields.slice(0, 3).map((field, index) => ({ ...field, width: index < 2 ? 'half' : 'full' }));
    render(<DynamicForm definition={{ ...definition, fields }} previewMode />);
    expect(screen.getByLabelText(/Full name/).parentElement).toHaveStyle({ gridColumn: '1 / span 6', gridRow: '1' });
    expect(screen.getByRole('textbox', { name: /^Email/ }).parentElement).toHaveStyle({ gridColumn: '7 / span 6', gridRow: '1' });
    expect(screen.getByLabelText('Phone').parentElement).toHaveStyle({ gridColumn: '1 / span 12', gridRow: '2' });
    expect(screen.getByRole('button', { name: 'Send enquiry' })).toBeDisabled();
  });
  it('renders every field type with labels and native constraints', () => {
    render(<DynamicForm definition={definition} />);
    expect(screen.getByLabelText(/Full name/)).toHaveAttribute('maxlength', '100');
    expect(screen.getByRole('textbox', { name: /^Email/ })).toHaveAttribute('type', 'email');
    expect(screen.getByLabelText('Phone')).toHaveAttribute('type', 'tel');
    expect(screen.getByLabelText('Goals').tagName).toBe('TEXTAREA');
    expect(screen.getByLabelText('Budget').tagName).toBe('SELECT');
    expect(screen.getByLabelText('Email me')).toHaveAttribute('type', 'radio');
    expect(screen.getByLabelText('SEO')).toHaveAttribute('type', 'checkbox');
    expect(screen.getByLabelText('Brief')).toHaveAttribute('accept', '.pdf');
  });
  it('blocks required checkbox groups on the client', async () => {
    render(<DynamicForm definition={definition} />);
    fireEvent.submit(screen.getByRole('form'));
    expect(await screen.findByText('Services is required.')).toBeInTheDocument();
    expect(formService.submit).not.toHaveBeenCalled();
  });
  it('submits repeated checkbox values and displays the configured success message', async () => {
    formService.submit.mockResolvedValue({ success: true, message: 'We will contact you soon.' });
    render(<DynamicForm definition={definition} />);
    fill();
    fireEvent.submit(screen.getByRole('form'));
    expect(await screen.findByText('We will contact you soon.')).toBeInTheDocument();
    expect(screen.getByRole('form', { name: 'Enquiry' })).toBeVisible();
    expect(screen.getByRole('button', { name: 'Send enquiry' })).toBeEnabled();
    expect(screen.getByLabelText(/Full name/)).toHaveValue('Alice');
    const [id, data] = formService.submit.mock.calls[0];
    expect(id).toBe(4);
    expect(data.getAll('services')).toEqual(['SEO', 'Ads']);
    expect(data.has('brief')).toBe(false);
  });
  it('displays backend field errors and preserves entered values', async () => {
    formService.submit.mockRejectedValue({ response: { data: { message: 'Please correct your email.', errors: { email: 'Email rejected.' } } } });
    render(<DynamicForm definition={definition} />);
    fill(); fireEvent.submit(screen.getByRole('form'));
    expect(await screen.findByText('Email rejected.')).toBeInTheDocument();
    expect(screen.getByRole('textbox', { name: /^Email/ })).toHaveValue('alice@example.com');
    expect(screen.getByRole('textbox', { name: /^Email/ })).toHaveAttribute('aria-invalid', 'true');
  });
  it('blocks disallowed files before uploading', async () => {
    render(<DynamicForm definition={definition} />);
    fill();
    const file = new File(['test'], 'script.html', { type: 'text/html' });
    // jsdom does not include a fireEvent-supplied FileList in new FormData(form).
    const originalGet = FormData.prototype.get;
    const get = vi.spyOn(FormData.prototype, 'get').mockImplementation(function (name) {
      return name === 'brief' ? file : originalGet.call(this, name);
    });
    fireEvent.submit(screen.getByRole('form'));
    expect(await screen.findByText('Choose an allowed file within the size limit.')).toBeInTheDocument();
    expect(formService.submit).not.toHaveBeenCalled();
    get.mockRestore();
  });
  it('previews draft forms with submission disabled', async () => {
    formService.get.mockResolvedValue({ form: { name: definition.name, id: 4, config: definition } });
    render(<DynamicForm formId={4} previewMode />);
    expect(await screen.findByRole('button', { name: 'Send enquiry' })).toBeDisabled();
    fireEvent.submit(screen.getByRole('form'));
    expect(formService.getPublic).not.toHaveBeenCalled();
    expect(formService.submit).not.toHaveBeenCalled();
  });
  it('handles unavailable forms', async () => {
    formService.getPublic.mockRejectedValue(new Error('Unavailable'));
    render(<DynamicForm formId={4} />);
    expect(await screen.findByText('This form is currently unavailable.')).toBeInTheDocument();
  });
  it('prevents concurrent submissions', async () => {
    formService.submit.mockReturnValue(new Promise(() => {}));
    render(<DynamicForm definition={definition} />); fill();
    const form = screen.getByRole('form');
    fireEvent.submit(form); fireEvent.submit(form);
    await waitFor(() => expect(formService.submit).toHaveBeenCalledTimes(1));
  });
});
