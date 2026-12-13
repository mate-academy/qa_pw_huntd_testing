export function escapeRegExp(value) {
  return String(value).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

export function field(page, inputId) {
  return page.locator(`[for="${inputId}"]`).locator('..');
}

export function fieldError(page, inputId, text) {
  return field(page, inputId)
    .locator('[class*=FormField_metaBlock]')
    .filter({ hasText: new RegExp(`^${escapeRegExp(text)}$`) });
}

export function metaError(root, text) {
  return root
    .locator('[class*=FormField_metaBlock]')
    .filter({ hasText: new RegExp(`^${escapeRegExp(text)}$`) });
}
