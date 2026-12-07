export function escapeRegExp(value) {
  return String(value).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

/** Блок поля по id инпута: label[for] и его родитель. */
export function field(page, inputId) {
  return page.locator(`[for="${inputId}"]`).locator('..');
}

export function fieldError(page, inputId, text) {
  return field(page, inputId)
    .locator('[class*=FormField_metaBlock]')
    .filter({ hasText: new RegExp(`^${escapeRegExp(text)}$`) });
}

/** Ошибка в уже найденном блоке, без привязки к id. */
export function metaError(root, text) {
  return root
    .locator('[class*=FormField_metaBlock]')
    .filter({ hasText: new RegExp(`^${escapeRegExp(text)}$`) });
}
