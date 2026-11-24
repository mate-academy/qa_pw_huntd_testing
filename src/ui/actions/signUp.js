/** Открыть страницу регистрации и отправить форму. */
export async function openAndSignUp(signUpPage, user) {
  await signUpPage.open();
  await signUpPage.signUp(user);
}
