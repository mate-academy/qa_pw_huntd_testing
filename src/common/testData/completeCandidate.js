import { ROLE, SKILLS, VALID_PROFILE } from './candidateProfile';
import { ACHIEVEMENTS, WORK_EXPECTATIONS } from './candidateBio';
import { FIRST_NAME, LAST_NAME, LINKEDIN } from './candidateContacts';
import {
  BERLIN,
  ENGLISH_LEVEL,
  EXPERIENCE,
  VALID_EXPECTATIONS,
  formatPreviewSalary,
} from './jobExpectations';
import { MONTHS, WORK, period } from './workExperience';

/**
 * Свежий набор данных полного кандидата.
 * Почта и пароль сюда не входят: их каждый раз создаёт UserBuilder.
 * overrides заменяет поля шага: { bio: { achievements: '...' } }.
 * request уходит в API, saved остаётся на пользователе для проверок превью.
 */
export function buildCompleteCandidate(overrides = {}) {
  const roleRequest = {
    position: VALID_PROFILE.position,
    specializationsIds: [...VALID_PROFILE.specializationsIds],
    technologiesIds: [...VALID_PROFILE.technologiesIds],
    ...overrides.role,
  };
  const expectationsRequest = {
    salary: VALID_EXPECTATIONS.salary,
    jobExperienceId: VALID_EXPECTATIONS.jobExperienceId,
    englishLevelId: VALID_EXPECTATIONS.englishLevelId,
    cities: VALID_EXPECTATIONS.cities.map((city) => ({ ...city })),
    employmentLocationsIds: [...VALID_EXPECTATIONS.employmentLocationsIds],
    ...overrides.expectations,
  };
  const month = MONTHS.indexOf(WORK.month) + 1;
  const experienceRequest = {
    title: WORK.role,
    companyName: WORK.company,
    description: WORK.description,
    startDate: `${WORK.year}-${month}`,
    endDate: null,
    ...overrides.experience,
  };
  const bioRequest = {
    achievements: ACHIEVEMENTS,
    workExpectations: WORK_EXPECTATIONS,
    ...overrides.bio,
  };
  const contactsRequest = {
    firstName: FIRST_NAME,
    lastName: LAST_NAME,
    linkedinUrl: LINKEDIN,
    ...overrides.contacts,
  };

  return {
    role: {
      request: roleRequest,
      saved: {
        ...roleRequest,
        specializationsIds: [...roleRequest.specializationsIds],
        technologiesIds: [...roleRequest.technologiesIds],
        roleName: ROLE.frontend,
        skills: SKILLS.slice(0, roleRequest.technologiesIds.length),
        slug: slugOf(roleRequest.position),
      },
    },
    expectations: {
      request: expectationsRequest,
      saved: {
        ...expectationsRequest,
        cities: expectationsRequest.cities.map((city) => ({ ...city })),
        employmentLocationsIds: [...expectationsRequest.employmentLocationsIds],
        salaryLabel: formatPreviewSalary(expectationsRequest.salary),
        experienceLabel: EXPERIENCE,
        englishLabel: ENGLISH_LEVEL,
        locationLabel: `${BERLIN.cityCountryName}, ${BERLIN.cityName}`,
        employmentLabel: 'Remotely',
      },
    },
    bio: {
      request: bioRequest,
      saved: { ...bioRequest },
    },
    experience: {
      request: experienceRequest,
      saved: {
        ...experienceRequest,
        periodLabel: period(WORK.month, WORK.year),
      },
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

function slugOf(position) {
  return position.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
}
