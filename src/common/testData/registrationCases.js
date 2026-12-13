import { PASSWORD_MESSAGE } from './passwordRules';

export const WRONG_EMAILS = [
  'not-an-email',
  'user@',
  'user@mail',
  '@mail.com',
  'user@mail.c',
];

export const MALFORMED_EMAILS = [
  'user@mail..com',
  'user @mail.com',
];

export const CYRILLIC_EMAIL = 'юзер@mail.com';

export const INVALID_PASSWORDS = [
  {
    password: 'Aa1!aaa',
    message: PASSWORD_MESSAGE.length,
    title: 'shorter than 8 characters',
  },
  {
    password: `Aa1!${'a'.repeat(17)}`,
    message: PASSWORD_MESSAGE.length,
    title: 'longer than 20 characters',
  },
  {
    password: 'aa1!aaaa',
    message: PASSWORD_MESSAGE.upper,
    title: 'without an uppercase letter',
  },
  {
    password: 'Aa!aaaaa',
    message: PASSWORD_MESSAGE.digit,
    title: 'without a digit',
  },
  {
    password: 'Aa1aaaaa',
    message: PASSWORD_MESSAGE.symbol,
    title: 'without a symbol',
  },
];

export const VALID_PASSWORDS = [
  { password: 'Aa1!aaaa', title: 'of 8 characters' },
  { password: `Aa1!${'a'.repeat(16)}`, title: 'of 20 characters' },
];
