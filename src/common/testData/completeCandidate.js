import { ROLE_NAME_BY_ID, VALID_PROFILE, skillName } from './candidateProfile';
import { ACHIEVEMENTS, WORK_EXPECTATIONS } from './candidateBio';
import { FIRST_NAME, LAST_NAME, LINKEDIN } from './candidateContacts';
import {
  EMPLOYMENT_ID,
  ENGLISH_ID,
  ENGLISH_LEVEL,
  EXPERIENCE,
  EXPERIENCE_ID,
  VALID_EXPECTATIONS,
  formatPreviewSalary,
} from './jobExpectations';
import { MONTHS, WORK, period } from './workExperience';

const EXPERIENCE_LABEL = {
  [EXPERIENCE_ID.threeToFive]: EXPERIENCE,
};

const ENGLISH_LABEL = {
  [ENGLISH_ID.upperIntermediate]: ENGLISH_LEVEL,
};

const EMPLOYMENT_LABEL = {
  [EMPLOYMENT_ID.remote]: 'Remotely',
};

/**
 * A fresh set of complete candidate data.
 * Email and password do not go here: they are created by UserBuilder each time.
 * overrides replaces the step fields: { bio: { achievements: '...' } }.
 * request goes to API, saved remains on the user for preview checks.
 */
export function buildCompleteCandidate(overrides = {}) {
  const roleRequest = {
    position: VALID_PROFILE.position,
    specializationsIds: [...VALID_PROFILE.specializationsIds],
    technologiesIds: [...VALID_PROFILE.technologiesIds],
    ...overrides.role,
  };
  const { monthly, ...expectationOverrides } = overrides.expectations ?? {};
  const expectationsRequest = {
    salary: VALID_EXPECTATIONS.salary,
    jobExperienceId: VALID_EXPECTATIONS.jobExperienceId,
    englishLevelId: VALID_EXPECTATIONS.englishLevelId,
    cities: VALID_EXPECTATIONS.cities.map((city) => ({ ...city })),
    employmentLocationsIds: [...VALID_EXPECTATIONS.employmentLocationsIds],
    ...expectationOverrides,
  };
  const startMonth = overrides.experience?.startMonth ?? WORK.month;
  const startYear = overrides.experience?.startYear ?? WORK.year;

  if (overrides.experience?.startDate && overrides.experience.startMonth === undefined) {
    throw new Error('Pass startMonth and startYear together with experience.startDate');
  }

  const experienceOverrides = { ...(overrides.experience ?? {}) };

  delete experienceOverrides.startMonth;
  delete experienceOverrides.startYear;
  const experienceRequest = {
    title: WORK.role,
    companyName: WORK.company,
    description: WORK.description,
    startDate: startDateOf(startMonth, startYear),
    endDate: null,
    ...experienceOverrides,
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
        roleName: roleNameOf(roleRequest.specializationsIds),
        skills: roleRequest.technologiesIds.map(skillName),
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
        experienceLabel: labelOf(EXPERIENCE_LABEL, expectationsRequest.jobExperienceId, 'job experience'),
        englishLabel: labelOf(ENGLISH_LABEL, expectationsRequest.englishLevelId, 'English level'),
        locationLabel: locationLabelOf(expectationsRequest.cities),
        employmentLabel: employmentLabelOf(expectationsRequest.employmentLocationsIds),
        monthly: monthly ?? true,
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
        startMonth,
        startYear,
        periodLabel: period(startMonth, startYear),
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

function startDateOf(month, year) {
  const monthNumber = MONTHS.indexOf(month) + 1;

  if (!monthNumber) {
    throw new Error(`Unknown month ${month}`);
  }

  return `${year}-${monthNumber}`;
}

function labelOf(map, id, what) {
  if (!Object.prototype.hasOwnProperty.call(map, id)) {
    throw new Error(`No ${what} label for id ${id}`);
  }

  return map[id];
}

function roleNameOf(ids) {
  if (ids.length !== 1) {
    throw new Error(`Preview role label expects one specialization, received ${ids.length}`);
  }

  return labelOf(ROLE_NAME_BY_ID, ids[0], 'role');
}

function locationLabelOf(cities) {
  const city = cities[0];

  if (!city) {
    throw new Error('Expectations need a city to label the preview');
  }

  return `${city.cityCountryName}, ${city.cityName}`;
}

function employmentLabelOf(ids) {
  if (ids.length !== 1) {
    throw new Error(`No employment label for ids ${ids.join(', ')}`);
  }

  return labelOf(EMPLOYMENT_LABEL, ids[0], 'employment');
}
