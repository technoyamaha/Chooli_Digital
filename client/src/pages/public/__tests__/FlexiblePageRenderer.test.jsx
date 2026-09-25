import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, test } from 'vitest';
import FlexiblePageRenderer from '../FlexiblePageRenderer';
import {
  createFlexiblePageData,
  serializeFlexiblePageContent,
} from '../../../utils/flexiblePage';

const createChildPage = ({ id, title, slug, category, priority }) => ({
  id,
  title,
  slug,
  priority,
  content: serializeFlexiblePageContent(
    createFlexiblePageData({
      listingCard: {
        category,
        excerpt: `${title} excerpt`,
        image: '',
        imageAlt: '',
        metrics: [{ value: '+100%', label: 'Growth' }],
      },
    }),
  ),
});

describe('FlexiblePageRenderer dynamic case-study grid', () => {
  test('renders child pages as cards with existing root-slug links and filters them', () => {
    const data = createFlexiblePageData({
      sections: [
        {
          id: 'case-study-grid',
          type: 'case_study_grid',
          title: '<h2>Latest Case Studies</h2>',
          caseStudyShowFilters: true,
          caseStudyButtonText: 'View Case Study',
        },
      ],
    });
    const childPages = [
      createChildPage({
        id: 1,
        title: 'Organic Growth',
        slug: 'organic-growth',
        category: 'SEO',
        priority: 2,
      }),
      createChildPage({
        id: 2,
        title: 'Targeted Campaign',
        slug: 'targeted-campaign',
        category: 'Paid Ads',
        priority: 1,
      }),
    ];

    render(
      <MemoryRouter>
        <FlexiblePageRenderer data={data} childPages={childPages} />
      </MemoryRouter>,
    );

    expect(screen.getAllByRole('link', { name: /View Case Study/i })[0]).toHaveAttribute(
      'href',
      '/targeted-campaign',
    );
    expect(screen.getByText('Organic Growth')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'SEO' }));

    expect(screen.getByText('Organic Growth')).toBeInTheDocument();
    expect(screen.queryByText('Targeted Campaign')).not.toBeInTheDocument();
  });
});

describe('FlexiblePageRenderer hero', () => {
  test('uses the uploaded site image until a page image is provided', () => {
    const section = { id: 'hero', type: 'hero', title: 'Agency support', heroBackgroundImage: '' };
    const heroDefaults = {
      innerPagesBanner: '/uploads/default-hero.jpg',
      mobileInnerBanner: '/uploads/default-mobile.jpg',
    };
    const { container, rerender } = render(
      <MemoryRouter>
        <FlexiblePageRenderer data={createFlexiblePageData({ sections: [section] })} heroDefaults={heroDefaults} />
      </MemoryRouter>,
    );

    expect(container.querySelector('picture img')).toHaveAttribute('src', 'http://localhost:5001/uploads/default-hero.jpg');
    expect(container.querySelector('picture source')).toHaveAttribute('srcset', 'http://localhost:5001/uploads/default-mobile.jpg');
    expect(container.querySelector('picture source')).toHaveAttribute('media', '(max-width: 767px)');

    rerender(
      <MemoryRouter>
        <FlexiblePageRenderer
          data={createFlexiblePageData({ sections: [{ ...section, heroBackgroundImage: '/uploads/page-hero.jpg', heroMobileBackgroundImage: '/uploads/page-mobile.jpg' }] })}
          heroDefaults={heroDefaults}
        />
      </MemoryRouter>,
    );

    expect(container.querySelector('picture img')).toHaveAttribute('src', 'http://localhost:5001/uploads/page-hero.jpg');
    expect(container.querySelector('picture source')).toHaveAttribute('srcset', 'http://localhost:5001/uploads/page-mobile.jpg');
    expect(container.querySelector('picture source')).toHaveAttribute('media', '(max-width: 767px)');

    rerender(
      <MemoryRouter>
        <FlexiblePageRenderer data={createFlexiblePageData({ sections: [section] })} heroDefaults={heroDefaults} heroViewport="desktop" />
      </MemoryRouter>,
    );
    expect(container.querySelector('picture img')).toHaveAttribute('src', 'http://localhost:5001/uploads/default-hero.jpg');
    expect(container.querySelector('picture source')).toBeNull();

    rerender(
      <MemoryRouter>
        <FlexiblePageRenderer data={createFlexiblePageData({ sections: [section] })} heroDefaults={heroDefaults} heroViewport="mobile" />
      </MemoryRouter>,
    );
    expect(container.querySelector('picture img')).toHaveAttribute('src', 'http://localhost:5001/uploads/default-mobile.jpg');
    expect(container.querySelector('picture source')).toBeNull();
  });

  test('renders the two editable actions and optional trust points', () => {
    render(
      <MemoryRouter>
        <FlexiblePageRenderer data={createFlexiblePageData({ sections: [{
          id: 'hero',
          type: 'hero',
          title: 'Ready to Scale',
          heroAccentTitle: 'Your Agency?',
          body: 'White label support behind your brand.',
          buttonText: 'Book a Call',
          buttonUrl: '/contact',
          heroSecondaryButtonText: 'Explore Services',
          heroSecondaryButtonUrl: '/services',
          heroTrustPoints: ['Confidential support'],
          heroBackgroundImage: '/images/main-banner.png',
        }] })} />
      </MemoryRouter>,
    );

    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Ready to Scale Your Agency?');
    expect(screen.getByRole('link', { name: /Book a Call/i })).toHaveAttribute('href', '/contact');
    expect(screen.getByRole('link', { name: /Explore Services/i })).toHaveAttribute('href', '/services');
    expect(screen.getByText('Confidential support')).toBeInTheDocument();
  });
});
