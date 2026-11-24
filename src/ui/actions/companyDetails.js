/** Открыть профиль рекрутера, заполнить переданные поля и нажать Save and continue. */
export async function saveCompanyDetails(profile, { role, company } = {}) {
  await profile.open();

  if (role !== undefined) {
    await profile.form.fillRole(role);
  }

  if (company !== undefined) {
    await profile.form.fillCompany(company);
  }

  await profile.form.save();
}
