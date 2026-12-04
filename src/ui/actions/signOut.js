/** Открыть страницу, выйти и проверить, что повторное открытие ведёт на вход. */
export async function signOut(page) {
  await page.open();
  await page.assertOpened();
  await page.header.signOut();
  await page.open();
  await page.assertRedirectedToSignIn();
}
