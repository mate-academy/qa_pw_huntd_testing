export async function saveContacts(contacts, { firstName, lastName, linkedin } = {}) {
  await contacts.open();
  await contacts.form.fill({ firstName, lastName, linkedin });
  await contacts.form.save();
}
