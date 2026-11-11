import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';

const WIDGET_SCRIPT = 'https://assets.calendly.com/assets/external/widget.js';

export default function CalendlyBooking({ url }) {
  const containerRef = useRef(null);
  const navigate = useNavigate();
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    setFailed(false);
    const setIframeTitle = () => {
      const iframe = container.querySelector('iframe');
      if (iframe) iframe.title = 'Schedule a discovery call with Chooli Digital';
    };
    const observer = new MutationObserver(setIframeTitle);
    observer.observe(container, { childList: true, subtree: true });
    const initialize = () => {
      if (!window.Calendly?.initInlineWidget) {
        setFailed(true);
        return;
      }
      container.replaceChildren();
      window.Calendly.initInlineWidget({ url, parentElement: container });
      setIframeTitle();
    };
    const onMessage = (event) => {
      const iframe = container.querySelector('iframe');
      if (
        event.origin === 'https://calendly.com'
        && iframe && event.source === iframe.contentWindow
        && event.data !== null && typeof event.data === 'object'
        && event.data.event === 'calendly.event_scheduled'
      ) {
        navigate('/thank-you', { replace: true });
      }
    };
    window.addEventListener('message', onMessage);

    let script = document.querySelector(`script[src="${WIDGET_SCRIPT}"]`);
    const onError = () => {
      setFailed(true);
    };
    if (window.Calendly?.initInlineWidget) {
      initialize();
    } else {
      const isNew = !script;
      if (isNew) {
        script = document.createElement('script');
        script.src = WIDGET_SCRIPT;
        script.async = true;
      }
      script.addEventListener('load', initialize);
      script.addEventListener('error', onError);
      if (isNew) document.head.appendChild(script);
    }

    return () => {
      observer.disconnect();
      window.removeEventListener('message', onMessage);
      script?.removeEventListener('load', initialize);
      script?.removeEventListener('error', onError);
      container.replaceChildren();
    };
  }, [url, navigate]);

  return <>
    <div ref={containerRef} style={{ width: '100%', height: failed ? 'auto' : '100%' }} />
    {failed && <p role="alert">The booking calendar could not load. Please refresh this page to try again.</p>}
  </>;
}
