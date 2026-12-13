export const SALARY = '80000';

export const EXPERIENCE = '3-5 years';

export const ENGLISH_LEVEL = 'Upper intermediate';

export const CITY = 'Berlin';

const MIN_MONTHLY_SALARY = 200;

export function formatSalary(amount) {
  return String(amount).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
}

export function formatPreviewSalary(monthly) {
  const thousands = (monthly * 12) / 1000;
  const compact = String(thousands).replace(/\.0$/, '');

  return `$${compact}k ($${monthly} / month)`;
}

export const EXPERIENCE_ID = {
  threeToFive: 3,
};

export const ENGLISH_ID = {
  upperIntermediate: 4,
};

export const EMPLOYMENT_ID = {
  remote: 2,
};

export const BERLIN = {
  cityId: 'ChIJAVkDPzdOqEcRcDteW0YgIQQ',
  cityName: 'Berlin',
  cityCountrySlug: 'DE',
  cityCountryName: 'Germany',
  cityTimezone: 60,
  type: 'CANDIDATE_CITY',
};

export const VALID_EXPECTATIONS = {
  salary: MIN_MONTHLY_SALARY,
  jobExperienceId: EXPERIENCE_ID.threeToFive,
  englishLevelId: ENGLISH_ID.upperIntermediate,
  cities: [BERLIN],
  employmentLocationsIds: [EMPLOYMENT_ID.remote],
};
