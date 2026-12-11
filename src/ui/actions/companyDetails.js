/** Открыть профиль рекрутера, заполнить переданные поля и нажать Save and continue. */
export async function saveCompanyDetails(profile, { role, company } = {}) {
  await profile.open();
  await profile.form.fill({ role, company });
  await profile.form.save();
}
