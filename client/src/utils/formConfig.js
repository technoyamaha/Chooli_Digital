export function parseFormConfig(value) {
  for (let depth = 0; typeof value === 'string' && depth < 3; depth++) {
    try { value = JSON.parse(value); } catch { return null; }
  }
  return value && typeof value === 'object' && !Array.isArray(value) ? value : null;
}

export function formForEditing(form) {
  const config = parseFormConfig(form?.config);
  if (!config || !Array.isArray(config.fields)
      || config.fields.some((field) => !field || typeof field !== 'object'
        || (field.options != null && !Array.isArray(field.options))
        || (field.accept != null && !Array.isArray(field.accept)))
      || !config.email || typeof config.email !== 'object' || Array.isArray(config.email)) {
    throw new Error('The saved form configuration is incomplete or invalid. Please check the stored configuration before editing.');
  }
  return { ...form, config };
}
