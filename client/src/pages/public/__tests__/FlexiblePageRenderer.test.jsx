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

describe('FlexiblePageRenderer card title links', () => {
  test('uses the card URL when the title is clicked', () => {
    render(<MemoryRouter><FlexiblePageRenderer data={createFlexiblePageData({ sections: [{
      id: 'cards', type: 'cards', cardLayout: 'grid', cards: [{
        id: 'service', title: '<h3>Web Design</h3>', body: '<p>Design services</p>', linkUrl: '/web-design',
      }],
    }] })} /></MemoryRouter>);

    expect(screen.getByRole('link', { name: 'Web Design' })).toHaveAttribute('href', '/web-design');
    expect(screen.getByRole('heading', { name: 'Web Design' }).closest('a')).toHaveAttribute('href', '/web-design');
  });

  test('uses a subscription plan button URL for the plan title when no separate card URL exists', () => {
    render(<MemoryRouter><FlexiblePageRenderer data={createFlexiblePageData({ sections: [{
      id: 'plans', type: 'subscription_plans', cards: [{
        id: 'plan', title: '<h3>Website Redesign</h3>', body: '<p>Improve your site</p>', planButtonText: 'Explore', planButtonUrl: '/website-redesign',
      }],
    }] })} /></MemoryRouter>);

    expect(screen.getByRole('heading', { name: 'Website Redesign' }).closest('a')).toHaveAttribute('href', '/website-redesign');
  });
});

describe('FlexiblePageRenderer ghost card title position', () => {
  test.each(['left', 'center', 'right'])('applies the %s title position class', (position) => {
    const { container } = render(<MemoryRouter><FlexiblePageRenderer data={createFlexiblePageData({ sections: [{
      id: 'ghost', type: 'cards', cardLayout: 'ghost_grid', cardTitlePosition: position,
      cards: [{ id: 'one', title: '<h3>One</h3>', body: '<p>Details</p>' }],
    }] })} /></MemoryRouter>);
    expect(container.querySelector('.flexible-card-layout-ghost_grid'))
      .toHaveClass(`flexible-card-title-position-${position}`);
  });
});

describe('FlexiblePageRenderer Text / Image bottom text', () => {
  const section = {
    id: 'text-image', type: 'text_media', title: '<h2>Our approach</h2>',
    body: '<p>Running content</p>', image: '/images/foot.svg',
    textMediaBottomContent: '<p>Additional <strong>details</strong></p>',
  };
  const renderPage = (overrides) => <MemoryRouter><FlexiblePageRenderer data={createFlexiblePageData({
    sections: [{ ...section, ...overrides }],
  })} /></MemoryRouter>;

  test('places centered bottom text after the entire grid', () => {
    const { container } = render(renderPage({ textMediaBottomPosition: 'center' }));
    const grid = container.querySelector('.business-inner-grid');
    const bottom = container.querySelector('.flexible-text-media-bottom');
    expect(grid.nextElementSibling).toBe(bottom);
    expect(screen.getByText('details').tagName).toBe('STRONG');
  });

  test.each([
    ['left', 'left', '.image-wrapper'],
    ['right', 'left', '.ryt-content-td'],
    ['left', 'right', '.ryt-content-td'],
    ['right', 'right', '.image-wrapper'],
  ])('places %s bottom text in the correct column when the image is %s', (position, imagePosition, selector) => {
    const { container } = render(renderPage({ textMediaBottomPosition: position, imagePosition }));
    const column = container.querySelector(selector);
    expect(column.lastElementChild).toBe(container.querySelector('.flexible-text-media-bottom'));
  });

  test('places bottom text after the checklist box in its column', () => {
    const { container } = render(renderPage({
      contentBoxEnabled: true, listItems: ['Included service'], textMediaBottomPosition: 'right',
    }));
    const box = container.querySelector('.flexible-checklist-box');
    expect(box.nextElementSibling).toBe(container.querySelector('.flexible-text-media-bottom'));
  });

  test('keeps side-positioned bottom text visible without an image and hides empty editor content', () => {
    const { container, rerender } = render(renderPage({ image: '', textMediaBottomPosition: 'right' }));
    expect(container.querySelector('.ryt-content-td').lastElementChild)
      .toBe(container.querySelector('.flexible-text-media-bottom'));
    rerender(renderPage({ textMediaBottomContent: '<p><br></p>' }));
    expect(container.querySelector('.flexible-text-media-bottom')).not.toBeInTheDocument();
  });
});

