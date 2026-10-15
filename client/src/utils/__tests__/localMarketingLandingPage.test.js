import { describe, expect, it } from 'vitest';
import { createLocalMarketingLandingSections, insertLocalMarketingLandingSections } from '../localMarketingLandingPage';
import { createFlexiblePageData, parseFlexiblePageContent, serializeFlexiblePageContent } from '../flexiblePage';

describe('local marketing landing page preset', () => {
  it('inserts the complete editable page and preserves existing content and page settings', () => {
    const existing = { id: 'existing', type: 'text_media', title: 'Keep this content' };
    const original = createFlexiblePageData({ pageClass: 'original', schemaMarkup: 'schema', sections: [existing] });
    const snapshot = JSON.stringify(original);
    const result = insertLocalMarketingLandingSections(original, 0);
    expect(result.sections).toHaveLength(15);
    expect(result.sections[0]).toMatchObject({ type: 'hero', heroLayout: 'lead_form' });
    expect(result.sections[14]).toBe(existing);
    expect(result.pageClass).toBe('original');
    expect(result.schemaMarkup).toBe('schema');
    expect(JSON.stringify(original)).toBe(snapshot);
    expect(parseFlexiblePageContent(serializeFlexiblePageContent(result))).toEqual(result);
  });

  it('appends by default and can insert between existing sections', () => {
    const before = { id: 'before' };
    const after = { id: 'after' };
    const data = { sections: [before, after] };
    expect(insertLocalMarketingLandingSections(data).sections.slice(0, 2)).toEqual([before, after]);
    const inserted = insertLocalMarketingLandingSections(data, 1).sections;
    expect(inserted[0]).toBe(before);
    expect(inserted.at(-1)).toBe(after);
  });

  it('creates fresh section, item and form IDs on repeated insertion', () => {
    const first = createLocalMarketingLandingSections();
    const second = createLocalMarketingLandingSections();
    const ids = [...first, ...second].flatMap((section) => [section.id, ...(section.cards || []).map((item) => item.id), ...(section.faqs || []).map((item) => item.id), ...(section.testimonials || []).map((item) => item.id)]);
    expect(new Set(ids).size).toBe(ids.length);
    expect(first[0].formAnchor).not.toBe(second[0].formAnchor);
    expect(first[0].buttonUrl).toBe(`#${first[0].formAnchor}`);
    expect(first.some((section) => section.type === 'lead_form')).toBe(true);
    expect(first.find((section) => section.type === 'faq').faqs).toHaveLength(7);
  });
});
