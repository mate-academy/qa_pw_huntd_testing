// Open the sign up page and send the form.
export async function openAndSignUp(signUpPage, user) {
  await signUpPage.open();
  await signUpPage.signUp(user);
}