describe('FlexiblePageRenderer hero', () => {
  test('preserves rich headline formatting and supporting text links', () => {
    render(<MemoryRouter><FlexiblePageRenderer data={createFlexiblePageData({ sections: [{
      id: 'rich-hero', type: 'hero',
      title: '<h1>Build <span style="color: rgb(240, 112, 39)">Better Online</span></h1>',
      body: '<p>Work with <strong>our specialists</strong>.</p><p><a href="/services">Explore our services</a></p>',
    }] })} /></MemoryRouter>);
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Build Better Online');
    expect(screen.getByText('Better Online')).toHaveStyle({ color: 'rgb(240, 112, 39)' });
    expect(screen.getByText('our specialists').tagName).toBe('STRONG');
    expect(screen.getByRole('link', { name: 'Explore our services' })).toHaveAttribute('href', '/services');
  });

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

    expect(container.querySelector('img')).toHaveAttribute('src', 'http://localhost:5001/uploads/default-hero.jpg');

    rerender(
      <MemoryRouter>
        <FlexiblePageRenderer
          data={createFlexiblePageData({ sections: [{ ...section, heroBackgroundImage: '/uploads/page-hero.jpg', heroMobileBackgroundImage: '/uploads/page-mobile.jpg' }] })}
          heroDefaults={heroDefaults}
        />
      </MemoryRouter>,
    );

    expect(container.querySelector('img')).toHaveAttribute('src', 'http://localhost:5001/uploads/page-hero.jpg');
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


describe('FlexiblePageRenderer SLA benchmark display', () => {
  test('keeps legacy progress bars and supports text per benchmark', () => {
    const data = createFlexiblePageData({
      sections: [{
        id: 'benchmarks', type: 'expertise_sla',
        slaBenchmarks: [
          { id: 'legacy', label: 'Response target', value: '< 30 min', progress: 95 },
          { id: 'text', label: 'Quality review', value: '2-step QA', showProgress: false, replacementText: 'Reviewed before delivery.' },
        ],
      }],
    });
    const { container } = render(<MemoryRouter><FlexiblePageRenderer data={data} /></MemoryRouter>);
    expect(container.querySelectorAll('.flexible-sla-track')).toHaveLength(1);
    expect(container.querySelector('.flexible-sla-progress')).toHaveStyle({ width: '95%' });
    expect(screen.getByText('Reviewed before delivery.')).toBeInTheDocument();
    expect(screen.getByText('2-step QA')).toBeInTheDocument();
  });

  test('renders text-only benchmarks and clamps progress values', () => {
    const data = createFlexiblePageData({
      sections: [{
        id: 'benchmarks', type: 'expertise_sla',
        slaBenchmarks: [
          { showProgress: false, replacementText: 'Your delivery commitment.' },
          { label: 'Upper bound', progress: 120 },
          { label: 'Lower bound', progress: -10 },
          { label: 'Hidden bar', showProgress: false, replacementText: '   ' },
        ],
      }],
    });
    const { container } = render(<MemoryRouter><FlexiblePageRenderer data={data} /></MemoryRouter>);
    expect(screen.getByText('Your delivery commitment.')).toBeInTheDocument();
    const bars = container.querySelectorAll('.flexible-sla-progress');
    expect(bars).toHaveLength(2);
    expect(bars[0]).toHaveStyle({ width: '100%' });
    expect(bars[1]).toHaveStyle({ width: '0%' });
  });
});

describe('FlexiblePageRenderer specialist scope headings', () => {
  test('uses editable headings and falls back to the selected tab title', () => {
    const data = createFlexiblePageData({
      sections: [{
        id: 'specialists', type: 'specialist_tabs', specialistScopeLabel: 'Your Team Scope',
        tabs: [
          { id: 'paid', title: 'Paid Media Specialist', scopeTitle: 'Campaign Partner', body: 'Paid campaign support' },
          { id: 'seo', title: 'SEO Specialist', scopeTitle: '   ', body: 'Organic search support' },
        ],
      }],
    });
    render(<MemoryRouter><FlexiblePageRenderer data={data} /></MemoryRouter>);
    expect(screen.getByRole('heading', { name: 'Your Team Scope • Campaign Partner' })).toBeInTheDocument();
    fireEvent.click(screen.getByRole('tab', { name: /SEO Specialist/ }));
    expect(screen.getByRole('heading', { name: 'Your Team Scope • SEO Specialist' })).toBeInTheDocument();
    expect(screen.queryByRole('heading', { name: /Campaign Partner/ })).not.toBeInTheDocument();
  });

  test('preserves the scope heading for older sections without new settings', () => {
    const data = createFlexiblePageData({
      sections: [{ id: 'legacy', type: 'specialist_tabs', tabs: [{ title: 'Web Designer' }] }],
    });
    render(<MemoryRouter><FlexiblePageRenderer data={data} /></MemoryRouter>);
    expect(screen.getByRole('heading', { name: 'Active Specialist Scope • Web Designer' })).toBeInTheDocument();
  });
});


describe('FlexiblePageRenderer SLA layout classes', () => {
  test('updates the left column class when benchmark display changes', () => {
    const section = { id: 'sla', type: 'expertise_sla', slaBenchmarks: [
      { label: 'Response target', progress: 99 },
      { label: 'QA', showProgress: false, replacementText: 'Two reviews' },
    ] };
    const renderPage = (data) => <MemoryRouter><FlexiblePageRenderer data={createFlexiblePageData({ sections: [data] })} /></MemoryRouter>;
    const { container, rerender } = render(renderPage(section));
    expect(container.querySelector('.flexible-expertise-sla-left')).toHaveClass('with-progressbar');
    expect(container.querySelector('.flexible-expertise-sla-left')).not.toHaveClass('without-progressbar');
    rerender(renderPage({ ...section, slaBenchmarks: section.slaBenchmarks.map((item) => ({ ...item, showProgress: false })) }));
    expect(container.querySelector('.flexible-expertise-sla-left')).toHaveClass('without-progressbar');
    expect(container.querySelector('.flexible-expertise-sla-left')).not.toHaveClass('with-progressbar');
    expect(container.querySelector('.flexible-sla-track')).not.toBeInTheDocument();
  });

  test('uses without-progressbar when no benchmarks are displayed', () => {
    const { container } = render(<MemoryRouter><FlexiblePageRenderer data={createFlexiblePageData({ sections: [
      { id: 'sla', type: 'expertise_sla', slaPanelTitle: 'Benchmarks', slaBenchmarks: [{ progress: 99 }] },
    ] })} /></MemoryRouter>);
    expect(container.querySelector('.flexible-expertise-sla-left')).toHaveClass('without-progressbar');
  });
});

describe('FlexiblePageRenderer orange CTA banner', () => {
  test('renders editable text, image and button without changing existing CTA sections', () => {
    const section = { id: 'banner', type: 'cta_banner', title: '<h2>Grow your business together</h2>', body: '<p>Speak to our team.</p>', image: '/images/foot.svg', imageAlt: 'Our mascot', buttonText: 'Start a project', buttonUrl: '/contact?source=banner' };
    const { container, rerender } = render(<MemoryRouter><FlexiblePageRenderer data={createFlexiblePageData({ sections: [section] })} /></MemoryRouter>);
    expect(screen.getByRole('heading', { name: 'Grow your business together' })).toBeInTheDocument();
    expect(screen.getByText('Speak to our team.')).toBeInTheDocument();
    expect(screen.getByRole('img', { name: 'Our mascot' })).toHaveAttribute('src', '/images/foot.svg');
    expect(screen.getByRole('link', { name: 'Start a project' })).toHaveAttribute('href', '/contact?source=banner');
    expect(container.querySelector('.flexible-cta-banner')).toBeInTheDocument();
    rerender(<MemoryRouter><FlexiblePageRenderer data={createFlexiblePageData({ sections: [{ ...section, image: '', buttonUrl: '', type: 'cta' }] })} /></MemoryRouter>);
    expect(container.querySelector('.flexible-cta')).toBeInTheDocument();
    expect(container.querySelector('.flexible-cta-banner')).not.toBeInTheDocument();
  });

  test('supports optional images and uses the contact destination by default', () => {
    const { container, rerender } = render(<MemoryRouter><FlexiblePageRenderer data={createFlexiblePageData({ sections: [
      { id: 'banner', type: 'cta_banner', title: 'Contact us', buttonText: 'Get started' },
    ] })} /></MemoryRouter>);
    expect(screen.queryByRole('img')).not.toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Get started' })).toHaveAttribute('href', '/contact');
    rerender(<MemoryRouter><FlexiblePageRenderer data={createFlexiblePageData({ sections: [{ id: 'empty', type: 'cta_banner', title: '<p><br></p>' }] })} /></MemoryRouter>);
    expect(container.querySelector('.flexible-cta-banner')).not.toBeInTheDocument();
  });
});


describe('FlexiblePageRenderer subscription plan bottom text', () => {
  test('builds the campaign plan structure from separate content fields', () => {
    const { container } = render(<MemoryRouter><FlexiblePageRenderer data={createFlexiblePageData({ sections: [{
      id: 'plans', type: 'subscription_plans', cards: [{
        id: 'launch', title: 'Campaign Launch & Setup',
        planDescriptionTitle: 'Best For', body: '<p>Businesses launching a new PPC campaign.</p>',
        idealForLabel: 'Project Scope', idealFor: '<p>A defined <strong>setup project</strong>.</p>',
        includedSupportTitle: 'Included Support:', deliverables: ['Campaign strategy & structure', 'Targeting and ad setup'],
        planBenefitTitle: 'Primary Benefit', planAdditionalContent: '<p>Launch with a clearer campaign foundation.</p>',
        planButtonText: 'Discuss Your Campaign Launch', planButtonUrl: '/contact',
      }],
    }] })} /></MemoryRouter>);
    const article = container.querySelector('article');
    expect(article.children[0]).toHaveTextContent('Campaign Launch & Setup');
    expect(article.children[1]).toHaveClass('flexible-subscription-plan-description');
    expect(article.children[1]).toHaveTextContent('Best For');
    expect(article.children[2]).toHaveTextContent('Project Scope');
    expect(screen.getByText('setup project').tagName).toBe('STRONG');
    expect(article.children[3]).toHaveTextContent('Included Support:');
    expect(article.children[4].querySelector('.top-text-bold')).toHaveTextContent('Primary Benefit');
    expect(article.children[4].querySelector('.bottom-para-text')).toHaveTextContent('Launch with a clearer campaign foundation.');
    expect(screen.getByRole('link', { name: /Discuss Your Campaign Launch/ })).toHaveAttribute('href', '/contact');
  });

  test('preserves previously saved custom benefit HTML without adding duplicate headings', () => {
    const { container } = render(<MemoryRouter><FlexiblePageRenderer data={createFlexiblePageData({ sections: [{
      id: 'plans', type: 'subscription_plans', cards: [{ id: 'legacy', title: '<h3>Legacy Plan</h3>',
        body: '<p><b>Best For</b> Existing clients</p>',
        planAdditionalContent: '<div class="flexible-subscription-plan-description-bottom"><b><span class="top-text-bold">Primary Benefit</span></b><p>Existing benefit</p></div>',
      }],
    }] })} /></MemoryRouter>);
    expect(screen.getAllByText('Primary Benefit')).toHaveLength(1);
    expect(screen.getAllByText('Best For')).toHaveLength(1);
    expect(container.querySelectorAll('h3 h3')).toHaveLength(0);
  });

  test('renders section text below the plan grid and hides an empty editor value', () => {
    const section = { id: 'plans', type: 'subscription_plans', cards: [{ id: 'basic', title: 'Basic', planFooterNote: 'Scope agreed before work begins.' }], cardBottomContent: '<p>Need a custom plan? <a href="/contact">Contact our team.</a></p>' };
    const renderPage = (value) => <MemoryRouter><FlexiblePageRenderer data={createFlexiblePageData({ sections: [value] })} /></MemoryRouter>;
    const { container, rerender } = render(renderPage(section));
    const bottom = container.querySelector('.flexible-subscription-plans-bottom-text');
    expect(container.querySelector('.flexible-subscription-plan-grid').nextElementSibling).toBe(bottom);
    expect(screen.getByRole('link', { name: 'Contact our team.' })).toHaveAttribute('href', '/contact');
    expect(screen.getByText('Scope agreed before work begins.')).toBeInTheDocument();
    rerender(renderPage({ ...section, cardBottomContent: '<p><br></p>' }));
    expect(container.querySelector('.flexible-subscription-plans-bottom-text')).not.toBeInTheDocument();
  });
});
