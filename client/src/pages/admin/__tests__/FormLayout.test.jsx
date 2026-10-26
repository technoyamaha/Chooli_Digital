import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { expect, it, vi } from 'vitest';
import FormManager from '../FormManager';
import formService from '../../../services/formService';

vi.mock('../../../services/formService', () => ({ default: { get: vi.fn(), update: vi.fn() } }));
it('loads, edits, previews and saves individual field widths and row breaks', async () => {
  const form = { id: 1, name: 'Enquiry', active: true, config: {
    fields: [
      { id: 'name', type: 'text', label: 'Full Name', width: 'half', startNewRow: false },
      { id: 'email', type: 'email', label: 'Email', width: 'half', startNewRow: false },
      { id: 'message', type: 'textarea', label: 'Message', width: 'full', startNewRow: true },
    ],
    submitText: 'Send', successMessage: 'Thank you',
    email: { to: 'team@example.com', subject: 'New enquiry', fromName: 'Team', fromEmail: '', emailFieldId: 'email', autoresponder: false, template: '{{fields}}' },
  } };
  formService.get.mockResolvedValue({ form, pages: [], allowedSenders: [] });
  formService.update.mockImplementation(async (id, saved) => ({ form: saved }));
  render(<MemoryRouter initialEntries={['/admin/forms/edit/1']} future={{ v7_startTransition: true, v7_relativeSplatPath: true }}><Routes>
    <Route path="/admin/forms/edit/:id" element={<FormManager edit />} />
  </Routes></MemoryRouter>);
  const widths = await screen.findAllByLabelText('Field width');
  expect(widths.map((input) => input.value)).toEqual(['half', 'half', 'full']);
  expect(screen.getAllByLabelText('Start a new row')[2]).toBeChecked();
  fireEvent.change(screen.getByLabelText('Form title'), { target: { value: 'Tell Us About Your Business' } });
  fireEvent.change(screen.getByLabelText('Form description'), { target: { value: 'Share your goals with us.' } });
  fireEvent.change(widths[2], { target: { value: 'half' } });
  fireEvent.click(screen.getByRole('button', { name: 'Preview form' }));
  expect(screen.getByRole('heading', { name: 'Tell Us About Your Business' })).toBeInTheDocument();
  expect(screen.getByText('Share your goals with us.', { selector: 'p' })).toBeInTheDocument();
  expect(screen.getByLabelText('Message').parentElement).toHaveStyle({ gridRow: '2', gridColumn: '1 / span 6' });
  fireEvent.click(screen.getByRole('button', { name: 'Save form' }));
  await waitFor(() => expect(formService.update).toHaveBeenCalledWith('1', expect.objectContaining({
    config: expect.objectContaining({ title: 'Tell Us About Your Business', description: 'Share your goals with us.', fields: expect.arrayContaining([expect.objectContaining({ id: 'message', width: 'half', startNewRow: true })]) }),
  })));
});
