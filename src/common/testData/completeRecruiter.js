import { FIRST_NAME, LAST_NAME, LINKEDIN } from './candidateContacts';
import { DEFAULT_COMPANY } from './recruiterCompany';

/**
 * Свежий набор данных рекрутера: компания и контакты.
 * Почта и пароль сюда не входят: их каждый раз создаёт UserBuilder.
 * overrides заменяет поля шага: { company: { companyName } }.
 * request уходит в API, saved остаётся на пользователе для проверок.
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
