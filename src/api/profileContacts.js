import { expect } from '../common/helpers/pw';
import { UPDATE_CONTACTS } from './constants/queries/profileContactsQueries';

export async function updateProfileContacts(api, variables = {}) {
  return api.step('Update profile contacts', () => api.graphql(UPDATE_CONTACTS, variables));
}

export function assertProfileContactsSaved(api, { status, body }, { firstName, lastName, linkedinUrl }) {
  api.assertSucceeded(status, body);

  const user = api.payloadOf(body, 'updateProfileContacts');

  expect(user.firstName).toBe(firstName);
  expect(user.lastName).toBe(lastName);

  if (linkedinUrl !== undefined) {
    expect(user.linkedinUrl).toBe(linkedinUrl);
  }
}
