// Open the candidate profile, fill the passed fields and click Save and continue.
export async function saveProfileInformation(profile, { position, roles = [], skills = [] } = {}) {
  await profile.open();

  if (position !== undefined) {
    await profile.form.fillPosition(position);
  }

  for (const role of roles) {
    await profile.form.selectRole(role);
  }

  for (const skill of skills) {
    await profile.form.selectSkill(skill);
  }

  await profile.form.save();
}
