import { useEffect } from 'react';
import PropTypes from 'prop-types';

const getCanonicalUrl = (canonical, url) => {
  const sourceUrl = canonical || url || window.location.href;

  try {
    const parsedUrl = new URL(sourceUrl, window.location.origin);
    if (parsedUrl.pathname === '/paid-ads' || parsedUrl.pathname === '/ppc-advertising') {
      parsedUrl.pathname = '/pay-per-click';
    }
    parsedUrl.search = '';
    parsedUrl.hash = '';
    return parsedUrl.toString();
  } catch {
    return sourceUrl;
  }
};

/**
 * SEO Component
 * Manages document title and meta tags for SEO and social sharing
 * 
 * Requirements: 17.5-17.8
 */
const SEO = ({ 
  title = 'Chooli Digital',
  description = '', 
  image = '', 
  ogTitle = '',
  ogDescription = '',
  ogImage = '',
  url = '',
  canonical = '',
  type = 'website',
  noindex = false,
  schema = '',
}) => {
  useEffect(() => {
    const socialTitle = ogTitle || title;
    const socialDescription = ogDescription || description;
    const socialImage = ogImage || image;
    const canonicalUrl = getCanonicalUrl(canonical, url);

    // Update document title
    if (title) {
      document.title = title;
    }

    // Helper function to update or create meta tags
    const updateMetaTag = (selector, attribute, value) => {
      if (!value) return;

      let element = document.querySelector(selector);
      
      if (!element) {
        element = document.createElement('meta');
        const [attr, attrValue] = selector.match(/\[(.+?)="(.+?)"\]/)?.slice(1, 3) || [];
        if (attr && attrValue) {
          element.setAttribute(attr, attrValue);
        }
        document.head.appendChild(element);
      }
      
      element.setAttribute(attribute, value);
    };

    const updateLinkTag = (rel, href) => {
      if (!href) return;

      let element = document.querySelector(`link[rel="${rel}"]`);

      if (!element) {
        element = document.createElement('link');
        element.setAttribute('rel', rel);
        document.head.appendChild(element);
      }

      element.setAttribute('href', href);
    };

    // Update meta description
    updateMetaTag('meta[name="description"]', 'content', description);
    updateLinkTag('canonical', canonicalUrl);

    // Update Open Graph tags for social sharing
    updateMetaTag('meta[property="og:title"]', 'content', socialTitle);
    updateMetaTag('meta[property="og:description"]', 'content', socialDescription);
    updateMetaTag('meta[property="og:image"]', 'content', socialImage);
    updateMetaTag('meta[property="og:url"]', 'content', canonicalUrl);
    updateMetaTag('meta[property="og:type"]', 'content', type);
    updateMetaTag('meta[property="og:site_name"]', 'content', 'Chooli Digital');

    // Update Twitter Card tags
    updateMetaTag('meta[name="twitter:card"]', 'content', socialImage ? 'summary_large_image' : 'summary');
    updateMetaTag('meta[name="twitter:title"]', 'content', socialTitle);
    updateMetaTag('meta[name="twitter:description"]', 'content', socialDescription);
    updateMetaTag('meta[name="twitter:image"]', 'content', socialImage);

    // Keep unpublished-from-search content out of search results and prevent
    // crawlers from following links from that page.
    updateMetaTag('meta[name="robots"]', 'content', noindex ? 'noindex, nofollow' : 'index, follow');

    // Add page-specific JSON-LD structured data to the document head.
    document.querySelectorAll('script[data-page-schema="true"]').forEach((node) => node.remove());
    const schemaItems = Array.isArray(schema) ? schema : [schema];
    schemaItems.filter(Boolean).forEach((schemaItem) => {
      try {
        const source = typeof schemaItem === 'string'
          ? schemaItem.trim().replace(/^<script[^>]*>/i, '').replace(/<\/script>$/i, '').trim()
          : schemaItem;
        const parsed = typeof source === 'string' ? JSON.parse(source) : source;
        if (!parsed || typeof parsed !== 'object') return;
        const script = document.createElement('script');
        script.type = 'application/ld+json';
        script.dataset.pageSchema = 'true';
        script.textContent = JSON.stringify(parsed);
        document.head.appendChild(script);
      } catch (error) {
        console.warn('Invalid JSON-LD schema skipped:', error);
      }
    });

    // Cleanup function to reset title on unmount (optional)
    return () => {
      document.title = 'Chooli Digital';
      document.querySelectorAll('script[data-page-schema="true"]').forEach((node) => node.remove());
    };
  }, [title, description, image, ogTitle, ogDescription, ogImage, url, canonical, type, noindex, schema]);

  // This component doesn't render anything
  return null;
};

SEO.propTypes = {
  title: PropTypes.string,
  description: PropTypes.string,
  image: PropTypes.string,
  ogTitle: PropTypes.string,
  ogDescription: PropTypes.string,
  ogImage: PropTypes.string,
  url: PropTypes.string,
  canonical: PropTypes.string,
  type: PropTypes.string,
  noindex: PropTypes.bool,
  schema: PropTypes.oneOfType([
    PropTypes.string,
    PropTypes.object,
    PropTypes.arrayOf(PropTypes.object),
  ]),
};

export default SEO;
