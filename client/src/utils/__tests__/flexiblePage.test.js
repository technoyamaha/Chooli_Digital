import { describe, expect, it } from 'vitest';
import {
  createFlexibleCard,
  createFlexibleSubscriptionPlan,
  createFlexibleBenchmark,
  createFlexibleComparisonItem,
  createFlexibleSection,
  createFlexibleTestimonial,
  getFlexiblePageText,
  getImageUrl,
  getHeroHeadlineHtml,
  hasLeadingHero,
  hasDisplayContent,
  parseFlexiblePageContent,
  serializeFlexiblePageContent,
} from '../flexiblePage';

describe('flexible page display guards', () => {
  it('creates plans with the campaign card headings and retains their content on save', () => {
    const plan = createFlexibleSubscriptionPlan();
    expect(plan).toMatchObject({ planDescriptionTitle: 'Best For', idealForLabel: 'Project Scope', planBenefitTitle: 'Primary Benefit' });
    const data = parseFlexiblePageContent(serializeFlexiblePageContent({ sections: [{ type: 'subscription_plans', cards: [plan] }] }));
    expect(data.sections[0].cards[0]).toEqual(plan);
    expect(getFlexiblePageText(data)).toContain('Primary Benefit');
  });
  it('combines legacy hero headlines without losing the highlighted line', () => {
    expect(getHeroHeadlineHtml({ title: 'Build & Grow', heroAccentTitle: 'Better Online' }))
      .toBe('<h1>Build &amp; Grow <span style="color: #ff671b; display: block;">Better Online</span></h1>');
    expect(getHeroHeadlineHtml({ title: '<h1>Build <em>better</em></h1>', heroAccentTitle: '' }))
      .toBe('<h1>Build <em>better</em></h1>');
    expect(getHeroHeadlineHtml({ title: '<p><br></p>' })).toBe('');
  });

  it('recognizes a hero only when it leads the page', () => {
    expect(hasLeadingHero({ sections: [{ type: 'hero' }, { type: 'cards' }] })).toBe(true);
    expect(hasLeadingHero({ sections: [{ type: 'cards' }, { type: 'hero' }] })).toBe(false);
    expect(hasLeadingHero({ sections: [] })).toBe(false);
  });

  it('clears the previously prefilled hero image when loading older flexible pages', () => {
    const data = parseFlexiblePageContent(JSON.stringify({
      layout: 'flexible',
      sections: [{ id: 'hero', type: 'hero', heroBackgroundImage: '/images/main-banner.png' }],
    }));
    expect(data.sections[0].heroBackgroundImage).toBe('');
  });

  it('includes hero headline and trust points in page text', () => {
    expect(getFlexiblePageText({ sections: [{
      type: 'hero',
      title: 'Ready to scale',
      heroAccentTitle: 'Your agency?',
      heroTrustPoints: ['Confidential support'],
    }] })).toContain('Ready to scale Your agency? Confidential support');
  });

  it.each(['', '   ', '&nbsp;', '<p><br></p>', '<div> &nbsp; </div>'])(
    'treats %j as empty content',
    (value) => {
      expect(hasDisplayContent(value)).toBe(false);
    },
  );

  it('accepts visible text and ignores whitespace-only image values', () => {
    expect(hasDisplayContent('<p>Visible content</p>')).toBe(true);
    expect(getImageUrl('  ')).toBe('');
  });

  it('creates agency card fields and includes their labels in searchable page text', () => {
    expect(createFlexibleCard()).toMatchObject({
      badge: '',
      footerLabel: '',
      linkUrl: '',
      calloutTitle: '',
      calloutBody: '',
      subtitle: '',
      deliverablesTitle: '',
      deliverables: [],
      footerMeta: '',
      idealFor: '',
      idealForLabel: 'Ideal For:',
      includedSupportTitle: 'Included Support:',
      planAdditionalContent: '',
      planButtonText: '',
      planButtonUrl: '',
      planFooterNote: '',
      featured: false,
    });

    expect(
      getFlexiblePageText({
        sections: [{ cards: [{ badge: 'Confidentiality First', footerLabel: 'Agency Pillar 01' }] }],
      }),
    ).toContain('Confidentiality First Agency Pillar 01');
  });

  it('includes workflow callout content in searchable page text', () => {
    expect(
      getFlexiblePageText({
        sections: [{ cards: [{ calloutTitle: 'Deliverable Action', calloutBody: 'Clean files' }] }],
      }),
    ).toContain('Deliverable Action Clean files');
  });

  it('includes structured service scope content in searchable page text', () => {
    expect(
      getFlexiblePageText({
        sections: [{
          cards: [{
            subtitle: 'Organic Search Fulfillment',
            deliverablesTitle: 'Core Deliverables',
            deliverables: ['Technical audits', 'Keyword research'],
            footerMeta: '5-Day Sprints',
          }],
        }],
      }),
    ).toContain(
      'Organic Search Fulfillment Core Deliverables 5-Day Sprints Technical audits Keyword research',
    );
  });

  it('creates and indexes the managed service scope CTA fields', () => {
    expect(createFlexibleSection('cards')).toMatchObject({
      serviceCtaTitle: '',
      serviceCtaText: '',
      serviceCtaButtonText: '',
      serviceCtaButtonUrl: '',
    });

    expect(
      getFlexiblePageText({
        sections: [{
          serviceCtaTitle: 'Need a custom scope?',
          serviceCtaText: 'We customize deliverables.',
          serviceCtaButtonText: 'Request Scope',
        }],
      }),
    ).toContain('Need a custom scope? We customize deliverables. Request Scope');
  });

  it('creates comparison rows and includes comparison content in searchable page text', () => {
    expect(createFlexibleComparisonItem()).toMatchObject({ title: '', body: '' });

    expect(
      getFlexiblePageText({
        sections: [{
          comparisonLeftTitle: 'Without a partner',
          comparisonRightItems: [{ title: 'Increase capacity', body: 'Scale delivery' }],
        }],
      }),
    ).toContain('Without a partner Increase capacity Scale delivery');
  });

  it('includes specialist tab labels and experience in searchable page text', () => {
    expect(
      getFlexiblePageText({
        sections: [{
          tabs: [{
            title: 'SEO Specialist',
            subtitle: 'Dedicated Pod',
            body: 'Technical audits',
            footerMeta: '6+ Years Experience',
          }],
        }],
      }),
    ).toContain('SEO Specialist Dedicated Pod Technical audits 6+ Years Experience');
  });

  it('creates and indexes generic SLA benchmarks', () => {
    expect(createFlexibleBenchmark()).toMatchObject({
      label: '',
      value: '',
      progress: 100,
      color: 'orange',
    });

    expect(
      getFlexiblePageText({
        sections: [{
          slaPanelTitle: 'Service Benchmarks',
          slaBadge: '99% On Time',
          slaButtonText: 'Start a Project',
          slaBenchmarks: [{ label: 'Average Response', value: '< 15 Minutes' }],
        }],
      }),
    ).toContain('Service Benchmarks 99% On Time Start a Project Average Response < 15 Minutes');
  });

  it('includes subscription plan content in searchable page text', () => {
    expect(
      getFlexiblePageText({
        sections: [{
          cards: [{
            idealFor: 'Growing teams',
            planButtonText: 'Discuss Requirements',
            planFooterNote: 'Custom quote',
            deliverables: ['Dedicated support'],
          }],
        }],
      }),
    ).toContain('Growing teams Discuss Requirements Custom quote Dedicated support');
  });

  it('creates and indexes testimonial cards', () => {
    expect(createFlexibleTestimonial()).toMatchObject({
      quote: '',
      author: '',
      rating: 5,
      metric: '',
    });

    expect(
      getFlexiblePageText({
        sections: [{
          testimonials: [{
            quote: 'Excellent support',
            author: 'Alex Smith',
            role: 'Founder',
            company: 'Example Co',
            industry: 'Technology',
            metric: '+20% Growth',
          }],
        }],
      }),
    ).toContain('Excellent support Alex Smith Founder Example Co Technology +20% Growth');
  });
});


