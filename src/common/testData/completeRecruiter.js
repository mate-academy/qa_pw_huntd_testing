import { FIRST_NAME, LAST_NAME, LINKEDIN } from './candidateContacts';
import { DEFAULT_COMPANY } from './recruiterCompany';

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
