export async function openAndSignIn(signInPage, user) {
  await signInPage.open();
  await signInPage.signIn(user);
}
