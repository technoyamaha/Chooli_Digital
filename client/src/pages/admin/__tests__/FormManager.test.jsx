import { render, screen, fireEvent, waitFor, within } from '@testing-library/react';
import { MemoryRouter, Routes, Route } from 'react-router-dom';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import FormManager from '../FormManager';
import formService from '../../../services/formService';

vi.mock('../../../services/formService', () => ({ default: {
  list: vi.fn(), get: vi.fn(), create: vi.fn(), update: vi.fn(), remove: vi.fn(),
} }));
beforeEach(() => {
  vi.resetAllMocks();
  formService.list.mockResolvedValue({ forms: [], allowedSenders: ['sender@example.com'] });
});
const saved = {
  id: 4, name: 'Quote request', active: true,
  config: {
    fields: [{ id: 'name', label: 'Full name', type: 'text', placeholder: 'Your name', required: true, minLength: 2, maxLength: 100 }],
    submitText: 'Request quote', successMessage: 'Thank you!',
    email: { to: 'team@example.com', fromName: 'Team', fromEmail: '', subject: 'Quote', template: '{{fields}}', emailFieldId: '', autoresponder: false, confirmationSubject: '', confirmationTemplate: '' },
  },
};
function mount(path) {
  return render(<MemoryRouter initialEntries={[path]} future={{ v7_startTransition: true, v7_relativeSplatPath: true }}><Routes>
    <Route path="/admin/forms" element={<FormManager />} />
    <Route path="/admin/forms/new" element={<FormManager edit />} />
    <Route path="/admin/forms/edit/:id" element={<FormManager edit />} />
  </Routes></MemoryRouter>);
}
describe('Forms admin', () => {
  it('creates a form with added and reordered fields and email settings', async () => {
    formService.create.mockImplementation(async (form) => ({ form: { ...form, id: 4 } }));
    formService.get.mockResolvedValue({ form: saved, pages: [], allowedSenders: [] });
    mount('/admin/forms/new');
    fireEvent.change(await screen.findByLabelText('Form name'), { target: { value: 'Campaign form' } });
    fireEvent.change(screen.getByLabelText('Recipient email'), { target: { value: 'team@example.com' } });
    fireEvent.click(screen.getByRole('button', { name: 'Add field' }));
    const labels = screen.getAllByLabelText('Label');
    fireEvent.change(labels[3], { target: { value: 'Budget' } });
    const types = screen.getAllByLabelText('Type');
    fireEvent.change(types[3], { target: { value: 'dropdown' } });
    fireEvent.change(screen.getByLabelText(/Options — one per line/), { target: { value: 'Small\nLarge' } });
    fireEvent.click(screen.getByRole('button', { name: 'Move Budget up' }));
    fireEvent.click(screen.getByRole('button', { name: 'Save form' }));
    await waitFor(() => expect(formService.create).toHaveBeenCalledTimes(1));
    const form = formService.create.mock.calls[0][0];
    expect(form.name).toBe('Campaign form');
    expect(form.config.fields.map((field) => field.label)).toEqual(['Name', 'Email', 'Budget', 'Message']);
    expect(form.config.fields[2].options).toEqual(['Small', 'Large']);
    expect(form.config.email.to).toBe('team@example.com');
  });
  it('loads saved settings and page assignments, and updates existing forms', async () => {
    formService.get.mockResolvedValue({ form: saved, pages: [{ id: 8, title: 'Campaign page' }], allowedSenders: ['sender@example.com'] });
    formService.update.mockResolvedValue({ form: saved });
    mount('/admin/forms/edit/4');
    expect(await screen.findByLabelText('Form name')).toHaveValue('Quote request');
    expect(screen.getByLabelText('Placeholder')).toHaveValue('Your name');
    expect(screen.getByLabelText('Minimum characters')).toHaveValue(2);
    expect(screen.getByRole('link', { name: 'Campaign page' })).toHaveAttribute('href', '/admin/pages/builder/8');
    fireEvent.change(screen.getByLabelText('Success message'), { target: { value: 'We will be in touch.' } });
    fireEvent.click(screen.getByRole('button', { name: 'Save form' }));
    await waitFor(() => expect(formService.update).toHaveBeenCalledWith('4', expect.objectContaining({ config: expect.objectContaining({ successMessage: 'We will be in touch.' }) })));
  });
  it('previews unsaved forms without nesting a form inside the editor form', async () => {
    mount('/admin/forms/new');
    fireEvent.click(await screen.findByRole('button', { name: 'Preview form' }));
    const previewForm = screen.getByRole('form', { name: 'New form' });
    expect(within(previewForm).getByRole('button', { name: 'Send enquiry' })).toBeDisabled();
    expect(previewForm.parentElement.closest('form')).toBeNull();
  });
  it('shows server deletion errors when a form is still assigned', async () => {
    formService.list.mockResolvedValue({ forms: [saved] });
    formService.remove.mockRejectedValue(new Error('Remove this form from its flexible pages before deleting it.'));
    const confirm = vi.spyOn(window, 'confirm').mockReturnValue(true);
    mount('/admin/forms');
    fireEvent.click(await screen.findByRole('button', { name: 'Delete' }));
    expect(await screen.findByText('Remove this form from its flexible pages before deleting it.')).toBeInTheDocument();
    expect(formService.remove).toHaveBeenCalledWith(4);
    confirm.mockRestore();
  });
});
