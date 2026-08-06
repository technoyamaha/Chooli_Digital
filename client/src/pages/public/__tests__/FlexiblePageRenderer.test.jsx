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
