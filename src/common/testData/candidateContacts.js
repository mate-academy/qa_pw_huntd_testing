export const FIRST_NAME = 'Ada';

export const LAST_NAME = 'Lovelace';

export const LINKEDIN = 'https://www.linkedin.com/in/ada';

export const INVALID_LINKEDIN = 'not-a-url';

export const ERROR = {
  firstName: 'First name is required',
  lastName: 'Last name is required',
  linkedin: 'Please enter correct Linkedin link',
};

// Прозрачный PNG 1×1. Его хватает, чтобы поле файла приняло картинку.
export const AVATAR_PNG = Buffer.from(
  'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==',
  'base64',
);
