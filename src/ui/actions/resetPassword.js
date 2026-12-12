// Open the password reset and send the code. Without email, an empty form is sent.
export async function requestPasswordReset(forgotPasswordPage, email) {
  await forgotPasswordPage.open();

  if (email !== undefined) {
    await forgotPasswordPage.fillEmail(email);
  }

  await forgotPasswordPage.sendCode();
}
