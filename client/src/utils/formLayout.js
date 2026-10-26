const spans = { full: 12, half: 6, third: 4, quarter: 3 };

// Explicit positions preserve field order and intentional row breaks without
// filling gaps in earlier rows. Mobile CSS resets these positions to one column.
export function layoutFormFields(fields) {
  let row = 1;
  let used = 0;
  return fields.map((field) => {
    const span = Object.hasOwn(spans, field.width) ? spans[field.width] : 12;
    if ((field.startNewRow && used > 0) || used + span > 12) {
      row++;
      used = 0;
    }
    const placement = { field, row, column: used + 1, span };
    used += span;
    return placement;
  });
}
