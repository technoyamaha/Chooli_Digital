import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { expect, it, vi } from 'vitest';
import DynamicFormSectionEditor from '../DynamicFormSectionEditor';
import FlexiblePageRenderer from '../../../pages/public/FlexiblePageRenderer';
import { createFlexiblePageData, createFlexibleSection, serializeFlexiblePageContent, parseFlexiblePageContent } from '../../../utils/flexiblePage';
import formService from '../../../services/formService';

vi.mock('../../../services/formService', () => ({ default: { list: vi.fn() } }));
vi.mock('../../common/DynamicForm', () => ({ default: ({ formId, previewMode }) => <div data-testid="saved-form" data-form-id={formId} data-preview={String(previewMode)} /> }));

it('assigns a saved form, retains left placement in page JSON, and renders its content and preview', async () => {
  formService.list.mockResolvedValue({ forms: [{ id: 4, name: 'Quote request', active: true }] });
  let section = { ...createFlexibleSection('dynamic_form'), title: '<h2>Request a quote</h2>', subtitle: '<p>Let’s talk</p>', body: '<p>Tell us about your project.</p>' };
  const update = vi.fn((changes) => { section = { ...section, ...changes }; });
  const editor = render(<MemoryRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}><DynamicFormSectionEditor section={section} onUpdate={update} /></MemoryRouter>);
  await screen.findByRole('option', { name: 'Quote request' });
  const selects = screen.getAllByRole('combobox');
  fireEvent.change(selects[0], { target: { value: '4' } });
  fireEvent.change(selects[1], { target: { value: 'left' } });
  expect(update).toHaveBeenCalledWith({ formId: '4' });
  expect(update).toHaveBeenCalledWith({ formPosition: 'left' });
  const data = parseFlexiblePageContent(serializeFlexiblePageContent(createFlexiblePageData({ sections: [section] })));
  editor.unmount();
  const { container } = render(<FlexiblePageRenderer data={data} previewMode />);
  expect(screen.getByRole('heading', { name: 'Request a quote' })).toBeInTheDocument();
  expect(screen.getByText('Let’s talk')).toBeInTheDocument();
  expect(screen.getByText('Tell us about your project.')).toBeInTheDocument();
  expect(screen.getByTestId('saved-form')).toHaveAttribute('data-form-id', '4');
  expect(screen.getByTestId('saved-form')).toHaveAttribute('data-preview', 'true');
  expect(container.querySelector('.flexible-dynamic-form')).toBeInTheDocument();
  expect(data.sections[0].formPosition).toBe('left');
});
