export async function signOut(screen) {
  await screen.open();
  await screen.assertOpened();
  await screen.header.signOut();
  await screen.open();
  await screen.assertRedirectedToSignIn();
}
