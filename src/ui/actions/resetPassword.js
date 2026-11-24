/** Открыть восстановление пароля и отправить код. Без email уходит пустая форма. */
export async function requestPasswordReset(forgotPasswordPage, email) {
  await forgotPasswordPage.open();

  if (email !== undefined) {
    await forgotPasswordPage.fillEmail(email);
  }

  await forgotPasswordPage.sendCode();
}
