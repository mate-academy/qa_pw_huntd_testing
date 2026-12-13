export const ROLE = 'QA Engineer';

export const COMPANY = 'Huntd';

export const ACHIEVEMENT = 'Shipped the checkout.';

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

export function period(month, year) {
  return `${MONTH_SHORT[month]} ${year} - current time`;
}