describe('flexible page SLA and specialist settings', () => {
  it('preserves display settings through save and load', () => {
    const section = createFlexibleSection('expertise_sla');
    section.slaBenchmarks = [{ ...createFlexibleBenchmark(), showProgress: false, replacementText: 'Reviewed by our team' }];
    section.specialistScopeLabel = 'Team Scope';
    section.tabs = [{ ...createFlexibleCard(), title: 'Tab title', scopeTitle: 'Custom role' }];
    const loaded = parseFlexiblePageContent(serializeFlexiblePageContent({ sections: [section] }));
    expect(loaded.sections[0]).toEqual(section);
    expect(createFlexibleBenchmark()).toMatchObject({ showProgress: true, replacementText: '' });
  });

  it('includes scope overrides and visible replacement text in page text', () => {
    const section = {
      specialistScopeLabel: 'Our Experts',
      tabs: [{ title: 'Paid Media Specialist', scopeTitle: 'Campaign Partner' }],
      slaBenchmarks: [
        { showProgress: false, replacementText: 'Reviewed before delivery' },
        { showProgress: true, replacementText: 'Hidden draft text' },
      ],
    };
    const text = getFlexiblePageText({ sections: [section] });
    expect(text).toContain('Our Experts');
    expect(text).toContain('Campaign Partner');
    expect(text).toContain('Reviewed before delivery');
    expect(text).not.toContain('Hidden draft text');
  });
});
