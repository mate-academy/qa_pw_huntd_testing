/** Открыть страницу входа и отправить email с паролем. */
export async function openAndSignIn(signInPage, user) {
  await signInPage.open();
  await signInPage.signIn(user);
}
