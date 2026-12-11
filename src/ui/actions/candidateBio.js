/** Открыть Bio, заполнить переданные поля и нажать Save and continue. */
export async function saveBio(bio, { achievements, expectations } = {}) {
  await bio.open();
  await bio.form.fill({ achievements, expectations });
  await bio.form.save();
}
