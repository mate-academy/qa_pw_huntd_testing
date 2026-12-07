/** Открыть страницу, выйти и проверить, что повторное открытие ведёт на вход. */
export async function signOut(screen) {
  await screen.open();
  await screen.assertOpened();
  await screen.header.signOut();
  await screen.open();
  await screen.assertRedirectedToSignIn();
}
