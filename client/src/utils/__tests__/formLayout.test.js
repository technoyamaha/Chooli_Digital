import { describe, expect, it } from 'vitest';
import { layoutFormFields } from '../formLayout';

const positions = (fields) => layoutFormFields(fields).map(({ row, column, span }) => [row, column, span]);
describe('Form field rows', () => {
  it('places two half-width fields in row one and a full-width field in row two', () => {
    expect(positions([{ width: 'half' }, { width: 'half' }, { width: 'full' }])).toEqual([[1, 1, 6], [1, 7, 6], [2, 1, 12]]);
  });
  it('honors explicit row breaks without filling gaps in previous rows', () => {
    expect(positions([{ width: 'half' }, { width: 'half', startNewRow: true }, { width: 'half' }])).toEqual([[1, 1, 6], [2, 1, 6], [2, 7, 6]]);
  });
  it('defaults older fields to full width', () => {
    expect(positions([{}, {}, { width: 'invalid' }])).toEqual([[1, 1, 12], [2, 1, 12], [3, 1, 12]]);
  });
  it('wraps mixed widths before they exceed the row', () => {
    expect(positions([{ width: 'third' }, { width: 'third' }, { width: 'half' }, { width: 'quarter' }])).toEqual([[1, 1, 4], [1, 5, 4], [2, 1, 6], [2, 7, 3]]);
  });
  it('does not add an empty row when the first field starts a row', () => {
    expect(positions([{ width: 'quarter', startNewRow: true }])).toEqual([[1, 1, 3]]);
  });
});
