// Open the page, sign out and check that the repeated opening leads to the sign in.
export async function signOut(screen) {
  await screen.open();
  await screen.assertOpened();
  await screen.header.signOut();
  await screen.open();
  await screen.assertRedirectedToSignIn();
}
