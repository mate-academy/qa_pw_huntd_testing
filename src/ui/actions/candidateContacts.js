/** Открыть контакты кандидата, заполнить переданные поля и сохранить. */
export async function saveContacts(contacts, { firstName, lastName, linkedin } = {}) {
  await contacts.open();

  if (firstName !== undefined) {
    await contacts.form.fillFirstName(firstName);
  }

  if (lastName !== undefined) {
    await contacts.form.fillLastName(lastName);
  }

  if (linkedin !== undefined) {
    await contacts.form.fillLinkedin(linkedin);
  }

  await contacts.form.save();
}
