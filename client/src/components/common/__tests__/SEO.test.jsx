import { render, cleanup } from '@testing-library/react';
import { describe, it, expect, afterEach, beforeEach } from 'vitest';
import SEO from '../SEO';

describe('SEO Component', () => {
  beforeEach(() => {
    // Clear all meta tags before each test
    document.head.querySelectorAll('meta').forEach(tag => tag.remove());
    document.title = 'Chooli Digital';
  });

  afterEach(() => {
    cleanup();
  });

  it('should update document title', () => {
    render(<SEO title="Test Page Title" />);
    expect(document.title).toBe('Test Page Title');
  });

  it('should add meta description tag', () => {
    const description = 'This is a test description';
    render(<SEO description={description} />);
    
    const metaDescription = document.querySelector('meta[name="description"]');
    expect(metaDescription).toBeTruthy();
    expect(metaDescription.getAttribute('content')).toBe(description);
  });

  it('should add Open Graph title tag', () => {
    const title = 'Test OG Title';
    render(<SEO title={title} />);
    
    const ogTitle = document.querySelector('meta[property="og:title"]');
    expect(ogTitle).toBeTruthy();
    expect(ogTitle.getAttribute('content')).toBe(title);
  });

  it('should add Open Graph description tag', () => {
    const description = 'Test OG Description';
    render(<SEO description={description} />);
    
    const ogDescription = document.querySelector('meta[property="og:description"]');
    expect(ogDescription).toBeTruthy();
    expect(ogDescription.getAttribute('content')).toBe(description);
  });

  it('should use dedicated Open Graph values when provided', () => {
    render(
      <SEO
        title="Search Title"
        description="Search description"
        image="https://example.com/search.jpg"
        ogTitle="Social Title"
        ogDescription="Social description"
        ogImage="https://example.com/social.jpg"
      />
    );

    expect(document.title).toBe('Search Title');
    expect(document.querySelector('meta[name="description"]').getAttribute('content')).toBe(
      'Search description',
    );
    expect(document.querySelector('meta[property="og:title"]').getAttribute('content')).toBe(
      'Social Title',
    );
    expect(document.querySelector('meta[property="og:description"]').getAttribute('content')).toBe(
      'Social description',
    );
    expect(document.querySelector('meta[property="og:image"]').getAttribute('content')).toBe(
      'https://example.com/social.jpg',
    );
  });

  it('should add Open Graph image tag', () => {
    const image = 'https://example.com/image.jpg';
    render(<SEO image={image} />);
    
    const ogImage = document.querySelector('meta[property="og:image"]');
    expect(ogImage).toBeTruthy();
    expect(ogImage.getAttribute('content')).toBe(image);
  });

  it('should add Open Graph url tag', () => {
    const url = 'https://example.com/page';
    render(<SEO url={url} />);
    
    const ogUrl = document.querySelector('meta[property="og:url"]');
    expect(ogUrl).toBeTruthy();
    expect(ogUrl.getAttribute('content')).toBe(url);
  });

  it('should add canonical link tag', () => {
    const canonical = 'https://example.com/canonical-page';
    render(<SEO canonical={canonical} />);

    const canonicalLink = document.querySelector('link[rel="canonical"]');
    expect(canonicalLink).toBeTruthy();
    expect(canonicalLink.getAttribute('href')).toBe(canonical);
  });

  it('should canonicalize PPC alias routes', () => {
    render(<SEO url="https://example.com/paid-ads?utm_source=test" />);

    const canonicalLink = document.querySelector('link[rel="canonical"]');
    expect(canonicalLink.getAttribute('href')).toBe('https://example.com/pay-per-click');
    expect(document.querySelector('meta[property="og:url"]').getAttribute('content')).toBe(
      'https://example.com/pay-per-click',
    );
  });

  it('should allow a custom Open Graph type', () => {
    render(<SEO title="Article" type="article" />);

    const ogType = document.querySelector('meta[property="og:type"]');
    expect(ogType).toBeTruthy();
    expect(ogType.getAttribute('content')).toBe('article');
  });

  it('should add Open Graph type tag', () => {
    render(<SEO title="Test" />);
    
    const ogType = document.querySelector('meta[property="og:type"]');
    expect(ogType).toBeTruthy();
    expect(ogType.getAttribute('content')).toBe('website');
  });

  it('should add Twitter Card tags', () => {
    const title = 'Twitter Title';
    const description = 'Twitter Description';
    const image = 'https://example.com/twitter-image.jpg';
    
    render(<SEO title={title} description={description} image={image} />);
    
    const twitterCard = document.querySelector('meta[name="twitter:card"]');
    const twitterTitle = document.querySelector('meta[name="twitter:title"]');
    const twitterDescription = document.querySelector('meta[name="twitter:description"]');
    const twitterImage = document.querySelector('meta[name="twitter:image"]');
    
    expect(twitterCard).toBeTruthy();
    expect(twitterCard.getAttribute('content')).toBe('summary_large_image');
    expect(twitterTitle).toBeTruthy();
    expect(twitterTitle.getAttribute('content')).toBe(title);
    expect(twitterDescription).toBeTruthy();
    expect(twitterDescription.getAttribute('content')).toBe(description);
    expect(twitterImage).toBeTruthy();
    expect(twitterImage.getAttribute('content')).toBe(image);
  });

  it('should add a noindex, nofollow robots tag when requested', () => {
    render(<SEO noindex />);

    expect(document.querySelector('meta[name="robots"]').getAttribute('content')).toBe('noindex, nofollow');
  });

  it('should handle all props together', () => {
    const props = {
      title: 'Complete Test',
      description: 'Complete description',
      image: 'https://example.com/complete.jpg',
      url: 'https://example.com/complete'
    };
    
    render(<SEO {...props} />);
    
    expect(document.title).toBe(props.title);
    expect(document.querySelector('meta[name="description"]').getAttribute('content')).toBe(props.description);
    expect(document.querySelector('meta[property="og:title"]').getAttribute('content')).toBe(props.title);
    expect(document.querySelector('meta[property="og:description"]').getAttribute('content')).toBe(props.description);
    expect(document.querySelector('meta[property="og:image"]').getAttribute('content')).toBe(props.image);
    expect(document.querySelector('meta[property="og:url"]').getAttribute('content')).toBe(props.url);
  });

  it('should update existing meta tags when props change', () => {
    const { rerender } = render(<SEO title="First Title" description="First Description" />);
    
    expect(document.title).toBe('First Title');
    expect(document.querySelector('meta[name="description"]').getAttribute('content')).toBe('First Description');
    
    rerender(<SEO title="Second Title" description="Second Description" />);
    
    expect(document.title).toBe('Second Title');
    expect(document.querySelector('meta[name="description"]').getAttribute('content')).toBe('Second Description');
  });

  it('should use default title when no title provided', () => {
    render(<SEO />);
    expect(document.title).toBe('Chooli Digital');
  });

  it('should reset title on unmount', () => {
    const { unmount } = render(<SEO title="Temporary Title" />);
    expect(document.title).toBe('Temporary Title');
    
    unmount();
    expect(document.title).toBe('Chooli Digital');
  });

  it('should not create meta tags for undefined props', () => {
    render(<SEO title="Only Title" />);
    
    // Should have title-related tags
    expect(document.querySelector('meta[property="og:title"]')).toBeTruthy();
    
    // Should not have image or url tags (or they should be empty)
    const ogImage = document.querySelector('meta[property="og:image"]');
    const ogUrl = document.querySelector('meta[property="og:url"]');
    
    // These might exist but should have empty content
    if (ogImage) {
      expect(ogImage.getAttribute('content')).toBe('');
    }
    if (ogUrl) {
      expect(ogUrl.getAttribute('content')).toBe('');
    }
  });
});
