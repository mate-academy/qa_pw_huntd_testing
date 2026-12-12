// Open the sign in page and send the email with the password.
export async function openAndSignIn(signInPage, user) {
  await signInPage.open();
  await signInPage.signIn(user);
}
