// Open the candidate contacts, fill the passed fields and save.
export async function saveContacts(contacts, { firstName, lastName, linkedin } = {}) {
  await contacts.open();
  await contacts.form.fill({ firstName, lastName, linkedin });
  await contacts.form.save();
}
