import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import './LandingMobileBar.css';

export default function LandingMobileBar({ formUrl, settings }) {
  const [mounted, setMounted] = useState(false);
  const phone = settings.contactPhone || '812-987-7007';

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return createPortal(
    <nav className="landing-mobile-bar" aria-label="Contact and book a demo">
      <a className="landing-mobile-call" href={`tel:${phone}`} aria-label={settings.phoneTooltip || `Call Chooli at ${phone}`}>
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.9a2 2 0 0 1-.5 2.1L8 10a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5c.9.3 1.9.6 2.9.7a2 2 0 0 1 1.7 2Z" />
          <path d="M15 2a8 8 0 0 1 7 7M15 6a4 4 0 0 1 3 3" />
        </svg>
      </a>
      <a className="landing-mobile-demo" href={formUrl}>Request Free 30-Minute Call</a>
      <a className="landing-mobile-whatsapp" href={`https://wa.me/1${phone.replace(/[^0-9]/g, '')}`} aria-label={settings.whatsappTooltip || 'Chat with Chooli on WhatsApp'}>
        <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M21 11.5a9 9 0 0 1-13.4 7.9L2 21l1.6-5.4A9 9 0 1 1 21 11.5Z" />
          <path d="m8 7 1.5 3-1 1a10 10 0 0 0 4.5 4l1-1 3 1.5c-.5 2-2 2-3 1.5-4-1.5-7-4.5-8-8C5.5 8 6.5 7 8 7Z" fill="currentColor" stroke="none" />
        </svg>
      </a>
    </nav>,
    document.body,
  );
}
