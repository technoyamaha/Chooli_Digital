function descendantPageIds(pages, pageId) {
  const excluded = new Set([String(pageId)]);
  let changed = true;
  while (changed) {
    changed = false;
    for (const page of pages) {
      if (page.parentId && excluded.has(String(page.parentId)) && !excluded.has(String(page.id))) {
        excluded.add(String(page.id));
        changed = true;
      }
    }
  }
  return excluded;
}

async function assertPageParent(Page, parentId, pageId) {
  const fail = (message) => { throw Object.assign(new Error(message), { statusCode: 400 }); };
  const visited = new Set(pageId ? [String(Number(pageId))] : []);
  let currentId = parentId;
  while (currentId) {
    if (!/^\d+$/.test(String(currentId)) || !Number.isSafeInteger(Number(currentId)) || Number(currentId) < 1) fail('Choose a valid parent page.');
    const key = String(Number(currentId));
    if (visited.has(key)) fail('A page cannot be its own parent or be placed under one of its descendants.');
    visited.add(key);
    const parent = await Page.findByPk(Number(currentId), { attributes: ['id', 'parentId'] });
    if (!parent) fail('Selected parent page does not exist.');
    currentId = parent.parentId;
  }
}
module.exports = { descendantPageIds, assertPageParent };
