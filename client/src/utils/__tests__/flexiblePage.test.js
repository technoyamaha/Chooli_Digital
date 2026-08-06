import { describe, expect, it } from 'vitest';
import { getImageUrl, hasDisplayContent } from '../flexiblePage';

describe('flexible page display guards', () => {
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
});
