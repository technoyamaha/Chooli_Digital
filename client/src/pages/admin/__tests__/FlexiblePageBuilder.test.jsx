import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import FlexiblePageBuilder from '../FlexiblePageBuilder';
import pageService from '../../../services/pageService';
import settingService from '../../../services/settingService';

vi.mock('../../../services/pageService');
vi.mock('../../../services/settingService');
vi.mock('../../../components/admin/GrapesJSEditor', () => ({ default: () => null }));
vi.mock('../../../components/admin/VisualCanvasEditor', () => ({ default: () => null }));
vi.mock('../../../components/admin/SectionPickerModal', () => ({ default: () => null }));
vi.mock('../../../components/admin/PageLivePreviewModal', () => ({ default: () => null }));

const renderBuilder = () => render(
  <MemoryRouter initialEntries={['/admin/pages/builder/7']}>
    <Routes><Route path="/admin/pages/builder/:id" element={<FlexiblePageBuilder />} /></Routes>
  </MemoryRouter>,
);

describe('Flexible page layout settings', () => {
  beforeEach(() => {
    vi.resetAllMocks();
    pageService.getPageById.mockResolvedValue({ page: {
      id: 7, title: 'Landing', slug: 'landing', template: 'normal',
      content: JSON.stringify({ layout: 'flexible', sections: [] }),
    } });
    pageService.getParentPageOptions.mockResolvedValue({ pages: [] });
    settingService.getSettings.mockResolvedValue({ settings: {} });
    pageService.updatePage.mockResolvedValue({ success: true });
  });

  it('defaults to visible and saves header and footer choices independently', async () => {
    const user = userEvent.setup();
    renderBuilder();
    const header = await screen.findByLabelText('Site Header');
    const footer = screen.getByLabelText('Site Footer');
    expect(header).toHaveValue('show');
    expect(footer).toHaveValue('show');
    await user.selectOptions(header, 'hide');
    await user.click(screen.getAllByRole('button', { name: 'Save Changes' })[0]);
    await waitFor(() => expect(pageService.updatePage).toHaveBeenCalled());
    expect(JSON.parse(pageService.updatePage.mock.calls[0][1].content)).toMatchObject({ showHeader: false, showFooter: true });
    await user.selectOptions(footer, 'hide');
    await user.selectOptions(header, 'show');
    await user.click(screen.getAllByRole('button', { name: 'Save Changes' })[0]);
    await waitFor(() => expect(pageService.updatePage).toHaveBeenCalledTimes(2));
    expect(JSON.parse(pageService.updatePage.mock.calls[1][1].content)).toMatchObject({ showHeader: true, showFooter: false });
  });

  it('loads saved hidden settings', async () => {
    pageService.getPageById.mockResolvedValue({ page: {
      id: 7, title: 'Landing', slug: 'landing',
      content: JSON.stringify({ layout: 'flexible', sections: [], showHeader: false, showFooter: false }),
    } });
    renderBuilder();
    expect(await screen.findByLabelText('Site Header')).toHaveValue('hide');
    expect(screen.getByLabelText('Site Footer')).toHaveValue('hide');
  });
});
