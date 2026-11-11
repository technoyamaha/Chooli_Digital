import { act, render, screen } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { afterEach, expect, it, vi } from 'vitest';
import CalendlyBooking from '../CalendlyBooking';

afterEach(() => { delete window.Calendly; });

function mountBooking() {
  window.Calendly = {
    initInlineWidget: vi.fn(({ parentElement, url }) => {
      const iframe = document.createElement('iframe');
      iframe.src = url;
      parentElement.appendChild(iframe);
    }),
  };
  return render(<MemoryRouter initialEntries={['/landing']}>
    <Routes>
      <Route path="/landing" element={<CalendlyBooking url="https://calendly.com/team/discovery?name=Jane" />} />
      <Route path="/thank-you" element={<h1>Thank you!</h1>} />
    </Routes>
  </MemoryRouter>);
}

it('redirects only after the current Calendly iframe confirms a completed booking', () => {
  mountBooking();
  const iframe = screen.getByTitle('Schedule a discovery call with Chooli Digital');
  const send = (origin, event, source = iframe.contentWindow) => act(() => {
    window.dispatchEvent(new MessageEvent('message', { origin, source, data: { event } }));
  });

  send('https://example.com', 'calendly.event_scheduled');
  send('https://calendly.com', 'calendly.date_and_time_selected');
  send('https://calendly.com', 'calendly.event_scheduled', window);
  expect(screen.queryByRole('heading', { name: 'Thank you!' })).not.toBeInTheDocument();

  send('https://calendly.com', 'calendly.event_scheduled');
  expect(screen.getByRole('heading', { name: 'Thank you!' })).toBeInTheDocument();
});

it('removes the message listener when unmounted', () => {
  const remove = vi.spyOn(window, 'removeEventListener');
  const { unmount } = mountBooking();
  unmount();
  expect(remove).toHaveBeenCalledWith('message', expect.any(Function));
  remove.mockRestore();
});

it('initializes the widget when its script finishes loading', () => {
  render(<MemoryRouter><CalendlyBooking url="https://calendly.com/team/discovery" /></MemoryRouter>);
  const script = document.querySelector('script[src="https://assets.calendly.com/assets/external/widget.js"]');
  expect(script).not.toBeNull();
  window.Calendly = { initInlineWidget: vi.fn() };
  act(() => script.dispatchEvent(new Event('load')));
  expect(window.Calendly.initInlineWidget).toHaveBeenCalledWith({
    url: 'https://calendly.com/team/discovery', parentElement: expect.any(HTMLElement),
  });
  script.remove();
});
