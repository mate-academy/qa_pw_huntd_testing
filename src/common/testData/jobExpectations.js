export const SALARY = '80000';

export const EXPERIENCE = '3-5 years';

export const ENGLISH_LEVEL = 'Upper intermediate';

export const EXPERIENCES = [
  'Less than 1 year',
  '1-3 years',
  '3-5 years',
  '5+ years',
];

export const ENGLISH_LEVELS = [
  'Elementary',
  'Pre intermediate',
  'Intermediate',
  'Upper intermediate',
  'Advanced',
];

export const CITY = 'Berlin';

export const CITY_QUERY = {
  english: 'Berlin',
  ukrainian: 'Київ',
  ukrainianResult: 'Kyiv',
};

export const PERIOD = {
  annual: 'Annual',
  monthly: 'Monthly',
};

// Годовая сумма на сайте хранится как месячная: 2400/12 = 200, 216000/12 = 18000.
export const SALARY_LIMIT = {
  annual: {
    min: 2400,
    max: 216000,
    below: 2399,
    above: 216001,
    minMessage: 'Minimum salary is $2400/year',
    maxMessage: 'Maximum salary is $216 000',
  },
  monthly: {
    min: 200,
    max: 18000,
    below: 199,
    above: 18001,
    minMessage: 'Minimum salary is $200/month',
    maxMessage: 'Maximum salary is $18 000',
  },
};

export function formatSalary(amount) {
  return String(amount).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
}

// Превью показывает месячную сумму и годовую коротко: 200 → $2.4k ($200 / month).
export function formatPreviewSalary(monthly) {
  const thousands = (monthly * 12) / 1000;
  const compact = String(thousands).replace(/\.0$/, '');

  return `$${compact}k ($${monthly} / month)`;
}

export const EXPERIENCE_ID = {
  threeToFive: 3,
  unknown: 99,
};

export const ENGLISH_ID = {
  upperIntermediate: 4,
  unknown: 99,
};

export const EMPLOYMENT_ID = {
  office: 1,
  remote: 2,
  unknown: 9,
};

export const BERLIN = {
  cityId: 'ChIJAVkDPzdOqEcRcDteW0YgIQQ',
  cityName: 'Berlin',
  cityCountrySlug: 'DE',
  cityCountryName: 'Germany',
  cityTimezone: 60,
  type: 'CANDIDATE_CITY',
};

export const MISSING_CITY = {
  cityId: 'missing-city',
  cityName: 'Nowhere',
  cityCountrySlug: 'XX',
  cityCountryName: 'Nowhere',
  cityTimezone: 0,
  type: 'CANDIDATE_CITY',
};

export const VALID_EXPECTATIONS = {
  salary: SALARY_LIMIT.monthly.min,
  jobExperienceId: EXPERIENCE_ID.threeToFive,
  englishLevelId: ENGLISH_ID.upperIntermediate,
  cities: [BERLIN],
  employmentLocationsIds: [EMPLOYMENT_ID.remote],
};
