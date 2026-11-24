export const ROLE = 'QA Engineer';

export const COMPANY = 'Huntd';

export const ACHIEVEMENT = 'Shipped the checkout.';

export const MIN_YEAR = 1925;

export const CURRENT_YEAR = new Date().getFullYear();

export const MONTHS = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];

const MONTH_SHORT = {
  January: 'Jan',
  February: 'Feb',
  March: 'Mar',
  April: 'Apr',
  May: 'May',
  June: 'Jun',
  July: 'Jul',
  August: 'Aug',
  September: 'Sep',
  October: 'Oct',
  November: 'Nov',
  December: 'Dec',
};

export const WORK = {
  role: ROLE,
  company: COMPANY,
  month: 'March',
  year: '2020',
  description: ACHIEVEMENT,
};

export const ERROR = {
  role: 'Role is required',
  company: 'Company name is required',
  startMonth: 'Start month is required',
  startYear: 'Start year is required',
  minYear: 'The date cannot be earlier than 1925',
  yearFormat: 'Please enter correct year',
  endBeforeStart: 'End date cannot precede start date',
};

export function period(month, year, end) {
  const start = `${MONTH_SHORT[month]} ${year}`;

  if (!end) {
    return `${start} - current time`;
  }

  return `${start} - ${MONTH_SHORT[end.month]} ${end.year}`;
}
