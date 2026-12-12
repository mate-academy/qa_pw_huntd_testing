import { FIRST_NAME, LAST_NAME, LINKEDIN } from './candidateContacts';
import { DEFAULT_COMPANY } from './recruiterCompany';

/**
 * A fresh set of recruiter data: company and contacts.
 * Email and password do not go here: they are created by UserBuilder each time.
 * overrides replaces the step fields: { company: { companyName } }.
 * request goes to API, saved remains on the user for preview checks.
 */
export function buildCompleteRecruiter(overrides = {}) {
  const companyRequest = {
    ...DEFAULT_COMPANY,
    ...overrides.company,
  };
  const contactsRequest = {
    firstName: FIRST_NAME,
    lastName: LAST_NAME,
    linkedinUrl: LINKEDIN,
    ...overrides.contacts,
  };

  return {
    company: {
      request: companyRequest,
      saved: { ...companyRequest },
    },
    contacts: {
      request: contactsRequest,
      saved: {
        ...contactsRequest,
        name: `${contactsRequest.firstName} ${contactsRequest.lastName}`,
      },
    },
  };
}
