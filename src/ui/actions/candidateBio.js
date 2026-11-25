/** Открыть Bio, заполнить переданные поля и нажать Save and continue. */
export async function saveBio(bio, { achievements, expectations } = {}) {
  await bio.open();

  if (achievements !== undefined) {
    await bio.form.fillAchievements(achievements);
  }

  if (expectations !== undefined) {
    await bio.form.fillExpectations(expectations);
  }

  await bio.form.save();
}
