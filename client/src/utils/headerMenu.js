// Pages are published header entries, already sorted by their existing priority.
// Missing ancestors stay hidden instead of promoting children to the root.
export function buildPageNavigation(pages, parentId = null, ancestors = new Set()) {
  return pages.filter((page) => String(page.parentId || '') === String(parentId || ''))
    .filter((page) => !ancestors.has(String(page.id)))
    .map((page) => ({
      id: page.id,
      label: page.title,
      href: `/${page.slug}`,
      children: buildPageNavigation(pages, page.id, new Set([...ancestors, String(page.id)])),
    }));
}
